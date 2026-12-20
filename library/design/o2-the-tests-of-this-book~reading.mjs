import { photograph, promises, read, settle } from './o2-the-tests-of-this-book~reader.mjs';

const { browser, page } = await read('public-designs/#books', { width: 1536, height: 864, scale: 1.5 });
const { check, report } = promises('the reading');
const errors = [];
page.on('pageerror', error => errors.push(error.message));

const hover = async (id, across = .05, down = 10) => {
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
        const paragraphs = [...open.querySelectorAll('.pd-paragraph.pa-margin')].filter(one => !one.matches('.pd-looks'));
        return {
            title: open.querySelector('.pd-title.pa-margin').id,
            heading: heading.id,
            figures: open.querySelectorAll('.pd-figure.pa-margin').length,
            sentences: paragraphs.filter(one => one.textContent.split('. ').length > 3)[1].id,
            summary: [...open.querySelectorAll('.pd-paragraph.pa-summary')].find(one => one.getBoundingClientRect().height > 60).id,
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

    await hover(ids.title);
    await press(ids.title, '.pd-focus-interactive');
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
    await settle(400);
    const dimmed = await page.evaluate(() => CSS.highlights.get('pa-unfocused')?.size ?? 0);
    check('with Focus on, pointing at a sentence dims the paragraph\'s other sentences', dimmed > 0, { dimmed });
    await hover(ids.title);
    await press(ids.title, '.pd-focus-interactive');
    check('Focus off takes the dimming away', !(await page.evaluate(() => CSS.highlights.has('pa-unfocused'))), {});

    const figure = await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-figure.pa-margin')].find(one => /Bookmark/u.test(one.textContent))?.id ?? null);
    if (figure !== null) {
        await hover(figure, .5, 30);
        const ribbon = await page.evaluate(id => { const { x, y } = document.getElementById(id).querySelector('.pd-bookmark-interactive').getBoundingClientRect(); return { x: x + 13, y: y + 12 }; }, figure);
        await page.mouse.move(ribbon.x, ribbon.y);
        await settle(300);
        const lit = await marked('pa-lit-figure');
        check('pointing at the bookmark lights Bookmark in the drawings', lit.length > 0 && lit.every(one => /bookmark/iu.test(one.text)), lit.map(one => one.text));
    }
    const word = await page.evaluate(() => {
        const named = [...document.querySelectorAll('.pd-drawing .pd-n')].map(one => one.textContent.trim().toLowerCase().replace(/s$/u, ''));
        const link = [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph a')].find(one => /^[A-Z][a-z]+$/u.test(one.textContent.trim()) && named.includes(one.textContent.trim().toLowerCase().replace(/s$/u, '')));
        if (link === undefined) return null;
        link.scrollIntoView({ block: 'center' });
        return link.textContent.trim();
    });
    if (word !== null) {
        await settle(300);
        const at = await page.evaluate(word => { const { x, y, width, height } = [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph a')].find(one => one.textContent.trim() === word).getBoundingClientRect(); return { x: x + width / 2, y: y + height / 2 }; }, word);
        await page.mouse.move(at.x, at.y);
        await settle(300);
        const lit = await page.evaluate(() => ({ figures: CSS.highlights.get('pa-lit-figure')?.size ?? 0, words: CSS.highlights.get('pa-lit-word')?.size ?? 0 }));
        check(`pointing at the word ${word} lights it in the drawings and in the text`, lit.figures > 0 && lit.words > 0, lit);
        await photograph(page, 'reading-lighting', { x: Math.max(0, at.x - 500), y: Math.max(0, at.y - 200), width: 1000, height: 400 });
    }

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
        await settle(500);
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
    await settle(20);
    const early = await columns();
    await settle(400);
    const late = await columns();
    check('moving to the next paragraph, the first column holds until the second appears', early[0] === 1 && late[0] === 0 && late[1] === 1, { early, late });
    check('no script errors', errors.length === 0, errors);
} finally {
    report();
    await browser.close();
}
