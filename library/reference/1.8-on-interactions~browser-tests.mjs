import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pause, photograph, photos, promises, read, reload, settle, show } from './2.4.8-on-tests~reader.mjs';

const { check, report } = promises('the interactions');

const reading = async () => {
    const { browser, page } = await read('public-design/#books', { width: 1536, height: 864, scale: 1.5 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));

    const hover = async (id, across = .05, down = 10) => {
        await show(page, id);
        await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
        await settle(300);
        const box = await page.evaluate(id => { const { left, top, width } = document.getElementById(id).getBoundingClientRect(); return { left, top, width }; }, id);
        await page.mouse.move(box.left + box.width * across, box.top + down, { steps: 3 });
        await settle(400);
    };
    const press = async (id, selector) => {
        await page.evaluate(([id, selector]) => document.getElementById(id).querySelector(selector).click(), [id, selector]);
        await settle(600);
    };
    const marked = name => page.evaluate(name => [...(CSS.highlights.get(name) ?? [])].map(kept => {
        const range = new Range();
        range.setStart(kept.startContainer, kept.startOffset);
        range.setEnd(kept.endContainer, kept.endOffset);
        const { left, top, width, height } = range.getBoundingClientRect();
        return { text: range.toString(), x: left + width / 2, y: top + height / 2 };
    }), name);

    try {
        const ids = await page.evaluate(() => {
            const open = document.querySelector('.pa-page.pa-open');
            const heading = [...open.querySelectorAll('.pd-heading.pa-margin')].find(one => one.closest('.pd-section').querySelectorAll('.pd-figure').length > 0);
            const paragraphs = [...open.querySelectorAll('.pd-paragraph.pa-margin')].filter(one => !one.matches('.pd-looks') && getComputedStyle(one).display !== 'none');
            return {
                title: open.querySelector('.pd-title.pa-margin').id,
                heading: heading.id,
                figures: open.querySelectorAll('.pd-figure.pa-margin').length,
                sentences: [...open.querySelectorAll('.pd-paragraph.pa-margin')].filter(one => !one.matches('.pd-looks, .pa-parenthetical') && one.textContent.split('. ').length > 3)[1].id,
                summary: [...open.querySelectorAll('.pd-paragraph.pa-summary')].find(one => one.getBoundingClientRect().height > 30).id,
                paragraphs: paragraphs.map(one => one.id),
            };
        });

        await hover(ids.heading);
        await press(ids.heading, '.pd-figures-fold-interactive');
        const section = await page.evaluate(id => {
            const figures = [...document.getElementById(id).closest('.pd-section').querySelectorAll('.pd-figure.pa-margin')];
            return { folded: figures.filter(one => one.classList.contains('pa-folded')).length, of: figures.length, pressed: document.getElementById(id).querySelector('.pd-figures-fold-interactive').getAttribute('aria-pressed') };
        }, ids.heading);
        check('a heading\'s Figures Fold folds every figure in its section, and shows it', section.of > 0 && section.folded === section.of && section.pressed === 'true', section);
        await hover(ids.heading);
        await press(ids.heading, '.pd-undo-interactive');
        const undone = await page.evaluate(id => document.getElementById(id).closest('.pd-section').querySelectorAll('.pd-figure.pa-folded').length, ids.heading);
        check('one ◁ unfolds them all again', undone === 0, { undone });
        await page.evaluate(() => scrollTo(0, 0));
        await hover(ids.title);
        await press(ids.title, '.pd-figures-fold-interactive');
        const chapter = await page.evaluate(() => document.querySelectorAll('.pa-page.pa-open .pd-figure.pa-folded').length);
        check('the title\'s Figures Fold folds every figure in the chapter', chapter === ids.figures, { folded: chapter, of: ids.figures });
        await hover(ids.title);
        await press(ids.title, '.pd-figures-fold-interactive');

        await show(page, ids.sentences);
        await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), ids.sentences);
        await settle(400);
        const spot = await page.evaluate(id => {
            const walker = document.createTreeWalker(document.getElementById(id), NodeFilter.SHOW_TEXT);
            let text = walker.nextNode();
            while (text !== null && (text.parentElement.closest('a, button') !== null || text.length < 12)) text = walker.nextNode();
            const range = new Range();
            range.setStart(text, 5);
            range.setEnd(text, 6);
            const { left, top, height } = range.getBoundingClientRect();
            return { x: left + 2, y: top + height / 2 };
        }, ids.sentences);
        await page.mouse.move(spot.x, spot.y, { steps: 4 });
        const sizeOfDimming = () => page.evaluate(() => CSS.highlights.get('pa-unfocused')?.size ?? 0);
        await pause(1200);
        const early = await sizeOfDimming();
        await page.mouse.move(spot.x + 3, spot.y);
        await pause(500);
        await page.mouse.move(spot.x + 8, spot.y);
        await pause(600);
        const dimmed = await sizeOfDimming();
        check('two seconds after the pointer reaches a sentence, the other sentences of the paragraph dim, also when the pointer moves inside the sentence', dimmed > 0, { dimmed });
        check('before two seconds nothing dims', early === 0, { early });
        await page.mouse.move(spot.x + 6, spot.y);
        await settle(60);
        check('and a move inside the sentence keeps the dimming', (await sizeOfDimming()) === dimmed, {});
        await page.mouse.move(4, spot.y, { steps: 4 });
        await settle(60);
        check('and pointing away from the paragraph takes the dimming away at once', !(await page.evaluate(() => CSS.highlights.has('pa-unfocused'))), {});
        const box = await page.evaluate(id => { const { left, top, width, height } = document.getElementById(id).getBoundingClientRect(); return { left, top, width, height }; }, ids.sentences);
        const undimmedPage = await page.screenshot({ clip: { x: box.left, y: box.top, width: box.width, height: box.height }, captureBeyondViewport: false });
        const undimmed = () => page.evaluate(() => [...(CSS.highlights.get('pa-unfocused') ?? [])].map(kept => `${kept.startOffset} ${kept.endOffset} ${kept.startContainer.data?.slice(0, 20)}`).join());
        const entered = Date.now();
        for (let step = 0; step < 15; step += 1) {
            await page.mouse.move(box.left + box.width * .6 - step * 12, box.top + box.height - 8 - (box.height - 16) * step / 14);
            await pause(80);
        }
        const crossing = await sizeOfDimming();
        await page.waitForFunction(() => (CSS.highlights.get('pa-unfocused')?.size ?? 0) > 0, { polling: 20, timeout: 5000 }).catch(() => undefined);
        const waited = Date.now() - entered;
        check('a hand that crosses several sentences on its way waits two seconds in all, from the moment it enters the paragraph', crossing === 0 && waited > 1900 && waited < 2400, { crossing, waited });
        const shown = await page.screenshot({ clip: { x: box.left, y: box.top, width: box.width, height: box.height }, captureBeyondViewport: false });
        check('and the dimming is seen on the page', !Buffer.from(shown).equals(Buffer.from(undimmedPage)), {});
        const standing = await undimmed();
        await page.mouse.move(box.left + box.width * .5, box.top + box.height - 8);
        await pause(60);
        const followed = await undimmed();
        check('after that the sentence under the pointer stands out at once', followed !== '' && followed !== standing, { standing, followed });
        await page.mouse.move(4, spot.y, { steps: 4 });
        await pause(60);
        await page.mouse.move(spot.x, spot.y);
        await page.mouse.down();
        await page.mouse.move(spot.x + 8, spot.y, { steps: 2 });
        await settle(2300);
        const dragging = await sizeOfDimming();
        await page.mouse.move(spot.x, spot.y, { steps: 2 });
        await page.mouse.up();
        await page.mouse.move(4, spot.y, { steps: 4 });
        check('nothing dims while the button of the mouse is down, so a person can take time to select', dragging === 0, { dragging });
        check('no interactive stands for it by the title', (await page.evaluate(id => document.getElementById(id).querySelectorAll('.pd-focus-interactive').length, ids.title)) === 0, {});

        const figure = await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-figure.pa-margin')].find(one => /Bookmark/u.test(one.textContent))?.id ?? null);
        if (figure !== null) {
            await hover(figure, .5, 30);
            const ribbon = await page.evaluate(id => { const { x, y } = document.getElementById(id).querySelector('.pd-bookmark-interactive').getBoundingClientRect(); return { x: x + 13, y: y + 12 }; }, figure);
            await page.mouse.move(ribbon.x, ribbon.y);
            await settle(300);
            const lit = await marked('pa-lit-figure');
            check('pointing at the bookmark lights Bookmark in the drawings', lit.length > 0 && lit.every(one => /bookmark/iu.test(one.text)), lit.map(one => one.text));
        }
        const linked = await page.evaluate(() => {
            const named = [...document.querySelectorAll('.pd-diagram .pd-n')].map(one => one.textContent.trim().toLowerCase().replace(/s$/u, ''));
            const link = [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph[id] a')].find(one => /^[A-Z][a-z]+$/u.test(one.textContent.trim()) && named.includes(one.textContent.trim().toLowerCase().replace(/s$/u, '')));
            return link === undefined ? null : [link.textContent.trim(), link.closest('.pd-paragraph[id]').id];
        });
        const word = linked?.[0] ?? null;
        if (linked !== null) {
            await show(page, linked[1]);
            await page.evaluate(([word, within]) => [...document.getElementById(within).querySelectorAll('a')].find(one => one.textContent.trim() === word).scrollIntoView({ block: 'center' }), linked);
            await settle(300);
            const at = await page.evaluate(([word, within]) => { const { x, y, width, height } = [...document.getElementById(within).querySelectorAll('a')].find(one => one.textContent.trim() === word).getBoundingClientRect(); return { x: x + width / 2, y: y + height / 2 }; }, linked);
            await page.mouse.move(at.x, at.y);
            await settle(300);
            const lit = await page.evaluate(() => ({ figures: CSS.highlights.get('pa-lit-figure')?.size ?? 0, words: CSS.highlights.get('pa-lit-word')?.size ?? 0 }));
            check(`pointing at the word ${word} lights it in the drawings and in the text`, lit.figures > 0 && lit.words > 0, lit);
            await photograph(page, 'reading-lighting', { x: Math.max(0, at.x - 500), y: Math.max(0, at.y - 200), width: 1000, height: 400 });
        }

        await show(page, ids.summary);
        await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), ids.summary);
        await settle(500);
        const plain = await page.evaluate(id => {
            const { left, top, width } = document.getElementById(id).getBoundingClientRect();
            for (let x = left + 20; x < left + width; x += 7) {
                const hit = document.elementFromPoint(x, top + 34);
                if (hit !== null && hit.closest('a') === null) return { x, y: top + 34 };
            }
            return { x: left + 20, y: top + 34 };
        }, ids.summary);
        await page.mouse.move(plain.x, plain.y);
        await page.mouse.down();
        await settle(420);
        const held = await page.evaluate(id => document.getElementById(id).classList.contains('pa-summarized'), ids.summary);
        await page.mouse.up();
        await settle(200);
        const released = await page.evaluate(id => document.getElementById(id).classList.contains('pa-summarized'), ids.summary);
        check('holding a paragraph 420ms shows its summary, and letting go takes it away', held && !released, { held, released });

        let traced = null;
        for (const id of ids.paragraphs.slice(0, 20)) {
            await show(page, id);
            await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
            await settle(200);
            const at = await page.evaluate(id => { const { left, top } = document.getElementById(id).getBoundingClientRect(); return { x: left + 40, y: top + 8 }; }, id);
            await page.mouse.move(at.x, at.y);
            await settle(250);
            const marks = await marked('pa-trace');
            if (marks.length > 0) {
                traced = { id, at, marks };
                break;
            }
        }
        check('pointing at a paragraph shows its dotted ideas, at most two', traced !== null && traced.marks.length <= 2, traced?.marks.map(one => one.text));
        await page.mouse.move(5, 400);
        await settle(250);
        check('away from the paragraphs the dotted ideas go', !(await page.evaluate(() => CSS.highlights.has('pa-trace'))), {});
        await page.mouse.move(traced.at.x, traced.at.y);
        await settle(250);
        const idea = (await marked('pa-trace'))[0];
        await page.mouse.click(idea.x, idea.y);
        await settle(700);
        const following = await page.evaluate(() => ({ chip: document.querySelector('.pd-trace-chip')?.textContent ?? null, faded: document.querySelectorAll('.pa-page.pa-open .pd-paragraph.pa-off-trace').length }));
        check(`a press on "${idea.text}" follows it: the chip, the other paragraphs faded`, following.chip !== null && following.faded > 0, following);
        await photograph(page, 'reading-trace');
        const count = Number((following.chip?.match(/of (\d+)/u) ?? [])[1] ?? 0);
        const steps = [];
        for (let step = 0; step < count; step += 1) {
            await page.evaluate(() => document.querySelectorAll('.pd-trace-chip > .pd-interactive')[1].click());
            await settle(2400);
            steps.push(await page.evaluate(() => document.querySelector('.pd-trace-count').textContent));
        }
        check('▷ walks the trail and goes round to the start', count > 0 && steps.at(-1) === `1 of ${count}` && new Set(steps).size === count, steps);
        await page.evaluate(() => document.querySelectorAll('.pd-trace-chip > .pd-interactive')[2].click());
        await settle(500);
        const stopped = await page.evaluate(() => ({ chip: document.querySelector('.pd-trace-chip') !== null, faded: document.querySelectorAll('.pa-off-trace').length }));
        check('× stops tracing and gives every paragraph back', !stopped.chip && stopped.faded === 0, stopped);

        const pair = await page.evaluate(() => {
            const all = [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph')];
            const at = all.findIndex((one, index) => all[index + 1] !== undefined && one.nextElementSibling === all[index + 1] && one.getBoundingClientRect().top > 150);
            all[at].scrollIntoView({ block: 'center' });
            return at;
        });
        await settle(500);
        const [first, second] = await page.evaluate(at => [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph')].slice(at, at + 2).map(one => { const { left, top } = one.getBoundingClientRect(); return { x: left + 60, y: top + 10 }; }), pair);
        await page.mouse.move(first.x, first.y);
        await settle(700);
        await page.mouse.move(second.x, second.y);
        const columns = () => page.evaluate(at => [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph')].slice(at, at + 2).map(one => Number(getComputedStyle(one.querySelector(':scope > .pd-interactives > :first-child')).opacity)), pair);
        const samples = [];
        for (const wait of [20, 30, 50, 100, 300]) {
            await settle(wait);
            samples.push(await columns());
        }
        const gap = samples.find(([first, second]) => second === 0 && first < 1);
        const late = samples.at(-1);
        check('moving to the next paragraph, the first column stays until the second appears', gap === undefined && late[0] === 0 && late[1] === 1, { samples });
        check('no script errors', errors.length === 0, errors);
    } finally {
        await browser.close();
    }
};

const highlighting = async scale => {
    const { browser, page } = await read('public-design/#books', { width: 1536, height: 864, scale });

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
            const one = [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph.pa-margin')].find(each => !chosen.includes(each.id) && getComputedStyle(each).display !== 'none' && words(each) > through + 2);
            return one.id;
        }, chosen, through);
        chosen.push(id);
        await show(page, id);
        await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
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
        await settle(300);
        const selecting = await page.screenshot({ clip: spot.clip, captureBeyondViewport: false, encoding: 'base64' });
        await page.mouse.up();
        await page.mouse.move(spot.to[0] + 1, spot.to[1]);
        await settle(600);
        const left = await page.screenshot({ clip: spot.clip, captureBeyondViewport: false, encoding: 'base64' });
        const kept = await page.evaluate(() => CSS.highlights.get('pa-highlight')?.size ?? 0);
        writeFileSync(join(photos, `highlight-${scale}-${spot.lines}-selecting.png`), Buffer.from(selecting, 'base64'));
        writeFileSync(join(photos, `highlight-${scale}-${spot.lines}-left.png`), Buffer.from(left, 'base64'));
        return { lines: spot.lines, kept, differ: await differing(selecting, left) };
    };

    try {
        const one = await select(50);
        check(`on a screen of ${scale} pixels to the point, a highlight of one line is left in the exact form the selection had`, one.kept > 0 && one.lines === 1 && one.differ < 150, one);
        const two = await select(150);
        check(`and of two lines too, at ${scale}`, two.kept > 0 && two.lines === 2 && two.differ < 150, two);
        const three = await select(215);
        check(`and of three, at ${scale}`, three.kept > 0 && three.lines === 3 && three.differ < 150, three);
        const ink = await page.evaluate(() => {
            const style = getComputedStyle(document.querySelector('.pa-page.pa-open .pd-paragraph'), '::selection');
            return { background: style.backgroundColor, color: style.color };
        });
        check(`the selection is drawn in Doug's Highlighter Blue, never the browser's blue, at ${scale}`, !/rgba?\(0, 120, 215|highlight/iu.test(ink.background) && ink.background !== 'rgba(0, 0, 0, 0)', ink);
    } finally {
        await browser.close();
    }
};

const touching = async () => {
    const { browser, page } = await read('public-design/#books--book', { width: 390, height: 844 });
    try {
        await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
        await reload(page);
        const light = () => page.evaluate(() => [CSS.highlights.get('pa-lit-figure')?.size ?? 0, CSS.highlights.get('pa-lit-word')?.size ?? 0, document.querySelectorAll('.pd-wireframe [data-lit]').length]);
        const touched = [];
        for (const name of ['Chapter', 'Theme', 'Cover']) {
            const at = await page.evaluate(name => {
                const named = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram .pd-n')].find(one => one.textContent === name && one.checkVisibility({ visibilityProperty: true }));
                named.scrollIntoView({ block: 'center' });
                const { x, y, width, height } = named.getBoundingClientRect();
                return { x: x + width / 2, y: y + height / 2 };
            }, name);
            await settle(300);
            await page.touchscreen.touchStart(at.x, at.y);
            await settle(150);
            const under = await light();
            await page.touchscreen.touchEnd();
            await settle(700);
            touched.push({ name, under, after: await light() });
            await page.keyboard.press('Escape');
            await page.keyboard.press('Escape');
            await settle(200);
        }
        check('a name is lit while a finger is on it, and nothing stays lit when the finger has gone', touched.every(({ under, after }) => under[0] > 0 && after.join() === '0,0,0'), touched);
    } finally {
        await browser.close();
    }
};

try {
    await reading();
    await touching();
    await highlighting(1.25);
    await highlighting(2);
} finally {
    report();
}
