import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer');

const at = process.argv.indexOf('--port');
const port = at === -1 ? 9333 : Number(process.argv[at + 1]);
const clearing = process.argv.includes('--clear');

const browser = await puppeteer.connect({ browserURL: `http://localhost:${port}`, defaultViewport: null });
const pages = await browser.pages();
const page = pages.find(one => one.url().includes('localhost:5173')) ?? pages[0];
if (page === undefined) {
    console.log('no page is open in the browser on port', port);
    browser.disconnect();
    process.exit(1);
}

const kept = await page.evaluate(() => {
    const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
    const atom = Object.values(held).find(one => typeof one?.notes === 'string');
    return atom?.notes || '{}';
});
const notes = JSON.parse(kept);
const names = Object.keys(notes);

console.log(`# Notes harvested ${new Date().toLocaleDateString('en-CA')} from ${page.url()}\n`);
if (names.length === 0) console.log('no notes');
for (const name of names) console.log(`## ${name}\n\n${notes[name]}\n`);

if (clearing && names.length > 0) {
    await page.evaluate(() => {
        const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
        for (const one of Object.values(held)) if (typeof one?.notes === 'string') one.notes = '{}';
        localStorage.setItem('$Chemistry.hydration', JSON.stringify(held));
        location.reload();
    });
    console.log(`${names.length} notes cleared`);
}

browser.disconnect();
