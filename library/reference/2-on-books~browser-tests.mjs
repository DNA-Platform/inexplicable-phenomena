import { arrive, library, promises, read, settle } from './2.4.8-on-tests~reader.mjs';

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

const { browser, page } = await read('public-design/#books');
try {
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

    await press(page, 'ArrowRight', 600);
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
    await press(page, 'ArrowLeft', 600);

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

    await page.evaluate(() => scrollTo(0, 0));
    await settle(400);
    const held = await opened(page);
    await page.evaluate(() => document.querySelector('.pa-page.pa-open .pd-drawing .pd-caption')?.click());
    await settle(900);
    const pressed = await opened(page);
    check('a press on a drawing in the page leaves the Illustrator on its tab', held !== null && held !== 'abstraction.txt' && pressed === held, { held, pressed });

    await arrive(page, `${library}public-design/#templates`);
    const alone = await counted(page);
    await press(page, 'ArrowRight', 1500);
    const right = await page.evaluate(() => location.hash);
    await press(page, 'ArrowLeft', 1500);
    const left = await page.evaluate(() => location.hash);
    check('with one tab the arrows keep to the Illustrator and never leave the chapter', alone === 1 && right === '#templates' && left === '#templates', { tabs: alone, right, left });
} finally {
    await browser.close();
    report();
}
