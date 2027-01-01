import { arrive, library, promises, read, settle } from './2.4.8-on-tests~reader.mjs';

const { browser, page } = await read('public-design/#books--book');
const { check, report } = promises('the touch of an interactive');

const prepare = () => page.evaluate(() => {
    const parts = ['color', 'backgroundColor', 'borderTopColor', 'textDecorationColor', 'textDecorationLine', 'opacity', 'visibility', 'fill', 'stroke', 'boxShadow'];
    const style = (element, pseudo) => { const computed = getComputedStyle(element, pseudo); return parts.map(part => computed[part]).join(); };
    window.drawnAs = index => {
        const element = window.interactives[index];
        return [element, element.parentElement, ...element.querySelectorAll('*')].slice(0, 14).map(each => [style(each), style(each, '::before'), style(each, '::after')].join()).join(' / ');
    };
    const kinds = new Set();
    window.interactives = [];
    const places = [];
    for (const element of document.querySelectorAll('a[href], button, [role="button"]')) {
        const [box] = element.getClientRects();
        if (box === undefined || box.left < 0 || box.top < 0 || box.right > innerWidth || box.bottom > innerHeight || !element.checkVisibility({ visibilityProperty: true })) continue;
        const at = [box.left + box.width / 2, box.top + box.height / 2];
        const top = document.elementFromPoint(...at);
        if (top === null || !element.contains(top)) continue;
        if (element.matches('.pa-self-reference, [disabled], [aria-disabled="true"], :has(> .pa-silent), .pd-file-tab[aria-pressed="true"]')) continue;
        const region = ['pd-illustrator', 'pd-table-of-contents', 'pd-diagram', 'pd-definition', 'pd-running-head'].find(name => element.closest(`.${name}`) !== null) ?? (element.closest('nav') === null ? 'page' : 'navigator');
        const kind = `${region} ${element.localName} ${[...element.classList].filter(name => name.startsWith('pd-')).join(' ')}`;
        if (kinds.has(kind)) continue;
        kinds.add(kind);
        window.interactives.push(element);
        places.push({ kind: `${kind}: ${(element.getAttribute('aria-label') ?? element.textContent).trim().slice(0, 24)}`, at });
    }
    return places;
});

const touch = async () => {
    const mute = { arrives: [], held: [], faded: [] };
    const places = await prepare();
    for (const [index, { kind, at }] of places.entries()) {
        await page.mouse.move(2, 2);
        await settle(90);
        const rest = await page.evaluate(index => window.drawnAs(index), index);
        await page.mouse.move(...at);
        await settle(200);
        const arrived = await page.evaluate(index => window.drawnAs(index), index);
        const lit = await page.evaluate(index => window.interactives[index].matches('.pa-over, .pa-lit') || CSS.highlights.has('pa-lit-figure'), index);
        if (arrived === rest && !lit) mute.arrives.push(kind);
        await page.mouse.down();
        await settle(60);
        const held = await page.evaluate(index => window.drawnAs(index), index);
        if (held === arrived) mute.held.push(kind);
        if (await page.evaluate(index => { const [element] = [window.interactives[index]]; const tip = element.querySelector(':scope > .pd-tip'); return tip !== null && getComputedStyle(element).opacity !== '1'; }, index)) mute.faded.push(kind);
        await page.mouse.move(at[0] + 1, at[1]);
        await page.evaluate(() => addEventListener('click', event => { event.preventDefault(); event.stopImmediatePropagation(); }, { capture: true, once: true }));
        await page.mouse.up();
        await page.evaluate(() => getSelection()?.removeAllRanges());
    }
    return { ...mute, kinds: places.length };
};

try {
    for (const [where, address] of [['a chapter of figures', 'public-design/#books--book'], ['a chapter of code', 'public-reference-manual/#on-books'], ['the page of a library', 'public-library/']]) {
        await arrive(page, `${library}${address}`);
        const { arrives, held, faded, kinds } = await touch();
        check(`in ${where}, every kind of interactive answers when the pointer arrives`, kinds > 1 && arrives.length === 0, [kinds, arrives]);
        check(`in ${where}, every kind of interactive answers when it is held`, kinds > 1 && held.length === 0, [kinds, held]);
        check(`in ${where}, the tip of an interactive that is held stays whole`, faded.length === 0, faded);
    }
} finally {
    report();
    await browser.close();
}
