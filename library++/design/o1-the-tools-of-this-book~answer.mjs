import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer');

const at = process.argv.indexOf('--port');
const port = at === -1 ? 9333 : Number(process.argv[at + 1]);
const file = process.argv.slice(2).find(argument => argument.endsWith('.json'));
if (file === undefined) {
    console.log('give the answers as a json file: [{ "place": "...", "after": "the words answered", "by": "...", "text": "..." }], an empty "after" asking at a place with no note');
    process.exit(1);
}
const given = JSON.parse(readFileSync(file, 'utf8'));

const browser = await puppeteer.connect({ browserURL: `http://localhost:${port}`, defaultViewport: null });
const pages = await browser.pages();
const page = pages.find(one => one.url().includes('localhost:5173'));
if (page === undefined) {
    console.log('no library page is open in the browser on port', port);
    browser.disconnect();
    process.exit(1);
}

const tabs = pages.filter(one => one.url().includes('localhost:5173'));
for (const one of tabs)
    await one.evaluate(() => {
        for (const box of document.querySelectorAll('textarea.pd-note')) box.blur();
    });
await new Promise(resolve => setTimeout(resolve, 600));

const result = await page.evaluate(given => {
    const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
    const atom = Object.values(held).find(one => typeof one?.notes === 'string');
    if (atom === undefined) return { error: 'no notes are kept in this browser' };
    const notes = JSON.parse(atom.notes || '{}');
    const open = new Set(JSON.parse(atom.expanded || '[]'));
    const unfound = [];
    let written = 0;
    for (const answer of given) {
        const note = notes[answer.place];
        const line = `[${answer.by}: ${answer.text}]`;
        if (note?.includes(line)) {
            open.add(answer.place);
            continue;
        }
        if (answer.after === '') {
            notes[answer.place] = note === undefined || note === '' ? line : `${note}\n${line}`;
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
        notes[answer.place] = `${note.slice(0, end)}\n${line}${rest.startsWith('\n') || rest === '' ? '' : '\n'}${rest}`;
        open.add(answer.place);
        written += 1;
    }
    atom.notes = JSON.stringify(notes);
    atom.expanded = JSON.stringify([...open]);
    atom.shown = true;
    delete atom.answers;
    localStorage.setItem('$Chemistry.hydration', JSON.stringify(held));
    return { written, unfound };
}, given);
await Promise.all(tabs.map(one => one.reload({ waitUntil: 'domcontentloaded' }).catch(() => undefined)));

console.log(result.error ?? `${result.written} answers written into the notes${result.unfound.length > 0 ? `; not found: ${result.unfound.join(' | ')}` : ''}`);
browser.disconnect();
