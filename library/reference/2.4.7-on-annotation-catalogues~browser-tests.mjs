import { followLink, photograph, promises, read, seed, settle, show } from './2.4.8-on-tests~reader.mjs';

const { browser, page } = await read('public-design/#books', { width: 1536, height: 864 });
const { check, report } = promises('the annotations\' catalogue');

const centre = async id => {
    await show(page, id);
    await page.evaluate(id => document.getElementById(id).scrollIntoView({ block: 'center' }), id);
    await settle(400);
};
const highlight = async (id, from, to) => {
    await centre(id);
    const span = await page.evaluate((id, from, to) => {
        const walker = document.createTreeWalker(document.getElementById(id), NodeFilter.SHOW_TEXT);
        const texts = [];
        for (let text = walker.nextNode(); text !== null; text = walker.nextNode()) if (text.parentElement.closest('a, button, textarea') === null) texts.push(text);
        const text = texts.find(one => one.data.length > to);
        const range = document.createRange();
        range.setStart(text, from);
        range.setEnd(text, from + 1);
        const start = range.getBoundingClientRect();
        range.setStart(text, to);
        range.setEnd(text, to + 1);
        const end = range.getBoundingClientRect();
        return { from: start.left + 1, to: end.left + 1, y: start.top + start.height / 2 };
    }, id, from, to);
    await page.mouse.move(span.from, span.y);
    await page.mouse.down();
    await page.mouse.move(span.to, span.y, { steps: 8 });
    await page.mouse.up();
    await settle(600);
};
const next = async () => {
    await page.evaluate(() => [...document.querySelectorAll('.pd-catalogue-head .pd-turns > .pd-interactive')][1].click());
    await settle(3400);
};
const home = async () => {
    await followLink(page, await page.evaluate(() => `#${document.querySelector('.pa-page.pa-open .pd-title').id}`));
    await settle(2400);
    await page.evaluate(() => scrollTo(0, 0));
};
const reach = () => page.evaluate(() => ({ top: scrollY === 0, end: Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight }));
const here = () => page.evaluate(() => document.querySelector('.pd-annotation-catalogue .pd-catalogue-entry.pa-here')?.className.replace('pd-catalogue-entry pd-catalogue-', '').split(' ')[0] ?? null);

try {
    const ids = await page.evaluate(() => {
        const open = document.querySelector('.pa-page.pa-open');
        const paragraphs = [...open.querySelectorAll('.pd-paragraph.pa-margin')].filter(one => !one.matches('.pd-looks, .pa-parenthetical'));
        const headings = [...open.querySelectorAll('.pd-heading.pa-margin')];
        const folding = headings.findLast(one => !one.closest('.pd-section').matches(':has(.pd-section)') && one.closest('.pd-section').querySelector('.pd-paragraph.pa-margin:not(.pd-looks, .pa-parenthetical)') !== null);
        return {
            figure: [...open.querySelectorAll('.pd-diagram.pa-margin')][7].id,
            highlight: paragraphs[10].id,
            note: paragraphs[20].id,
            folding: folding.id,
            inFolded: [...folding.closest('.pd-section').querySelectorAll('.pd-paragraph.pa-margin')].filter(one => !one.matches('.pd-looks, .pa-parenthetical'))[0].id,
        };
    });

    await centre(ids.figure);
    const figure = await page.evaluate(id => { const { left, top, width, height } = document.getElementById(id).getBoundingClientRect(); return { x: left + width / 2, y: top + height / 2 }; }, ids.figure);
    await page.mouse.move(figure.x, figure.y, { steps: 3 });
    await settle(400);
    await page.evaluate(id => document.getElementById(id).querySelector('.pd-bookmark-interactive').click(), ids.figure);
    await settle(400);
    await highlight(ids.highlight, 4, 40);
    await page.evaluate(() => document.querySelector('.pd-notes-interactive').click());
    await settle(400);
    await centre(ids.note);
    await page.evaluate(id => document.getElementById(id).querySelector('.pd-canonical-interactive').click(), ids.note);
    await settle(400);
    await page.keyboard.type('A note to visit.');
    await page.evaluate(() => document.activeElement.blur());
    await settle(300);
    await page.evaluate(id => document.getElementById(id).querySelector('.pd-canonical-interactive').click(), ids.note);
    await settle(300);
    await page.evaluate(() => document.querySelector('.pd-notes-interactive').click());
    await settle(400);
    await home();
    await page.mouse.move(700, 400);
    await settle(700);

    const facts = await page.evaluate(() => {
        const catalogue = document.querySelector('.pd-annotation-catalogue');
        const layer = catalogue.parentElement;
        const head = catalogue.querySelector('.pd-catalogue-head');
        const parts = layer.querySelector('.pd-parts');
        const style = (element, keys) => { const computed = getComputedStyle(element); return Object.fromEntries(keys.map(key => [key, computed[key]])); };
        const heads = ['height', 'backgroundColor', 'boxShadow', 'paddingLeft', 'fontSize', 'fontFamily'];
        const labels = ['fontSize', 'letterSpacing', 'textTransform', 'color', 'fontFamily'];
        return {
            heads: [style(head, heads), style(parts, heads)],
            labels: [style(head.querySelector('.pd-label'), labels), style(parts.querySelector('.pd-label'), labels)],
            rows: [...catalogue.querySelectorAll('.pd-catalogue-entry, .pd-catalogue-group')].map(row => ({ kind: row.className.replace(/pd-catalogue-(entry )?/gu, '').split(' ')[0], height: Math.round(row.getBoundingClientRect().height), lines: Math.round((row.querySelector('.pd-interactive:last-of-type') ?? row).getBoundingClientRect().height / 22) })),
            turns: [...head.querySelectorAll('.pd-turns > .pd-interactive')].map(one => one.disabled),
        };
    });
    check('the two heads are drawn alike: height, band, line, inset, type', JSON.stringify(facts.heads[0]) === JSON.stringify(facts.heads[1]) && JSON.stringify(facts.labels[0]) === JSON.stringify(facts.labels[1]), facts.heads);
    check('every row is one line of the tree, 22 pixels', facts.rows.every(row => row.height === 22 && row.lines === 1), facts.rows);
    check('three annotations listed under their groups, the bookmark first', facts.rows.filter(row => row.kind !== 'group').map(row => row.kind).join(' ') === 'bookmark highlight note' && facts.rows[0].kind === 'group' && facts.rows[1].kind === 'bookmark', facts.rows);
    check('at the start of the chapter, where no annotated writing is shown, nothing is marked and the turns are never greyed', await here() === null && facts.turns.every(one => one === false), facts.turns);
    await photograph(page, 'catalogue', { width: 300 });

    await page.evaluate(() => document.querySelector('.pd-annotation-catalogue .pd-catalogue-entry .pd-interactive:nth-child(2)').click());
    await settle(3400);
    const bookmarked = await page.evaluate(id => { const one = document.getElementById(id); return { shown: one.checkVisibility({ visibilityProperty: true }), top: Math.round(one.getBoundingClientRect().top), whole: one.getBoundingClientRect().bottom <= innerHeight }; }, ids.figure);
    const landed = await reach();
    check('a visited bookmark lands at the top of the window, or as near it as the page reaches, or it is whole on a page that has not scrolled, and its row is marked', bookmarked.shown && bookmarked.top >= -2 && (bookmarked.top <= 60 || landed.end || landed.top && bookmarked.whole) && await here() === 'bookmark', { bookmarked, landed });
    await next();
    const lit = await page.evaluate(() => {
        const kept = [...CSS.highlights.get('pa-highlight')][0];
        const range = document.createRange();
        range.setStart(kept.startContainer, kept.startOffset);
        range.setEnd(kept.endContainer, kept.endOffset);
        const { top, height } = range.getBoundingClientRect();
        return { middle: Math.round(top + height / 2), half: Math.round(innerHeight / 2), high: height };
    });
    const centred = await reach();
    check('▷ from the bookmark visits the highlight, its own words in the middle of the window, or as near it as the page reaches', lit.high > 0 && (Math.abs(lit.middle - lit.half) < 30 || (lit.middle < lit.half && lit.middle > 0 && centred.top) || (lit.middle > lit.half && lit.middle < 2 * lit.half && centred.end)) && await here() === 'highlight', { ...lit, ...centred });
    await next();
    const opened = await page.evaluate(id => {
        const note = document.getElementById(id).querySelector(':scope > textarea.pd-note');
        const box = note?.getBoundingClientRect();
        return { notes: document.querySelector('.pd-notes-interactive')?.getAttribute('aria-pressed'), text: note?.value ?? null, middle: box === undefined ? null : Math.round(box.top + box.height / 2 - innerHeight / 2) };
    }, ids.note);
    const noted = await reach();
    check('▷ again visits the note: notes come on and its note opens in the middle, or as near it as the page reaches', opened.notes === 'true' && opened.text === 'A note to visit.' && opened.middle !== null && (Math.abs(opened.middle) < 40 || (opened.middle < 0 && noted.top) || (opened.middle > 0 && noted.end)), { ...opened, ...noted });
    await next();
    check('▷ from the last annotation goes round to the first', await here() === 'bookmark', await here());
    await page.mouse.move(5, 5);
    await page.mouse.wheel({ deltaY: 1 });
    await centre(ids.highlight);
    await settle(300);
    check('scrolling after a visit lets go, and the row nearest 40% of the window is marked', await here() === 'highlight', await here());

    await page.evaluate(() => scrollTo(0, 0));
    await highlight(ids.inFolded, 4, 24);
    await centre(ids.folding);
    const folding = await page.evaluate(id => { const { left, top } = document.getElementById(id).getBoundingClientRect(); return { x: left + 40, y: top + 10 }; }, ids.folding);
    await page.mouse.move(folding.x, folding.y);
    await settle(400);
    await page.evaluate(id => document.getElementById(id).querySelector('.pd-fold-interactive').click(), ids.folding);
    await settle(500);
    const hidden = await page.evaluate(id => document.getElementById(id).getClientRects().length, ids.inFolded);
    await home();
    await settle(300);
    await page.evaluate(() => [...document.querySelectorAll('.pd-catalogue-highlight .pd-interactive:nth-child(2)')].at(-1).click());
    await settle(3400);
    const unfolded = await page.evaluate(id => { const one = document.getElementById(id); return { rects: one.getClientRects().length, top: Math.round(one.getBoundingClientRect().top) }; }, ids.inFolded);
    check('visiting a highlight inside a folded section, from another section of the chapter, shows the section, unfolds it and brings the words into view', hidden === 0 && unfolded.rects > 0 && unfolded.top > 0 && unfolded.top < 864, { hidden, unfolded });

    await seed(page, { notes: 30 });
    const full = await page.evaluate(() => { const catalogue = document.querySelector('.pd-annotation-catalogue'); const { left, top, width, height } = catalogue.getBoundingClientRect(); return { x: left + width / 2, y: top + height / 2, scrolls: catalogue.scrollHeight > catalogue.clientHeight }; });
    await page.mouse.move(full.x, full.y);
    await page.mouse.wheel({ deltaY: 200 });
    await settle(500);
    const wheeled = await page.evaluate(() => ({ catalogue: document.querySelector('.pd-annotation-catalogue').scrollTop, page: scrollY }));
    check('full, the catalogue scrolls its own rows under the wheel, not the page', full.scrolls && wheeled.catalogue > 0 && wheeled.page === 0, wheeled);
    await page.evaluate(() => { document.querySelector('.pd-annotation-catalogue').scrollTop = 0; });
    const mark = await page.evaluate(() => { const { left, top } = document.querySelector('.pd-catalogue-note > .pd-interactive:first-child').getBoundingClientRect(); return { x: left + 8, y: top + 11 }; });
    await page.mouse.move(mark.x, mark.y);
    await settle(700);
    const deleting = await page.evaluate(() => {
        const one = document.querySelector('.pd-catalogue-note > .pd-interactive:first-child');
        const [symbol, cross] = [...one.querySelectorAll('.pd-shape')].map(each => getComputedStyle(each).opacity);
        return { symbol, cross, tip: one.querySelector('.pd-tip').textContent };
    });
    check('pointing at a note\'s mark turns it into an × in a square, in Visual Studio Code Red Light', deleting.symbol === '0' && deleting.cross === '1' && deleting.tip === 'Delete this note', deleting);
    const before = await page.evaluate(() => document.querySelectorAll('.pd-annotation-catalogue .pd-catalogue-entry').length);
    await page.mouse.down();
    await page.mouse.up();
    await settle(600);
    const after = await page.evaluate(() => document.querySelectorAll('.pd-annotation-catalogue .pd-catalogue-entry').length);
    check('a press there deletes the note', after === before - 1, { before, after });
    await seed(page, { notes: 0, shown: false });
    const regions = await page.evaluate(() => document.querySelector('.pa-page.pa-open .pd-wireframe').id);
    await centre(regions);
    await page.evaluate(id => document.getElementById(id).querySelector('.pd-bookmark-interactive').click(), regions);
    await settle(600);
    const named = await page.evaluate(() => document.querySelector('.pd-catalogue-bookmark > .pd-interactive:nth-child(2)')?.firstChild?.textContent);
    check('a bookmark on the regions figure is listed by the name of the figure', named === 'The Three Regions', named);
    await centre(ids.figure);
    await page.evaluate(id => document.getElementById(id).querySelector('.pd-bookmark-interactive').click(), ids.figure);
    await settle(600);
    const both = await page.evaluate(() => ({
        rows: [...document.querySelectorAll('.pd-annotation-catalogue .pd-catalogue-entry')].map(row => row.className.replace(/pd-catalogue-(entry )?/gu, '').split(' ')[0]),
        pressed: document.querySelectorAll('.pa-page.pa-open .pd-bookmark-interactive[aria-pressed="true"]').length,
    }));
    check('a second bookmark leaves the first, and both are listed first, in the order of the book', both.pressed === 2 && both.rows.slice(0, 2).join(' ') === 'bookmark bookmark' && both.rows.filter(one => one === 'bookmark').length === 2, both);
    await page.evaluate(() => document.querySelector('.pd-catalogue-bookmark > .pd-interactive:first-child').click());
    await settle(600);
    const left = await page.evaluate(() => ({
        rows: [...document.querySelectorAll('.pd-catalogue-bookmark > .pd-interactive:nth-child(2)')].map(one => one.firstChild?.textContent),
        pressed: document.querySelectorAll('.pa-page.pa-open .pd-bookmark-interactive[aria-pressed="true"]').length,
    }));
    check('deleting one bookmark in the catalogue leaves the other', left.pressed === 1 && left.rows.length === 1 && left.rows[0] !== 'The Three Regions', left);

    const found = () => page.evaluate(id => {
        const figure = document.getElementById(id);
        const { top, bottom } = figure?.getBoundingClientRect() ?? {};
        return { shown: figure !== null && figure.checkVisibility({ visibilityProperty: true }) && bottom > 0 && top < innerHeight, address: location.hash, place: window.openPlace() };
    }, ids.figure);
    const chosen = {};
    for (const [from, address] of [['the beginning of the chapter', '#books'], ['another slide of its Presentation', '#names'], ['another chapter', '#designs']]) {
        await followLink(page, address);
        await settle(3400);
        const away = await found();
        await page.evaluate(() => document.querySelector('.pd-catalogue-bookmark > .pd-interactive:nth-child(2)').click());
        await settle(3400);
        chosen[from] = { away, ...await found() };
    }
    check('choosing a bookmark opens the slide of its figure, from the beginning of the chapter, from another slide and from another chapter, and the address names the chapter', Object.values(chosen).every(({ away, shown, address }) => !away.shown && shown && address === '#books'), chosen);
} finally {
    await seed(page, { notes: 0, shown: false }).catch(() => undefined);
    report();
    await browser.close();
}
