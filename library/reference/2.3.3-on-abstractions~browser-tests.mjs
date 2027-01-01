import { readFileSync } from 'node:fs';
import { arrive, library, promises, quiet, read, settle, show } from './2.4.8-on-tests~reader.mjs';

const drawn = name => [...readFileSync(new URL(`../design/${name}`, import.meta.url), 'utf8').matchAll(/<Diagram name="([^"]+)">(\s*<Principal \/>)?/gu)].map(([, diagram, principal]) => ({ name: diagram, principal: principal !== undefined }));

const { browser, page } = await read('public-design/#books');
const { check, report } = promises('the Abstraction in the Illustrator');

const facts = () => page.evaluate(() => {
    const seen = element => element.checkVisibility({ visibilityProperty: true });
    const named = diagram => diagram.querySelector('.pd-plate')?.dataset.diagram ?? '';
    const pane = document.querySelector('.pd-illustrator .pd-drawn.pa-shown .pd-plates');
    const diagrams = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram')];
    return {
        address: location.hash,
        place: window.openPlace(),
        tab: [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(tab => tab.getAttribute('aria-pressed') === 'true')?.textContent.replace(/[^\w.]/gu, '') ?? null,
        plates: pane === null ? [] : [...pane.querySelectorAll(':scope > .pd-plate')].map(plate => plate.dataset.diagram),
        scrolled: pane === null ? null : Math.round(pane.scrollTop),
        drawn: pane === null ? '' : pane.innerHTML,
        diagrams: diagrams.map(named),
        principal: diagrams.filter(diagram => diagram.classList.contains('pa-principal')).map(named),
        shown: diagrams.filter(seen).map(named),
    };
});
const places = () => page.evaluate(() => {
    const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
    const journey = Object.values(held).find(atom => atom !== null && typeof atom === 'object' && typeof atom.path === 'string' && 'opening' in atom);
    return journey === undefined || journey.path === '' ? [] : journey.path.split('\n');
});
const moved = async act => {
    const before = await page.evaluate(() => window.openPlace());
    await act();
    await page.waitForFunction(before => window.openPlace() !== before, { timeout: 8000 }, before).catch(() => undefined);
    await quiet(page);
    return facts();
};
const tab = async name => {
    await page.evaluate(name => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(tab => tab.textContent.includes(name))?.click(), name);
    await settle(700);
    return facts();
};

try {
    const chapter = drawn('1.1-books.tsx');
    const principal = chapter.filter(diagram => diagram.principal).map(diagram => diagram.name);
    const first = await tab('abstraction');
    check('in the Illustrator, the Abstraction of a chapter that marks Diagrams as principal shows those Diagrams alone, in the order of the chapter', principal.length > 0 && principal.length < chapter.length && first.plates.join() === principal.join(), { plates: first.plates, principal, diagrams: chapter.length });
    check('the Page still draws every Diagram of the chapter, and a principal Diagram has its mark', first.diagrams.join() === chapter.map(diagram => diagram.name).join() && first.principal.join() === principal.join(), { diagrams: first.diagrams.length, principal: first.principal });

    const last = first.plates.at(-1);
    const before = await places();
    const went = await moved(() => page.evaluate(name => document.querySelector(`.pd-illustrator .pd-drawn.pa-shown .pd-plates > .pd-plate[data-diagram="${name}"]`).click(), last));
    await settle(900);
    const after = await places();
    check('a click on one in the Illustrator shows the Section of its Diagram in the Page', went.place !== first.place && went.shown.includes(last), { place: went.place, shown: went.shown, clicked: last });
    check('and the address and the Journey keep the chapter', went.address === first.address && after.join() === before.join() && (after.at(-1) ?? '').endsWith(went.address), { address: went.address, before, after });

    await page.evaluate(() => { document.querySelector('.pd-illustrator .pd-drawn.pa-shown .pd-plates').scrollTop = 240; });
    await settle(300);
    const rest = await facts();
    const rows = await page.evaluate(() => [...document.querySelectorAll('nav .pd-section-catalogue .pd-catalogue-entry a')].map(row => row.getAttribute('href')));
    const other = rows.find(address => address !== rest.place);
    const section = await moved(() => page.evaluate(address => document.querySelector(`nav .pd-section-catalogue .pd-catalogue-entry a[href="${address}"]`).click(), other));
    check('a click on another Section changes neither the tab of the Illustrator, nor its scroll, nor a mark in it', section.place === other && rest.scrolled > 0 && section.tab === rest.tab && section.scrolled === rest.scrolled && section.drawn === rest.drawn, { place: section.place, tab: section.tab, scrolled: section.scrolled, was: rest.scrolled, same: section.drawn === rest.drawn });
    const name = await page.evaluate(() => [...document.querySelectorAll('.pd-presentations > :not(.pa-here) a')].find(one => one.checkVisibility({ visibilityProperty: true }))?.getAttribute('href') ?? null);
    const side = await moved(() => page.evaluate(address => [...document.querySelectorAll(`.pd-presentations a[href="${address}"]`)].find(one => one.checkVisibility({ visibilityProperty: true })).click(), name));
    check('and neither does a click on the name of the other Presentation', name !== null && side.place === name && side.tab === rest.tab && side.scrolled === rest.scrolled && side.drawn === rest.drawn, { place: side.place, tab: side.tab, scrolled: side.scrolled, same: side.drawn === rest.drawn });

    await arrive(page, `${library}public-design/#manuals`);
    await settle(1500);
    const whole = drawn('1.3-manuals.tsx');
    const every = await tab('abstraction');
    check('in a chapter that marks no Diagram, it shows every Diagram of the chapter', whole.length > 0 && whole.every(diagram => !diagram.principal) && every.plates.join() === whole.map(diagram => diagram.name).join(), { plates: every.plates, diagrams: whole.map(diagram => diagram.name) });

    const fits = async (width, height, phone) => {
        await page.setViewport({ width, height, isMobile: phone, hasTouch: phone });
        await arrive(page, `${library}public-design/#books`);
        const ids = await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-diagram')].map(diagram => diagram.id));
        const faults = [];
        const sizes = new Set();
        for (const id of ids) {
            const shown = await show(page, id);
            const fact = await page.evaluate(id => {
                const diagram = document.getElementById(id);
                const around = diagram.parentElement.getBoundingClientRect();
                const box = diagram.getBoundingClientRect();
                return {
                    beyond: Math.round(Math.max(box.right - around.right, around.left - box.left)),
                    page: document.documentElement.scrollWidth - document.documentElement.clientWidth,
                    plates: [...diagram.querySelectorAll(':scope > .pd-plate')].map(plate => {
                        const art = [...plate.querySelectorAll('.pd-art')].find(each => each.checkVisibility({ visibilityProperty: true })) ?? plate;
                        return { name: plate.dataset.diagram ?? '', size: Number.parseFloat(getComputedStyle(art).fontSize), scrolls: Math.max(plate.scrollWidth - plate.clientWidth, art.scrollWidth - art.clientWidth) };
                    }),
                };
            }, id);
            for (const plate of fact.plates) sizes.add(plate.size);
            if (!shown || fact.beyond > 0 || fact.page > 0 || fact.plates.length === 0 || fact.plates.some(plate => plate.scrolls > 0)) faults.push({ id, shown, ...fact });
        }
        return { diagrams: ids.length, faults, sizes: [...sizes].sort((a, b) => a - b) };
    };
    const laptop = await fits(1540, 884, false);
    check('on a laptop, every Diagram of a chapter fits its frame: no row is wider than its plate, and neither a plate nor the page scrolls sideways', laptop.diagrams > 0 && laptop.faults.length === 0, laptop);
    const tablet = await fits(820, 1180, false);
    check('and on a tablet every Diagram fits its frame', tablet.diagrams === laptop.diagrams && tablet.faults.length === 0, tablet);
    const phone = await fits(390, 844, true);
    check('and on a phone every Diagram fits its frame', phone.diagrams === laptop.diagrams && phone.faults.length === 0, phone);
} finally {
    report();
    await browser.close();
}
