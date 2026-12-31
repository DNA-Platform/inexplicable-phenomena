// Snapshot: a page written as one HTML file, with its styles in the file and its scripts removed.
//
//     node library/.public/.binding/scripts/snapshot.mjs <address of a page> <html file to write> [width height [key ...]] [--itself]
//
// It opens the address in a browser of its own, 1536 by 864 unless a width and a height are given. It waits until
// the page has more than 200 characters of text, so a page with less text fails after 30 seconds. It presses each
// key before the snapshot, as ArrowDown for the next version or 1 for the phone. With --itself, each frame in the
// page shows the snapshot, once.

import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';

const require = createRequire(new URL('../package.json', import.meta.url));
const puppeteer = require('puppeteer');
const words = process.argv.slice(2);
const itself = words.includes('--itself');
const [address, file, width = '1536', height = '864', ...keys] = words.filter(word => word !== '--itself');

if (address === undefined || file === undefined) {
    console.log('node library/.public/.binding/scripts/snapshot.mjs <address of a page> <html file to write> [width height [key ...]] [--itself]');
    console.log('a key is pressed before the snapshot, as ArrowDown for the next version or 1 for the phone');
    console.log('--itself shows the snapshot in its own Viewer, once');
    process.exit(1);
}

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: Number(width), height: Number(height), deviceScaleFactor: 1 });
await page.goto(address, { waitUntil: 'networkidle0' });
await page.waitForFunction(() => document.body.innerText.trim().length > 200, { timeout: 30000 });
await new Promise(settled => setTimeout(settled, 800));
for (const key of keys) {
    await page.keyboard.press(key);
    await new Promise(settled => setTimeout(settled, 400));
}

const html = await page.evaluate(itself => {
    const rules = [];
    const sheets = [];
    for (const sheet of document.styleSheets) {
        try {
            for (const rule of sheet.cssRules) rules.push(rule.cssText);
        } catch {
            if (sheet.href) sheets.push(sheet.href);
        }
    }
    const copy = document.documentElement.cloneNode(true);
    for (const node of copy.querySelectorAll('script, style, link[rel="stylesheet"], link[rel="modulepreload"], vite-error-overlay'))
        node.remove();
    const head = copy.querySelector('head');
    for (const href of sheets) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        head.appendChild(link);
    }
    const style = document.createElement('style');
    style.textContent = rules.join('\n');
    head.appendChild(style);
    if (!itself) return `<!DOCTYPE html>\n${copy.outerHTML}`;
    const frames = [...copy.querySelectorAll('iframe')];
    for (const frame of frames) frame.removeAttribute('srcdoc');
    const once = `<!DOCTYPE html>\n${copy.outerHTML}`;
    for (const frame of frames) frame.setAttribute('srcdoc', once);
    return `<!DOCTYPE html>\n${copy.outerHTML}`;
}, itself);

writeFileSync(file, html);
console.log(`${html.length} characters to ${file}`);
await browser.close();
