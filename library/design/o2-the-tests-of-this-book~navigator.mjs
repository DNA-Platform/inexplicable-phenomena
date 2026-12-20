import { photograph, promises, read, reload, seed, settle } from './o2-the-tests-of-this-book~reader.mjs';

const { browser, page } = await read();
const { check, report } = promises('the Navigator');

const measure = () => page.evaluate(() => {
    const box = element => {
        if (element === null || element === undefined) return null;
        const { left, top, right, bottom, width, height } = element.getBoundingClientRect();
        return { left, top, right, bottom, width, height };
    };
    const words = element => {
        if (element === null || element === undefined) return null;
        const range = document.createRange();
        range.selectNodeContents(element);
        return range.getBoundingClientRect().left;
    };
    const catalogue = document.querySelector('.pd-annotation-catalogue');
    const layer = document.querySelector('.pd-parts').parentElement;
    const tree = [...layer.children].find(one => !one.matches('.pd-parts, .pd-annotation-catalogue, .pd-divider'));
    const named = text => [...tree.querySelectorAll('*')].find(one => one.children.length === 0 && one.textContent.trim() === text);
    const swap = element => element === null || element === undefined ? null : { state: element.dataset.state, label: element.getAttribute('aria-label'), shown: getComputedStyle(element).display !== 'none' };
    const tip = one => one.querySelector('.pd-tip')?.textContent ?? '';
    return {
        viewport: innerHeight,
        nav: box(layer.parentElement),
        layer: box(layer),
        head: box(layer.querySelector(':scope > .pd-parts')),
        tree: box(tree),
        treeEnds: Math.max(...[...tree.querySelectorAll('*')].filter(one => one.getClientRects().length > 0).map(one => one.getBoundingClientRect().bottom)),
        divider: box(layer.querySelector(':scope > .pd-divider')),
        dividerShown: getComputedStyle(layer.querySelector(':scope > .pd-divider')).display !== 'none',
        catalogue: box(catalogue),
        scrolls: catalogue === null ? null : [catalogue.scrollHeight, catalogue.clientHeight],
        swapped: layer.hasAttribute('data-swapped'),
        contentsSwap: swap(layer.querySelector(':scope > .pd-parts > .pd-swap-interactive')),
        annotationsSwap: swap(catalogue?.querySelector('.pd-catalogue-head > .pd-swap-interactive')),
        groups: [...(catalogue?.querySelectorAll('.pd-catalogue-group > .pd-interactive') ?? [])].map(one => ({ text: one.textContent.replace(tip(one), '').trim(), state: one.dataset.state, color: getComputedStyle(one).color })),
        entries: catalogue?.querySelectorAll('.pd-catalogue-entry').length ?? 0,
        parentColor: getComputedStyle(named('Chapters')).color,
        leafWords: words(named('Books')),
        entryWords: words(catalogue?.querySelector('.pd-catalogue-entry > .pd-interactive:nth-child(2)')?.firstChild),
    };
});

try {
    await seed(page, { notes: 8 });
    let seen = await measure();
    check('with a few, the annotations stand right beneath the tree, never at the foot', Math.abs(seen.divider.top - seen.tree.bottom) < 1 && seen.tree.bottom - seen.treeEnds < 20, { treeEnds: seen.treeEnds, divider: seen.divider.top });
    check('the Navigator stands inside the window', seen.nav.bottom <= seen.viewport && seen.catalogue.bottom <= seen.nav.bottom + 0.5, { nav: seen.nav.bottom, viewport: seen.viewport });
    check('every row stands under a group drawn like the tree\'s parents, the chapter first', seen.groups.length >= 2 && seen.groups.every(one => one.color === seen.parentColor) && seen.groups[0].text === 'Books', seen.groups);
    check('an annotation\'s words start where a chapter\'s do in the tree', Math.abs(seen.entryWords - seen.leafWords) <= 1, { entry: seen.entryWords, leaf: seen.leafWords });
    check('a down triangle on the contents and an up triangle on the annotations', seen.contentsSwap?.state === 'down' && seen.annotationsSwap?.state === 'up' && seen.contentsSwap.shown, { contents: seen.contentsSwap, annotations: seen.annotationsSwap });
    await photograph(page, 'navigator', { width: 300 });

    const before = seen.divider.top;
    const grip = { x: seen.nav.left + 120, y: seen.divider.top + 4 };
    await page.mouse.move(grip.x, grip.y);
    await page.mouse.down();
    for (let step = 1; step <= 10; step += 1) await page.mouse.move(grip.x, grip.y + step * 12);
    await page.mouse.up();
    await settle(400);
    seen = await measure();
    check('the divider drags, following the pointer down 120 pixels', Math.abs(seen.divider.top - (before + 120)) < 2, { before, after: seen.divider.top });
    const dragged = seen.divider.top;
    await reload(page);
    seen = await measure();
    check('and the reader\'s split is kept across a visit', Math.abs(seen.divider.top - dragged) < 2, { kept: dragged, now: seen.divider.top });

    const slot = seen.divider.top - seen.layer.top;
    await page.evaluate(() => document.querySelector('.pd-parts > .pd-swap-interactive').click());
    await settle(500);
    seen = await measure();
    check('the down triangle swaps them, the annotations on top', seen.swapped && seen.catalogue.top <= seen.layer.top + 0.5 && seen.head.top >= seen.divider.bottom - 0.5, { catalogue: seen.catalogue.top, head: seen.head.top });
    check('the slots keep their sizes, so the annotations take the bigger one', Math.abs(seen.divider.top - seen.layer.top - slot) < 2, { before: slot, after: seen.divider.top - seen.layer.top });
    check('and the triangles turn, up on the contents and down on the annotations', seen.contentsSwap?.state === 'up' && seen.annotationsSwap?.state === 'down', { contents: seen.contentsSwap, annotations: seen.annotationsSwap });
    await photograph(page, 'navigator-swapped', { width: 300 });
    await reload(page);
    seen = await measure();
    check('the swap is kept across a visit', seen.swapped && seen.catalogue.top <= seen.layer.top + 0.5, { swapped: seen.swapped });
    await page.evaluate(() => document.querySelector('.pd-catalogue-head > .pd-swap-interactive').click());
    await settle(500);
    seen = await measure();
    check('the annotations\' triangle swaps them back', !seen.swapped && seen.head.top <= seen.layer.top + 0.5 && Math.abs(seen.divider.top - seen.layer.top - slot) < 2, { swapped: seen.swapped, slot: seen.divider.top - seen.layer.top });

    const entries = seen.entries;
    await page.evaluate(() => document.querySelectorAll('.pd-catalogue-group > .pd-interactive')[1].click());
    await settle(400);
    seen = await measure();
    check('a group folds like the tree\'s, its rows going and its chevron turning', seen.entries < entries && seen.groups[1].state === 'closed', { before: entries, after: seen.entries, group: seen.groups[1] });
    for (let step = 0; step < 12 && seen.groups[1].state === 'closed'; step += 1) {
        await page.evaluate(() => [...document.querySelectorAll('.pd-catalogue-head .pd-turns > .pd-interactive')][1].click());
        await settle(350);
        seen = await measure();
    }
    check('stepping to an annotation in a folded group opens it', seen.groups[1].state === 'open', seen.groups[1]);

    await page.evaluate(() => document.querySelector('.pd-divider').focus());
    const keyed = (await measure()).divider.top;
    await page.keyboard.press('ArrowUp');
    await settle(300);
    seen = await measure();
    check('the divider moves a row with the arrow keys', Math.abs(seen.divider.top - (keyed - 22)) < 2, { before: keyed, after: seen.divider.top });

    await page.hover('.pd-parts');
    await settle(300);
    await page.evaluate(() => [...document.querySelectorAll('.pd-parts button')].find(one => one.querySelector('.pd-tip')?.textContent === 'Write a note')?.click());
    await settle(600);
    const noting = await page.evaluate(() => {
        const head = document.querySelector('.pd-parts');
        const note = head.querySelector(':scope > .pd-note');
        const label = head.querySelector(':scope .pd-label');
        const tree = [...head.parentElement.children].find(one => !one.matches('.pd-parts, .pd-annotation-catalogue, .pd-divider'));
        const box = one => one?.getBoundingClientRect();
        return { head: box(head)?.top, note: box(note) && { top: box(note).top, bottom: box(note).bottom, width: box(note).width }, width: box(head).width, label: [label.scrollWidth, label.clientWidth], tree: box(tree).top, focused: document.activeElement === note };
    });
    check('the Navigator\'s note opens beneath its head row, the head\'s width, and takes the focus', noting.note !== null && Math.abs(noting.note.top - (noting.head + 33)) < 1 && Math.abs(noting.note.width - noting.width) < 2 && noting.focused, noting);
    check('it never squeezes the head\'s label or lies over the tree', noting.label[0] <= noting.label[1] + 1 && noting.tree >= noting.note.bottom - 1, noting);

    await seed(page, { notes: 30 });
    await page.setViewport({ width: 1540, height: 700 });
    await settle(800);
    seen = await measure();
    check('many, in a short window: everything stays inside it and the annotations scroll', seen.nav.bottom <= seen.viewport && seen.catalogue.bottom <= seen.viewport && seen.scrolls[0] > seen.scrolls[1], { nav: seen.nav.bottom, viewport: seen.viewport, scrolls: seen.scrolls });
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await settle(800);
    seen = await measure();
    check('and at the end of the chapter too', seen.nav.bottom <= seen.viewport + 0.5 && seen.nav.top >= 0, { nav: seen.nav, viewport: seen.viewport });

    await seed(page, { notes: 0 });
    seen = await measure();
    check('with no annotations there is no divider and no swap', !seen.dividerShown && seen.contentsSwap?.shown === false, { divider: seen.dividerShown, swap: seen.contentsSwap });
} finally {
    await seed(page, { notes: 0, shown: false }).catch(() => undefined);
    report();
    await browser.close();
}
