import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer');

const [chapter, file] = process.argv.slice(2);
if (file === undefined) {
    console.log('give the chapter and its design, as: books library++/design/1.1-books~design.html');
    process.exit(1);
}
const design = readFileSync(file, 'utf8');
const browser = await puppeteer.launch({ headless: true, defaultViewport: { width: 1536, height: 864 } });
const page = await browser.newPage();
await page.goto(`http://localhost:5173/inexplicable-phenomena/public-designs/#${chapter}`, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() => document.querySelector('.pa-page.pa-open .pd-figure .pd-bookmark-interactive')?.click());
const words = await page.evaluate(() => {
    const paragraph = document.querySelector('.pa-page.pa-open > .pd-paragraph.pa-margin');
    const range = new Range();
    range.setStart(paragraph.firstChild, 0);
    range.setEnd(paragraph.firstChild, 52);
    const { left, right, top, height } = range.getBoundingClientRect();
    return { left, right, y: top + height / 2 };
});
await page.mouse.move(words.left + 1, words.y);
await page.mouse.down();
await page.mouse.move(words.right, words.y, { steps: 8 });
await page.mouse.up();
await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.textContent.includes('abstraction'))?.click());
await new Promise(resolve => setTimeout(resolve, 1500));

const { css, body } = await page.evaluate(() => {
    const working = '.pd-interactives, textarea, .pd-summary, .pd-trace-chip, .pd-tip, #root script';
    for (const one of document.querySelectorAll(working)) one.remove();
    const passing = /([\w\])*-])?(?:::?(?:hover|focus-visible|focus-within|focus|active|before|after|first-letter|first-line|selection|placeholder|marker|-webkit-[\w-]+|-moz-[\w-]+)(?:\([^)]*\))?(?![\w-])|\[(?:aria|data)-[^\]]*\]|\.pd-covered(?![\w-]))+/gu;
    const stands = selector => {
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
console.log(`${chapter} captured into ${file}: ${css.length} of style, ${body.length} of page`);
