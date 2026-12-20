import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { photos, promises, read, settle } from './o2-the-tests-of-this-book~reader.mjs';

const { browser, page } = await read('public-designs/#books', { width: 1536, height: 864, scale: 2 });
const { check, report } = promises('the highlights');

const differing = (before, after) => page.evaluate(async (before, after) => {
    const load = source => new Promise(done => { const image = new Image(); image.onload = () => done(image); image.src = `data:image/png;base64,${source}`; });
    const [one, other] = await Promise.all([load(before), load(after)]);
    const pixels = image => {
        const canvas = document.createElement('canvas');
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext('2d');
        context.drawImage(image, 0, 0);
        return context.getImageData(0, 0, image.width, image.height).data;
    };
    const [a, b] = [pixels(one), pixels(other)];
    let count = 0;
    const paper = (data, at) => data[at] > 248 && data[at + 1] > 248 && data[at + 2] > 248;
    for (let at = 0; at < a.length; at += 4) if (paper(a, at) !== paper(b, at)) count += 1;
    return count;
}, before, after);

const chosen = [];
const select = async through => {
    await page.mouse.click(5, 400);
    const id = await page.evaluate((chosen, through) => {
        const words = one => {
            const walker = document.createTreeWalker(one, NodeFilter.SHOW_TEXT);
            let longest = 0;
            while (walker.nextNode()) if (walker.currentNode.parentElement.closest('a, button, .pd-summary') === null) longest = Math.max(longest, walker.currentNode.length);
            return longest;
        };
        const one = [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph.pa-margin')].find(each => !chosen.includes(each.id) && words(each) > through + 2);
        one.scrollIntoView({ block: 'center' });
        return one.id;
    }, chosen, through);
    chosen.push(id);
    await settle(500);
    const spot = await page.evaluate((id, through) => {
        const one = document.getElementById(id);
        const walker = document.createTreeWalker(one, NodeFilter.SHOW_TEXT);
        let text = walker.nextNode();
        while (text !== null && (text.parentElement.closest('a, button, .pd-summary') !== null || text.data.length < through + 2)) text = walker.nextNode();
        const range = document.createRange();
        range.setStart(text, 10);
        range.setEnd(text, 11);
        const start = range.getBoundingClientRect();
        range.setStart(text, through);
        range.setEnd(text, through + 1);
        const end = range.getBoundingClientRect();
        const { left, width } = one.getBoundingClientRect();
        return { from: [start.left + 1, start.top + start.height / 2], to: [end.left + 1, end.top + end.height / 2], lines: Math.round((end.top - start.top) / parseFloat(getComputedStyle(one).lineHeight)) + 1, clip: { x: left - 10, y: start.top - 14 + scrollY, width: width + 20, height: Math.ceil(end.bottom - start.top) + 30 } };
    }, id, through);
    await page.mouse.move(...spot.from);
    await page.mouse.down();
    await page.mouse.move(...spot.to, { steps: 8 });
    const selecting = await page.screenshot({ clip: spot.clip, captureBeyondViewport: false, encoding: 'base64' });
    await page.mouse.up();
    await settle(600);
    const left = await page.screenshot({ clip: spot.clip, captureBeyondViewport: false, encoding: 'base64' });
    const kept = await page.evaluate(() => CSS.highlights.get('pa-highlight')?.size ?? 0);
    writeFileSync(join(photos, `highlight-${spot.lines}-selecting.png`), Buffer.from(selecting, 'base64'));
    writeFileSync(join(photos, `highlight-${spot.lines}-left.png`), Buffer.from(left, 'base64'));
    return { lines: spot.lines, kept, differ: await differing(selecting, left) };
};

try {
    const one = await select(50);
    check('a highlight of one line is left in the exact form the selection had', one.kept > 0 && one.lines === 1 && one.differ < 150, one);
    const two = await select(150);
    check('and of two lines too', two.kept > 0 && two.lines === 2 && two.differ < 150, two);
    const three = await select(215);
    check('and of three', three.kept > 0 && three.lines === 3 && three.differ < 150, three);
    const ink = await page.evaluate(() => {
        const style = getComputedStyle(document.querySelector('.pa-page.pa-open .pd-paragraph'), '::selection');
        return { background: style.backgroundColor, color: style.color };
    });
    check('the selection is drawn in Doug\'s Highlighter Blue, never the browser\'s blue', !/rgba?\(0, 120, 215|highlight/iu.test(ink.background) && ink.background !== 'rgba(0, 0, 0, 0)', ink);
} finally {
    report();
    await browser.close();
}
