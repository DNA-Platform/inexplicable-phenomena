// Recapture: a page of the library, captured again into a design page that already exists.
//
//     node library/.public/.binding/scripts/recapture.mjs public-design/#books library/design/1.1-books~design.html
//
// It takes a place in the library and the file of a design. It opens the place in a browser of its own, at the
// address of the workbench or at BINDING_ADDRESS when that is set, and it shows the abstraction tab of the
// Illustrator. In the file it replaces the styles of the page, which are the style element with
// data-part="page", and the page, which is the element with the id root. It changes nothing else in the file.
// Open the workbench before it runs.

import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const library = process.env.BINDING_ADDRESS ?? 'http://localhost:5173/inexplicable-phenomena/';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer');

const [place, file] = process.argv.slice(2);
if (file === undefined) {
    console.log('give the place and its design, as: public-design/#books library/design/1.1-books~design.html');
    process.exit(1);
}
const design = readFileSync(file, 'utf8');
const browser = await puppeteer.launch({ headless: true, defaultViewport: { width: 1536, height: 864 } });
const page = await browser.newPage();
await page.goto(`${library}${place}`, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.textContent.includes('abstraction'))?.click());
await new Promise(resolve => setTimeout(resolve, 1500));

const { css, body } = await page.evaluate(() => {
    for (const one of document.querySelectorAll('#root script')) one.remove();
    for (const one of document.querySelectorAll('.pd-interactives')) one.replaceChildren();
    const reading = /-interactive|pd-shape|pd-tip|pd-note|pd-catalogue|pd-annotation|pd-trace|pd-bands|pd-summary|pd-divider|pd-swap|pa-(folded|noted|paused|off-trace|summarized|bookmarked|highlighted)|data-(swapped|split)|::highlight|::selection/u;
    const passing = /([\w\])*-])?(?:::?(?:hover|focus-visible|focus-within|focus|active|before|after|first-letter|first-line|selection|placeholder|marker|-webkit-[\w-]+|-moz-[\w-]+)(?:\([^)]*\))?(?![\w-])|\[(?:aria|data)-[^\]]*\]|\.pd-covered(?![\w-]))+/gu;
    const stands = selector => {
        if (reading.test(selector)) return true;
        const plain = selector.replace(passing, (whole, before) => before ?? '*').replace(/:not\(\s*\*?\s*\)/gu, '');
        try { return document.querySelector(plain.trim() === '' ? '*' : plain) !== null; } catch { return true; }
    };
    const written = rule => rule.cssText.replace(/\s+/gu, ' ');
    const write = rules => [...rules].flatMap(rule => {
        if (rule instanceof CSSStyleRule) return stands(rule.selectorText) ? [written(rule)] : [];
        if (rule instanceof CSSFontFaceRule) return rule.cssText.includes('KaTeX') ? [] : [written(rule)];
        if (rule.cssRules === undefined || rule instanceof CSSKeyframesRule) return [written(rule)];
        const inside = write(rule.cssRules);
        return inside.length === 0 ? [] : [rule.cssText.slice(0, rule.cssText.indexOf('{') + 1), ...inside.map(one => `    ${one}`), '}'];
    });
    const css = [...document.styleSheets].flatMap(sheet => { try { return write(sheet.cssRules); } catch { return []; } }).join('\n');
    return { css, body: document.getElementById('root').outerHTML };
});
await browser.close();

const replace = (text, from, to, put) => {
    const start = text.indexOf(from);
    const end = text.indexOf(to, start);
    if (start === -1 || end === -1) throw new Error(`the design has no ${from}`);
    return `${text.slice(0, start)}${put}${text.slice(end)}`;
};
const styled = replace(design, '<style data-part="page">', '</style>', `<style data-part="page">\n${css}\n`);
writeFileSync(file, replace(styled, '<div id="root"', '\n<script type="application/json" id="design">', body));
console.log(`${place} captured into ${file}: ${css.length} of style, ${body.length} of page`);
