import { arrive, library, printed, promises, read, reload, seed, settle, show } from './2.4.8-on-tests~reader.mjs';

const { check, report } = promises('the book');

const opened = page => page.evaluate(() => document.querySelector('.pd-illustrator-bar > .pd-file-tab[aria-pressed="true"]')?.textContent.replace('‹›', '').trim() ?? null);

const counted = page => page.evaluate(() => document.querySelectorAll('.pd-illustrator-bar > .pd-file-tab').length + Number(document.querySelector('.pd-illustrator-bar > .pd-tab-count')?.textContent || 0));

const press = async (page, key, wait = 1100) => {
    await page.keyboard.press(key);
    await settle(wait);
};

const standing = page => page.evaluate(() => {
    const figures = [...document.querySelectorAll('.pa-page.pa-open .pd-figure.pa-margin')].filter(one => one.getClientRects().length > 0);
    const offsets = figures.map(one => one.getBoundingClientRect().top - Number.parseFloat(getComputedStyle(one).scrollMarginBlockStart || '0'));
    const at = offsets.findIndex(offset => Math.abs(offset) < 4);
    const pane = document.querySelector('.pd-illustrator :is(.pd-plates, .pd-previews, .pd-pane)');
    return { figures: figures.length, at, scrolled: Math.round(scrollY), pane: pane === null ? null : Math.round(pane.scrollTop) };
});

const shown = page => page.evaluate(() => {
    const open = document.querySelector('.pa-page.pa-open');
    return {
        highlights: [...CSS.highlights.get('pa-highlight') ?? []].filter(range => open.contains(range.startContainer)).length,
        bookmarks: open.querySelectorAll('.pa-bookmarked').length,
        folds: open.querySelectorAll('.pd-figure.pa-folded').length,
        notes: open.querySelectorAll('.pd-canonical-interactive[data-state="written"]').length,
    };
});

const bare = page => page.evaluate(async () => {
    const names = css => new Set([...css.matchAll(/\.([A-Za-z][\w-]*)/gu)].map(([, name]) => name));
    const [, sheet] = /href="([^"]+)" data-prerendered/u.exec(await (await fetch(location.pathname)).text());
    const printed = names(await (await fetch(sheet)).text());
    const ruled = names([...document.styleSheets].filter(sheet => sheet.href === null || sheet.href.startsWith(location.origin)).flatMap(sheet => [...sheet.cssRules]).map(rule => rule.cssText).join(' '));
    const worn = new Set([...document.querySelectorAll('#root *')].filter(element => element.checkVisibility({ visibilityProperty: true })).flatMap(element => [...element.classList]));
    return [...worn].filter(name => printed.has(name) && !ruled.has(name));
});

const follows = async page => {
    const paragraphs = await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph.pa-margin')].filter(one => {
        const box = one.getBoundingClientRect();
        return box.top > 100 && box.bottom < innerHeight - 20;
    }).map(one => {
        const box = one.getBoundingClientRect();
        return { x: box.left + 20, y: box.top + 10 };
    }));
    for (const at of paragraphs) {
        await page.mouse.move(at.x, at.y);
        await settle(400);
        const spot = await page.evaluate(() => {
            const key = text => text.toLowerCase().replace(/[^a-z ]/gu, '').trim().replace(/s$/u, '');
            const regions = new Set([...document.querySelectorAll('.pd-wireframe .pd-region-name')].filter(one => one.checkVisibility({ visibilityProperty: true })).map(one => key(one.textContent)));
            const phrase = [...(CSS.highlights.get('pa-trace') ?? [])].map(one => {
                const range = new Range();
                range.setStart(one.startContainer, one.startOffset);
                range.setEnd(one.endContainer, one.endOffset);
                return range;
            }).find(range => regions.has(key(range.toString())));
            if (phrase === undefined) return null;
            const box = phrase.getBoundingClientRect();
            return { phrase: phrase.toString(), x: box.left + box.width / 2, y: box.top + box.height / 2 };
        });
        if (spot === null) continue;
        await page.mouse.click(spot.x, spot.y);
        await settle(700);
        const { lit, named } = await page.evaluate(phrase => {
            const key = text => text.toLowerCase().replace(/[^a-z ]/gu, '').trim().replace(/s$/u, '');
            return {
                lit: [...(CSS.highlights.get('pa-trace-figure') ?? [])].filter(range => {
                    const container = range.startContainer instanceof Element ? range.startContainer : range.startContainer.parentElement;
                    return container?.closest('.pd-wireframe .pd-region-name') !== null;
                }).map(range => range.toString()),
                named: [...document.querySelectorAll('.pd-wireframe .pd-region-name')].filter(one => key(one.textContent) === key(phrase)).length,
            };
        }, spot.phrase);
        await page.evaluate(() => document.querySelectorAll('.pd-trace-chip > .pd-interactive')[2]?.click());
        await settle(500);
        return { phrase: spot.phrase, lit, named };
    }
    return { phrase: null, lit: [], named: 0 };
};

const { browser, page } = await read('public-design/#books');
try {
    const key = text => text.toLowerCase().replace(/[^a-z ]/gu, '').trim().replace(/s$/u, '');
    const followed = await follows(page);
    check('a press on a phrase that names a region lights the name of that region in every wireframe', followed.phrase !== null && followed.named > 0 && followed.lit.length === followed.named && followed.lit.every(one => key(one) === key(followed.phrase)), { phrase: followed.phrase, lit: followed.lit.length, named: followed.named });

    const all = await counted(page);
    const first = await opened(page);
    const round = [first];
    for (let step = 0; step < all; step += 1) {
        await press(page, 'ArrowRight', 500);
        round.push(await opened(page));
    }
    check('the right arrow goes through every tab of the Illustrator and comes back round to the first', all > 1 && new Set(round.slice(0, all)).size === all && round[all] === first, round);
    await press(page, 'ArrowLeft', 500);
    const last = await opened(page);
    check('the left arrow goes from the first tab back round to the last', last === round[all - 1], { first, last });
    await press(page, 'ArrowRight', 500);

    const drawn = await page.evaluate(() => document.querySelector('.pa-page.pa-open .pd-diagram[id]:has(.pd-caption)')?.id ?? null);
    if (drawn !== null) await show(page, drawn);
    const held = await opened(page);
    await page.evaluate(id => document.getElementById(id)?.querySelector('.pd-caption')?.click(), drawn);
    await settle(900);
    const pressed = await opened(page);
    check('a click on a diagram in the page leaves the Illustrator on its tab', drawn !== null && held !== null && held !== 'abstraction.txt' && pressed === held, { held, pressed });

    await arrive(page, `${library}public-design/#designs`);
    await page.evaluate(() => scrollTo(0, 0));
    await settle(400);
    await press(page, 'ArrowUp');
    const top = await standing(page);
    check('above the first figure the up arrow goes nowhere, and never round to the last', top.scrolled === 0, top);
    await press(page, 'ArrowDown');
    const one = await standing(page);
    await press(page, 'ArrowDown');
    const two = await standing(page);
    await press(page, 'ArrowUp');
    const back = await standing(page);
    check('the down arrow brings the first figure to the top of the page, and then the second', one.figures > 2 && one.at === 0 && two.at === 1, { one, two });
    check('the up arrow takes the page back to the figure before', back.at === 0, back);

    await page.evaluate(() => scrollTo(0, 0));
    await settle(400);
    await page.keyboard.press('ArrowDown');
    await settle(80);
    await press(page, 'ArrowDown');
    const quick = await standing(page);
    check('two presses in quick succession go two figures, not the same one twice', quick.at === 1, quick);

    const view = page.viewport();
    await page.setViewport({ ...view, height: 480 });
    await page.evaluate(() => scrollTo(0, 0));
    await settle(600);
    let turned = 0;
    for (const tabs = await counted(page); turned < tabs && await opened(page) !== 'abstraction.txt'; turned += 1) await press(page, 'ArrowRight', 600);
    await page.evaluate(() => {
        const plates = document.querySelector('.pd-illustrator .pd-plates');
        if (plates !== null) plates.scrollTop = 400;
    });
    await settle(300);
    const before = { tab: await opened(page), pane: (await standing(page)).pane };
    await press(page, 'ArrowDown');
    await press(page, 'ArrowDown');
    await press(page, 'ArrowUp');
    const after = { tab: await opened(page), pane: (await standing(page)).pane };
    check('moving from figure to figure leaves the Illustrator where it was, on its tab and at its scroll', before.tab === 'abstraction.txt' && before.pane > 0 && before.tab === after.tab && before.pane === after.pane, { before, after });
    for (; turned > 0; turned -= 1) await press(page, 'ArrowLeft', 600);
    await page.setViewport(view);
    await settle(600);

    await page.evaluate(() => {
        const figures = [...document.querySelectorAll('.pa-page.pa-open .pd-figure.pa-margin')].filter(one => one.getClientRects().length > 0);
        figures.at(-1).scrollIntoView({ block: 'start' });
        scrollBy(0, 8);
    });
    await settle(400);
    const end = await standing(page);
    await press(page, 'ArrowDown');
    const beyond = await standing(page);
    check('past the last figure the down arrow never goes round to the first', beyond.scrolled >= end.scrolled, { end: end.scrolled, beyond: beyond.scrolled });

    await arrive(page, `${library}public-design/#templates`);
    const alone = await counted(page);
    await press(page, 'ArrowRight', 1500);
    const right = await page.evaluate(() => location.hash);
    await press(page, 'ArrowLeft', 1500);
    const left = await page.evaluate(() => location.hash);
    check('with one tab the arrows keep to the Illustrator and never leave the chapter', alone === 1 && right === '#templates' && left === '#templates', { tabs: alone, right, left });

    const print = await printed();
    try {
        await arrive(page, `${print.address}public-design/#books`);
        const [paragraph, figure] = await page.evaluate(() => ['.pd-paragraph.pa-margin', '.pd-figure.pa-margin'].map(kind => {
            const writing = [...document.querySelectorAll(`.pa-page.pa-open ${kind}`)].find(one => one.checkVisibility({ visibilityProperty: true }) && one.textContent.length > 80);
            return writing.querySelector('.pd-canonical-interactive').getAttribute('aria-label').replace('a note on ', '');
        }));
        await seed(page, { notes: 1, kept: { [paragraph]: [['highlight', '4 24']], [figure]: [['bookmark', ''], ['fold', '']] } });
        const whole = seen => seen.highlights === 1 && seen.bookmarks === 1 && seen.folds === 1 && seen.notes === 1;
        const again = await shown(page);
        check('a printed page that opens at a chapter shows the highlight, the bookmark, the fold and the note that a person made there before', whole(again), again);
        await page.evaluate(() => { location.hash = ''; });
        await settle(600);
        await reload(page);
        await page.evaluate(() => document.querySelector('.pd-front a').click());
        await settle(2000);
        const turned = await shown(page);
        check('and it shows them when that chapter opens from the cover', whole(turned), turned);

        const unstyled = {};
        for (const book of print.books) {
            await page.goto(`${print.address}${book}/`, { waitUntil: 'domcontentloaded' });
            await page.waitForFunction(() => document.querySelector('.pd-book') !== null && document.querySelector('link[data-prerendered]') === null, { timeout: 60000 });
            await settle(300);
            const names = await bare(page);
            if (names.length > 0) unstyled[book] = names;
        }
        check('every printed book keeps its styles when the app takes the page over from the print', print.books.length > 0 && Object.keys(unstyled).length === 0, { books: print.books.length, unstyled });
    } finally {
        await print.close();
    }
} finally {
    await browser.close();
    report();
}
