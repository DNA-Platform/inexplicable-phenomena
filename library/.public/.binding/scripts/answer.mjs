// Answer: replies written into the notes of a reader, in the browser where the reader reads them.
//
//     node library/.public/.binding/scripts/answer.mjs <answers.json> [--port 9333] [--open <address>]
//
// The file is a list: [{ "place": "...", "after": "the words answered", "by": "...", "text": "..." }]. Each text
// goes into the note at its place, on a new line after those words, in brackets with the name. An empty "after"
// asks a question at a place, and the place needs no note. A "set" writes the whole of a note, and an empty "set"
// removes the note. A reply that the note already contains is not written again. The script opens each note that
// it wrote, shows the notes, and loads the tabs of the library again. --open sends the tab to an address first.
// It connects as harvest.mjs does.

import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer');

const at = process.argv.indexOf('--port');
const port = at === -1 ? 9333 : Number(process.argv[at + 1]);
const file = process.argv.slice(2).find(argument => argument.endsWith('.json'));
if (file === undefined) {
    console.log('give the answers as a json file: [{ "place": "...", "after": "the words answered", "by": "...", "text": "..." }], an empty "after" asking at a place with no note; a "set" writes the whole of what remains in a note, and an empty one removes it; --open <address> opens the page there');
    process.exit(1);
}
const given = JSON.parse(readFileSync(file, 'utf8'));

const browser = await puppeteer.connect({ browserURL: `http://localhost:${port}`, defaultViewport: null });
const pages = await browser.pages();
const page = pages.find(one => one.url().includes('localhost:5173') && !one.url().includes('.html')) ?? pages.find(one => one.url().includes('localhost:5173'));
if (page === undefined) {
    console.log('no library page is open in the browser on port', port);
    browser.disconnect();
    process.exit(1);
}

const tabs = pages.filter(one => one.url().includes('localhost:5173'));
const opened = process.argv.indexOf('--open');
const opening = opened === -1 ? undefined : process.argv[opened + 1];
for (const one of tabs)
    await one.evaluate(() => {
        for (const box of document.querySelectorAll('textarea.pd-note')) box.blur();
    });
await new Promise(resolve => setTimeout(resolve, 600));

const result = await page.evaluate(given => {
    const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
    const atom = Object.values(held).find(one => typeof one?.notes === 'string');
    const notes = JSON.parse(atom?.notes || '{}');
    const designs = JSON.parse(localStorage.getItem('design-notes') ?? '{}');
    const open = new Set(JSON.parse(atom?.expanded || '[]'));
    const unfound = [];
    let written = 0;
    for (const answer of given) {
        const store = /\b(?:design|content)$/u.test(answer.place.split(' / ')[0]) ? designs : notes;
        if (typeof answer.set === 'string') {
            if (answer.set === '') {
                delete store[answer.place];
                open.delete(answer.place);
            } else {
                store[answer.place] = answer.set;
                open.add(answer.place);
            }
            written += 1;
            continue;
        }
        const note = store[answer.place];
        const line = `[${answer.by}: ${answer.text}]`;
        if (note?.includes(line)) {
            open.add(answer.place);
            continue;
        }
        if (answer.after === '') {
            store[answer.place] = note === undefined || note === '' ? line : `${note}\n${line}`;
            open.add(answer.place);
            written += 1;
            continue;
        }
        if (note === undefined) {
            unfound.push(answer.place);
            continue;
        }
        const found = note.indexOf(answer.after);
        if (found === -1) {
            unfound.push(`${answer.place} :: ${answer.after}`);
            continue;
        }
        const end = found + answer.after.length;
        const rest = note.slice(end).replace(/^[ \t]+/u, '');
        store[answer.place] = `${note.slice(0, end)}\n${line}${rest.startsWith('\n') || rest === '' ? '' : '\n'}${rest}`;
        open.add(answer.place);
        written += 1;
    }
    localStorage.setItem('design-notes', JSON.stringify(designs));
    if (atom !== undefined) {
        atom.notes = JSON.stringify(notes);
        atom.expanded = JSON.stringify([...open].filter(place => place in notes));
        atom.shown = true;
        delete atom.answers;
    }
    localStorage.setItem('$Chemistry.hydration', JSON.stringify(held));
    return { written, unfound };
}, given);
await Promise.all(tabs.map(async one => {
    if (one === page && opening !== undefined && one.url() !== opening) await one.goto(opening, { waitUntil: 'domcontentloaded' }).catch(() => undefined);
    await one.reload({ waitUntil: 'domcontentloaded' }).catch(() => undefined);
}));

console.log(result.error ?? `${result.written} answers written into the notes${result.unfound.length > 0 ? `; not found: ${result.unfound.join(' | ')}` : ''}`);
browser.disconnect();
