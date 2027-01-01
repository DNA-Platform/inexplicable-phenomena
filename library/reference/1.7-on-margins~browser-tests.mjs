import { arrive, library, photograph, promises, read, reload, settle, show } from './2.4.8-on-tests~reader.mjs';

const { browser, page } = await read('public-design/#books', { width: 1536, height: 864, scale: 1.5 });
const { check, report } = promises('the Interactives');
const errors = [];
page.on('pageerror', error => errors.push(error.message));

const boxOf = id => page.evaluate(id => {
    const { left, top, right, bottom, width, height } = document.getElementById(id).getBoundingClientRect();
    return { left, top, right, bottom, width, height };
}, id);
const centre = async id => {
    await show(page, id);
    await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
    await settle(400);
};
const hover = async (id, across = .3, down = 12) => {
    const box = await boxOf(id);
    await page.mouse.move(box.left + box.width * across, box.top + Math.min(down, box.height / 2), { steps: 3 });
    await settle(500);
    return box;
};
const away = async () => {
    await page.mouse.move(700, 5);
    await settle(1200);
};
const listed = id => page.evaluate(id => {
    const list = document.getElementById(id).querySelector(':scope > .pd-interactives');
    if (list === null) return null;
    return {
        kind: [...list.classList].find(name => name !== 'pd-interactives' && name.endsWith('-interactives')),
        cells: [...list.children].map(cell => cell.className.split(' ').filter(name => /-interactive$|pd-turns/u.test(name)).join('')),
    };
}, id);
const shown = id => page.evaluate(id => Math.max(...[...document.getElementById(id).querySelectorAll(':scope > .pd-interactives > :not(.pd-canonical-interactive)')].map(cell => Number(getComputedStyle(cell).opacity))), id);
const over = async (id, x, y) => {
    await page.mouse.move(x, y);
    const start = Date.now();
    const seen = [];
    for (const at of [30, 100, 170]) {
        await settle(Math.max(0, at - (Date.now() - start)));
        seen.push([Date.now() - start, await shown(id)]);
    }
    return seen;
};

try {
    const ids = await page.evaluate(() => {
        const open = document.querySelector('.pa-page.pa-open');
        const pick = selector => [...open.querySelectorAll(selector)].filter(one => !one.matches('.pd-looks, .pa-parenthetical'));
        return {
            title: pick('.pd-title.pa-margin')[0].id,
            heading: pick('.pd-heading.pa-margin')[1].id,
            paragraph: pick('.pd-paragraph.pa-margin.pa-summary')[2]?.id ?? pick('.pd-paragraph.pa-margin')[3].id,
            tall: pick('.pd-paragraph.pa-margin').filter(one => one.getClientRects().length > 0).sort((one, other) => other.getBoundingClientRect().height - one.getBoundingClientRect().height)[0].id,
            figure: pick('.pd-figure.pa-margin')[2].id,
        };
    });

    await centre(ids.paragraph);
    let box = await hover(ids.paragraph);
    const plain = await listed(ids.paragraph);
    check('a paragraph shows Paragraph Interactives in its margin: the note first, then the switch, the notes, the summary and the turns, and Reset last', plain.kind === 'pd-paragraph-interactives' && plain.cells[0].includes('canonical') && plain.cells[1].includes('reading') && plain.cells[2].includes('notes') && plain.cells.at(-1).includes('reset'), plain);
    const noting = await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-interactives')].map(list => [list.querySelector(':scope > .pd-notes-interactive')?.getAttribute('aria-pressed') ?? 'none', [...list.children].findIndex(cell => cell.matches('.pd-canonical-interactive'))].join(' ')));
    check('the notes show from the start, and the note is the first of every list that has one', noting.length > 20 && noting.every(one => ['true 0', 'none 0', 'none -1', 'true 2'].includes(one)), [...new Set(noting)]);
    const notes = await page.evaluate(id => {
        const { x, y } = document.getElementById(id).querySelector('.pd-paragraph-interactives > .pd-notes-interactive').getBoundingClientRect();
        return { x, y };
    }, ids.paragraph);
    await page.mouse.move(notes.x + 13, notes.y + 12);
    await settle(700);
    const tip = await page.evaluate(id => {
        const one = document.getElementById(id).querySelector('.pd-notes-interactive > .pd-tip');
        return { opacity: getComputedStyle(one).opacity, text: one.textContent };
    }, ids.paragraph);
    check('a tooltip appears after a pause, naming what the interactive does', tip.opacity === '1' && tip.text === 'Hide the notes', tip);
    await photograph(page, 'interactives-tooltip', { x: Math.max(0, box.right - 560), y: box.top - 16, width: 820, height: 200 });
    const summary = await page.evaluate(id => {
        const cell = document.getElementById(id).querySelector('.pd-summary-interactive');
        if (cell === null) return null;
        const { x, y } = cell.getBoundingClientRect();
        return { x: x + 13, y: y + 12 };
    }, ids.paragraph);
    if (summary !== null) {
        await page.mouse.move(summary.x, summary.y);
        await settle(200);
        await page.mouse.down();
        await settle(400);
        const held = await page.evaluate(id => {
            const cell = document.getElementById(id).querySelector('.pd-summary-interactive');
            return { pressed: cell.getAttribute('aria-pressed'), fill: getComputedStyle(cell.querySelector('.pd-shape-area')).fill, summarized: document.getElementById(id).classList.contains('pa-summarized') };
        }, ids.paragraph);
        await page.mouse.up();
        check('held, Summarize fills with Doug\'s Opalescent Honey and the summary shows', held.pressed === 'true' && held.summarized && held.fill === 'rgb(254, 239, 201)', held);
    }

    await centre(ids.heading);
    await hover(ids.heading, .1, 10);
    const heading = await listed(ids.heading);
    check('a heading shows Heading Interactives at the end of its line', heading.kind === 'pd-heading-interactives', heading);
    await page.evaluate(() => scrollTo(0, 0));
    await settle(300);
    await hover(ids.title, .05, 10);
    const title = await listed(ids.title);
    check('the title shows Title Interactives at the end of its line', title.kind === 'pd-title-interactives', title);
    await page.evaluate(id => document.getElementById(id).querySelector('.pd-canonical-interactive').click(), ids.title);
    await settle(400);
    const titled = await page.evaluate(id => ({ pressed: document.getElementById(id).querySelector('.pd-canonical-interactive').getAttribute('aria-pressed'), note: document.getElementById(id).querySelector('textarea.pd-note') !== null }), ids.title);
    check('the title\'s note square changes state when pressed and opens its note', titled.pressed === 'true' && titled.note, titled);
    await page.keyboard.press('Escape');
    await settle(300);

    await centre(ids.figure);
    await hover(ids.figure, .5, 40);
    const figure = await listed(ids.figure);
    check('a figure shows Figure Interactives: notes, note, bookmark, fold, turns, reset', figure.kind === 'pd-figure-interactives' && figure.cells.some(cell => cell.includes('bookmark')) && figure.cells.some(cell => cell.includes('fold')), figure);
    const after = await page.evaluate(id => {
        const ids = [];
        for (let next = document.getElementById(id).nextElementSibling; next !== null && next.matches('.pd-paragraph'); next = next.nextElementSibling) ids.push(next.id);
        return ids;
    }, ids.figure);
    await page.evaluate(id => document.getElementById(id).querySelector('.pd-fold-interactive').click(), ids.figure);
    await settle(600);
    const folded = await page.evaluate(([id, after]) => ({
        hidden: after.map(one => document.getElementById(one)?.getClientRects().length === 0),
        plus: document.getElementById(id).querySelector('.pd-fold-interactive .pd-shape-sign').getAttribute('d').split('M').length - 1,
    }), [ids.figure, after]);
    check('folding a figure folds it and the paragraphs after it, and its square shows a plus', folded.hidden.length > 0 && folded.hidden.every(Boolean) && folded.plus === 2, folded);
    await page.evaluate(id => document.getElementById(id).querySelector('.pd-fold-interactive').click(), ids.figure);
    await settle(400);
    const stages = [];
    for (let step = 0; step < 3; step += 1) {
        await hover(ids.figure, .5, 40);
        stages.push(await page.evaluate(id => document.getElementById(id).querySelector('.pd-reset-interactive').getAttribute('data-state'), ids.figure));
        await page.evaluate(id => document.getElementById(id).querySelector('.pd-reset-interactive').click(), ids.figure);
        await settle(300);
    }
    check('Reset moves through its three stages, each with its own mark', stages.join(' ') === 'this all as-it-was', stages);

    await page.evaluate(() => document.querySelector('.pd-notes-interactive[aria-pressed="true"]')?.click());
    await settle(400);
    await centre(ids.tall);
    let tall = await boxOf(ids.tall);
    await away();
    const left = await over(ids.tall, tall.left - 30, tall.top + tall.height / 2);
    check('the left margin beside a paragraph shows its tools, fully by about 150ms', left[2][1] === 1, left);
    await page.mouse.move(tall.left - 30, tall.bottom + 400);
    const leaving = await page.evaluate(async id => {
        const cell = document.getElementById(id).querySelector(':scope > .pd-interactives > :not(.pd-canonical-interactive)');
        const fading = () => cell.getAnimations().find(animation => animation.transitionProperty === 'opacity');
        for (let frame = 0; frame < 60 && fading() === undefined; frame += 1) await new Promise(requestAnimationFrame);
        const fade = fading();
        if (fade === undefined) return null;
        const { delay, duration } = fade.effect.getTiming();
        const [from] = fade.effect.getKeyframes();
        await fade.finished;
        return { from: Number(from.opacity), stays: delay, gone: delay + duration, left: Number(getComputedStyle(cell).opacity) };
    }, ids.tall);
    check('leaving, they still turn off slowly: there at 300ms, gone by 800ms', leaving !== null && leaving.from === 1 && leaving.stays >= 300 && leaving.gone <= 800 && leaving.left === 0, leaving);
    await away();
    const right = await over(ids.tall, tall.right + 12, tall.top + tall.height * .7);
    check('the right margin beside a paragraph shows its tools', right[2][1] === 1, right);
    const run = await page.evaluate(() => {
        const near = (upper, lower) => lower !== undefined && lower.getBoundingClientRect().top - upper.getBoundingClientRect().bottom < 60;
        const paragraphs = [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph.pa-margin')].filter(paragraph => !paragraph.matches('.pa-parenthetical') && paragraph.checkVisibility({ visibilityProperty: true }));
        const start = paragraphs.findIndex((paragraph, index) => near(paragraph, paragraphs[index + 1]) && near(paragraphs[index + 1], paragraphs[index + 2]));
        return paragraphs.slice(start, start + 3).map(paragraph => paragraph.id);
    });
    await centre(run[1]);
    await away();
    const middles = [];
    for (const id of run) {
        const { left, top, height } = await boxOf(id);
        middles.push([left + 40, top + height / 2]);
    }
    await page.mouse.move(...middles[0]);
    await settle(400);
    const first = await shown(run[0]);
    await page.mouse.move(...middles[1]);
    await settle(90);
    await page.mouse.move(...middles[2]);
    await settle(200);
    const passed = [];
    for (const id of run) passed.push(await shown(id));
    check('when the pointer moves down from one paragraph to the next, only the paragraph under the pointer shows its tools', run.length === 3 && first === 1 && passed.join(' ') === '0 0 1', { run, first, passed });
    await away();
    await centre(ids.figure);
    const pictured = await boxOf(ids.figure);
    await away();
    const beside = await over(ids.figure, pictured.left - 30, pictured.top + pictured.height / 2);
    check('the left margin beside a figure shows its tools', beside[2][1] === 1, beside);

    await page.evaluate(() => document.querySelector('.pd-notes-interactive').click());
    await settle(500);
    await centre(ids.tall);
    tall = await boxOf(ids.tall);
    await away();
    await page.mouse.move(tall.left - 30, tall.top + 20);
    await settle(170);
    const square = await page.evaluate(id => Number(getComputedStyle(document.getElementById(id).querySelector('.pd-canonical-interactive')).opacity), ids.tall);
    check('the note square appears with its list from the margin within 170ms', square === 1, { square });
    const words = await page.evaluate(id => {
        const walker = document.createTreeWalker(document.getElementById(id), NodeFilter.SHOW_TEXT);
        let text = walker.nextNode();
        while (text !== null && (text.parentElement.closest('a, button, textarea') !== null || text.length < 22)) text = walker.nextNode();
        const range = document.createRange();
        range.setStart(text, 0);
        range.setEnd(text, 1);
        const first = range.getBoundingClientRect();
        range.setStart(text, 20);
        range.setEnd(text, 21);
        return { from: first.left + 1, to: range.getBoundingClientRect().left + 1, y: first.top + first.height / 2 };
    }, ids.tall);
    await page.mouse.move(words.from, words.y);
    await page.mouse.down();
    await page.mouse.move(words.to, words.y, { steps: 6 });
    await page.mouse.up();
    await settle(500);
    const highlighted = await page.evaluate(() => CSS.highlights.get('pa-highlight')?.size ?? 0);
    await page.mouse.click(tall.left - 20, words.y);
    await settle(400);
    const kept = await page.evaluate(() => CSS.highlights.get('pa-highlight')?.size ?? 0);
    check('a click in the margin beside a highlight leaves the highlight alone', highlighted > 0 && kept === highlighted, { highlighted, kept });
    await page.mouse.move(tall.left - 20, tall.top + 30);
    await page.mouse.down();
    await settle(500);
    const summarizing = await page.evaluate(id => document.getElementById(id).classList.contains('pa-summarized'), ids.tall);
    await page.mouse.up();
    check('holding in the margin does not summarize', summarizing === false, { summarizing });
    await page.mouse.click(words.from + 5, words.y);
    await settle(400);
    const cleared = await page.evaluate(() => CSS.highlights.get('pa-highlight')?.size ?? 0);
    check('a click on the highlighted words still clears it', cleared === 0, { cleared });

    const navigator = await page.evaluate(() => [...document.querySelector('.pd-parts > .pd-interactives')?.classList ?? []]);
    check('the Navigator\'s head has Navigator Interactives', navigator.includes('pd-navigator-interactives'), navigator);
    const illustrator = await page.evaluate(() => [...document.querySelector('.pd-illustrator-bar > .pd-interactives')?.classList ?? []]);
    check('the Illustrator\'s bar has Illustrator Interactives', illustrator.includes('pd-illustrator-interactives'), illustrator);
    const hollow = await page.evaluate(() => [...document.querySelectorAll('.pd-arrow-interactive .pd-shape')].filter(one => one.classList.contains('pa-on')).length);
    check('every arrow is hollow', hollow === 0, { filled: hollow });

    await page.setViewport({ width: 600, height: 864, deviceScaleFactor: 0 });
    await settle(1200);
    const placed = await page.evaluate(() => {
        const labels = scope => [...document.querySelectorAll(`${scope} [aria-label^="a note on "]`)].map(square => square.getAttribute('aria-label').slice('a note on '.length));
        return { page: labels('.pa-page.pa-open'), illustrator: labels('.pa-page.pa-open .pd-illustrator, .pd-illustrator') };
    });
    const [book, chapter] = (placed.page[0] ?? '').split(' / ');
    const own = placed.page.filter(place => /^\d+ /u.test(place.split(' / ')[2] ?? ''));
    const numbers = own.map(place => Number(place.split(' / ')[2].split(' ')[0]));
    check('the place of every Writing is its book, its chapter, its number and its first words, and the numbers go up', book !== '' && chapter === 'Books' && own.length > 50 && own.every(place => place.startsWith(`${book} / ${chapter} / `)) && numbers.every((number, index) => index === 0 || number > numbers[index - 1]), { first: own.slice(0, 3), count: own.length });
    check('and no two Writings of a chapter have one place, so a note belongs to one Writing', new Set(own).size === own.length, own.filter((place, index) => own.indexOf(place) !== index));
    await page.setViewport({ width: 1536, height: 864, deviceScaleFactor: 0 });
    await settle(600);
    const high = async height => {
        await page.setViewport({ width: 1536, height, deviceScaleFactor: 0 });
        await settle(600);
    };
    const note = async () => {
        await page.evaluate(() => document.querySelector('.pd-notes-interactive[aria-pressed="false"]')?.click());
        await settle(400);
        const from = await page.evaluate(() => Math.round(scrollY));
        await page.evaluate(id => document.getElementById(id).querySelector('.pd-canonical-interactive').click(), ids.tall);
        await settle(900);
        return { from, ...await place() };
    };
    const place = () => page.evaluate(id => {
        const { top, bottom } = document.getElementById(id).querySelector('textarea.pd-note').getBoundingClientRect();
        return { scroll: Math.round(scrollY), top: Math.round(top), bottom: Math.round(bottom), window: innerHeight };
    }, ids.tall);
    const shut = async () => {
        await page.evaluate(id => document.getElementById(id).querySelector('textarea.pd-note').select(), ids.tall);
        await page.keyboard.press('Delete');
        await page.keyboard.press('Escape');
        await settle(400);
    };
    await high(Math.round((await boxOf(ids.tall)).bottom) + 90);
    const whole = await note();
    check('a note that is whole on the screen moves nothing when it opens', whole.bottom <= whole.window && whole.scroll === whole.from, whole);
    await shut();
    await page.evaluate(() => scrollTo(0, 0));
    await high(Math.round((await boxOf(ids.tall)).bottom) + 14);
    const opened = await note();
    check('a note that opens past the foot of the screen comes whole into view, and the page moves no further', opened.scroll > opened.from && opened.bottom <= opened.window && opened.window - opened.bottom <= 20, opened);
    for (let line = 0; line < 6; line += 1) {
        await page.keyboard.type(`line ${line + 1}`);
        await page.keyboard.press('Enter');
    }
    await settle(700);
    const grown = await place();
    check('a note that grows as it is written stays whole on the screen', grown.scroll > opened.scroll && grown.bottom - grown.top > opened.bottom - opened.top && grown.bottom <= grown.window && grown.window - grown.bottom <= 20, { opened, grown });
    await shut();

    const drawn = await read('public-design/#books', { width: 1536, height: 864 });
    try {
        const squares = () => drawn.page.evaluate(() => {
            const margins = [...document.querySelectorAll('.pa-page.pa-open .pa-margin')].map(margin => ({ shown: margin.checkVisibility({ visibilityProperty: true }), count: margin.querySelectorAll(':scope > .pd-interactives .pd-interactive, :scope > .pd-wireframe-head > .pd-interactives .pd-interactive').length }));
            const inSlides = [...document.querySelectorAll('.pa-page.pa-open .pa-slide')].map(slide => slide.querySelectorAll('.pd-interactives .pd-interactive').length);
            return { shown: margins.filter(one => one.shown).length, without: margins.filter(one => one.shown && one.count === 0).length, slides: inSlides.filter(count => count > 0).length, squares: margins.reduce((sum, one) => sum + one.count, 0) };
        });
        const arrived = await squares();
        check('on arrival only the slide that is shown has its Interactives, and every Writing on the screen has them', arrived.slides === 1 && arrived.shown > 3 && arrived.without === 0, arrived);
        await drawn.page.keyboard.press('ArrowRight');
        await settle(1200);
        const turned = await squares();
        check('a slide that a reader turns to has them too, and the slide before keeps its own', turned.slides === 2 && turned.without === 0, turned);
        await drawn.page.evaluate(() => { location.hash = '#designs'; });
        await settle(1500);
        const elsewhere = await squares();
        await drawn.page.evaluate(() => { location.hash = '#books'; });
        await settle(2000);
        const again = await squares();
        check('another chapter has all of its own, and Books opens again with those that it had', elsewhere.shown > 3 && elsewhere.without === 0 && again.slides === turned.slides && again.without === 0, { elsewhere, again });
        const fold = () => drawn.page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pa-slide.pa-open .pd-fold-interactive')].find(one => one.closest('.pa-margin.pd-figure') !== null).click());
        await fold();
        await settle(600);
        await drawn.page.evaluate(() => { location.hash = '#designs'; });
        await settle(1500);
        await drawn.page.evaluate(() => { location.hash = '#books'; });
        await settle(2000);
        const folded = await squares();
        await fold();
        await settle(600);
        const unfolded = await squares();
        check('a paragraph that comes out of a fold has them', folded.shown < unfolded.shown && unfolded.without === 0, { folded, unfolded });
        await drawn.page.keyboard.press('ArrowRight');
        await settle(1200);
        await fold();
        await settle(600);
        await drawn.page.evaluate(() => { location.hash = '#designs'; });
        await settle(1500);
        await drawn.page.evaluate(() => { location.hash = '#books'; });
        await settle(2000);
        const away = await drawn.page.evaluate(() => {
            const figure = document.querySelector('.pa-page.pa-open .pa-slide .pd-figure.pa-folded');
            return { shown: figure.checkVisibility({ visibilityProperty: true }), folds: figure.querySelectorAll(':scope > .pd-interactives > .pd-fold-interactive').length };
        });
        check('a folded figure on a slide that is not shown has them already, so that its sign comes with the slide', !away.shown && away.folds === 1, away);
        await drawn.page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-presentations a')].at(-1).click());
        await settle(1500);
        const other = await squares();
        check('the slide of another Presentation has them when a reader changes to it', other.shown > 3 && other.without === 0, other);
        await drawn.page.setViewport({ width: 600, height: 864 });
        await settle(1200);
        const narrow = await squares();
        check('in a narrow window with a mouse, where every slide is shown, every slide has them', narrow.slides > 20 && narrow.without === 0, narrow);
        await drawn.page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
        await arrive(drawn.page, `${library}public-design/#books`);
        await reload(drawn.page);
        const phone = await squares();
        check('on a phone, where none is shown, none is drawn', phone.shown > 50 && phone.squares === 0, phone);
    } finally {
        await drawn.browser.close();
    }

    const tablet = await read('public-design/#books', { width: 820, height: 1180 });
    try {
        await tablet.page.setViewport({ width: 820, height: 1180, isMobile: true, hasTouch: true });
        await reload(tablet.page);
        const last = () => tablet.page.evaluate(() => {
            const paragraph = [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph.pa-margin')].filter(one => one.checkVisibility({ visibilityProperty: true }) && one.querySelector(':scope > .pd-interactives > .pd-canonical-interactive') !== null).at(-1);
            return { id: paragraph.id, bottom: Math.round(paragraph.getBoundingClientRect().bottom), window: innerHeight };
        });
        await tablet.page.setViewport({ width: 820, height: (await last()).bottom + 14, isMobile: true, hasTouch: true });
        await settle(600);
        const low = await last();
        await tablet.page.evaluate(id => document.getElementById(id).querySelector('.pd-canonical-interactive').click(), low.id);
        await settle(1200);
        const lifted = await tablet.page.evaluate(id => {
            const note = document.getElementById(id).querySelector('textarea.pd-note');
            const { top, bottom } = note.getBoundingClientRect();
            return { top: Math.round(top), bottom: Math.round(bottom), written: document.activeElement === note };
        }, low.id);
        check('on a touch screen a note that opens low is lifted to the middle, clear of the keyboard', low.window - low.bottom < 20 && lifted.written && lifted.top > 0 && lifted.top < low.window / 2, { low, lifted });
    } finally {
        await tablet.browser.close();
    }
    check('no script errors', errors.length === 0, errors);
} finally {
    report();
    await browser.close();
}
