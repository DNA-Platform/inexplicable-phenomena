// Harvest: the notes that a reader wrote in the library, printed from the browser where the reader wrote them.
//
//     node library/.public/.binding/scripts/harvest.mjs
//     node library/.public/.binding/scripts/harvest.mjs --place "<place>" --open-notes
//     node library/.public/.binding/scripts/harvest.mjs --move "<old prefix>" "<new prefix>"
//     node library/.public/.binding/scripts/harvest.mjs --clear
//
// It connects to a browser that was started with a debugging port, 9333 unless --port gives another, and it reads
// the tabs of the library at localhost:5173. An open note loses the focus first, so that its last words are
// stored. It prints each tab with the chapter that the tab shows, then the choices of each design page, then each
// note under its place. --place prints the notes of that place only, and --open-notes lists the notes that are
// open in each tab. --move gives the notes, the bookmarks, the folds and the highlights of one place to another,
// for a book or a chapter that was renamed. --clear removes the notes that it printed. Clear the notes of a
// reader only when the reader asks.

import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer');

const at = process.argv.indexOf('--port');
const port = at === -1 ? 9333 : Number(process.argv[at + 1]);
const clearing = process.argv.includes('--clear');
const only = process.argv.filter((word, index) => process.argv[index - 1] === '--place');
const moves = process.argv.flatMap((word, index) => word === '--move' ? [[process.argv[index + 1], process.argv[index + 2]]] : []);

const browser = await puppeteer.connect({ browserURL: `http://localhost:${port}`, defaultViewport: null });
const pages = await browser.pages();
const page = pages.find(one => one.url().includes('localhost:5173')) ?? pages[0];
if (page === undefined) {
    console.log('no page is open in the browser on port', port);
    browser.disconnect();
    process.exit(1);
}

const tabs = pages.filter(one => one.url().includes('localhost:5173'));
for (const one of tabs)
    await one.evaluate(() => {
        for (const box of document.querySelectorAll('textarea.pd-note')) box.blur();
    });
await new Promise(resolve => setTimeout(resolve, 600));

const kept = await page.evaluate(() => {
    const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
    const atom = Object.values(held).find(one => typeof one?.notes === 'string');
    return atom?.notes || '{}';
});
const notes = JSON.parse(kept);
Object.assign(notes, JSON.parse(await page.evaluate(() => localStorage.getItem('design-notes') || '{}')));
const names = Object.keys(notes).filter(name => only.length === 0 || only.includes(name));

console.log(`# Notes harvested ${new Date().toLocaleDateString('en-CA')} from ${page.url()}, ${tabs.length} tabs of the library open\n`);
for (const one of tabs) {
    await one.waitForSelector('.pd-book', { timeout: 15000 }).catch(() => undefined);
    const state = await one.evaluate(() => {
        const shown = [...document.querySelectorAll('.pd-chapter')].find(chapter => !chapter.classList.contains('pa-table-of-contents') && chapter.getClientRects().length > 0);
        return {
            chapter: shown?.querySelector('.pd-title')?.firstChild?.textContent?.trim() ?? 'none',
            notes: document.querySelector('.pd-notes-interactive')?.getAttribute('aria-pressed') === 'true' ? 'on' : 'off',
            open: document.querySelectorAll('textarea.pd-note').length,
            places: [...document.querySelectorAll('textarea.pd-note')].map(box => `${(box.getAttribute('aria-label') ?? '').replace('the note on ', '')}${box.value.trim() === '' ? ' (empty)' : ''}`),
        };
    }).catch(() => ({ chapter: 'unread', notes: 'unread', open: 0 }));
    console.log(`- ${one.url()}: the page shows ${state.chapter}, notes ${state.notes}, ${state.open} open`);
    if (process.argv.includes('--open-notes')) for (const place of state.places ?? []) console.log(`    ${place}`);
}
console.log('');
const chosen = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(name => /-(design|content)-(answers|settings)$/u.test(name)).map(name => [name, localStorage.getItem(name)])));
for (const [name, choices] of Object.entries(chosen)) console.log(`## ${name}\n\n${choices}\n`);
if (names.length === 0) console.log('no notes');
for (const name of names) console.log(`## ${name}\n\n${notes[name]}\n`);

if (clearing && names.length > 0) {
    const cleared = await page.evaluate(only => {
        const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
        let count = 0;
        let left = 0;
        for (const one of Object.values(held)) if (typeof one?.notes === 'string') {
            const notes = JSON.parse(one.notes || '{}');
            const going = only.length === 0 ? Object.keys(notes) : only.filter(place => place in notes);
            for (const place of going) delete notes[place];
            count += going.length;
            left += Object.keys(notes).length;
            one.notes = JSON.stringify(notes);
            one.expanded = JSON.stringify(JSON.parse(one.expanded || '[]').filter(place => !going.includes(place)));
        }
        localStorage.setItem('$Chemistry.hydration', JSON.stringify(held));
        const designs = JSON.parse(localStorage.getItem('design-notes') ?? '{}');
        const leaving = only.length === 0 ? Object.keys(designs) : only.filter(place => place in designs);
        for (const place of leaving) delete designs[place];
        count += leaving.length;
        left += Object.keys(designs).length;
        localStorage.setItem('design-notes', JSON.stringify(designs));
        return { count, left };
    }, only);
    await Promise.all(tabs.map(one => one.reload({ waitUntil: 'domcontentloaded' }).catch(() => undefined)));
    console.log(`${cleared.count} notes cleared, ${cleared.left} kept, ${tabs.length} tabs of the library reloaded`);
}

if (moves.length > 0) {
    const moved = await page.evaluate(moves => {
        const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
        const into = place => moves.reduce((now, [from, to]) => now.startsWith(from) ? `${to}${now.slice(from.length)}` : now, place);
        let count = 0;
        for (const one of Object.values(held)) if (typeof one?.notes === 'string') {
            const notes = {};
            for (const [place, text] of Object.entries(JSON.parse(one.notes || '{}'))) {
                const now = into(place);
                if (now !== place) count += 1;
                notes[now] = notes[now] === undefined ? text : `${notes[now]}\n${text}`;
            }
            one.notes = JSON.stringify(notes);
            one.expanded = JSON.stringify(JSON.parse(one.expanded || '[]').map(into));
        }
        for (const one of Object.values(held)) if (typeof one?.kept === 'string')
            for (const name of ['kept', 'history', 'resetting'])
                one[name] = moves.reduce((now, [from, to]) => now.split(`"${from}`).join(`"${to}`), one[name] ?? '');
        localStorage.setItem('$Chemistry.hydration', JSON.stringify(held));
        return count;
    }, moves);
    await Promise.all(tabs.map(one => one.reload({ waitUntil: 'domcontentloaded' }).catch(() => undefined)));
    console.log(`${moved} notes moved, ${tabs.length} tabs of the library reloaded`);
}

browser.disconnect();
