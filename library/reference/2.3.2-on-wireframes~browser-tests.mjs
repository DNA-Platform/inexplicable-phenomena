import { arrive, library, promises, read, reload, settle } from './2.4.8-on-tests~reader.mjs';

const { browser, page } = await read('public-reference-manual/#on-wireframes');
const { check, report } = promises('the Wireframe');

const facts = () => page.evaluate(() => {
    const seen = element => element.checkVisibility({ visibilityProperty: true });
    const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(seen) ?? null;
    if (figure === null) return null;
    const named = one => one.classList.contains('pd-region') ? one.querySelector('.pd-region-name').textContent.trim() : [...one.classList].find(name => name.startsWith('pd-part-') && name !== 'pd-part-mark').slice(8);
    const box = one => { const { left, top, width, height } = one.getBoundingClientRect(); return { left: Math.round(left), top: Math.round(top), width: Math.round(width), height: Math.round(height) }; };
    return {
        place: window.openPlace(),
        name: [...(figure.closest('.pd-section')?.querySelector('.pd-heading')?.childNodes ?? [])].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent).join('').trim(),
        lit: [...figure.querySelectorAll('.pd-lit')].map(named),
        chosen: [...figure.querySelectorAll('.pd-region-name[aria-pressed="true"]')].map(one => named(one.closest('.pd-region'))),
        device: figure.querySelector('.pd-frame').dataset.device ?? null,
        buttons: figure.querySelectorAll('.pd-wireframe-head button').length,
        says: [...figure.querySelectorAll('.pd-caption > [aria-hidden="false"]')].map(one => one.textContent.trim()).join(' | '),
        regions: [...figure.querySelectorAll('.pd-region')].map(one => ({ name: named(one), covered: one.classList.contains('pd-covered'), parts: [...one.querySelectorAll('.pd-part')].map(named), ...box(one) })),
        figure: box(figure),
        frame: box(figure.querySelector('.pd-frame')),
        page: document.documentElement.scrollHeight,
        wireframes: document.querySelectorAll('.pa-page.pa-open .pd-wireframe').length,
    };
});
const press = async (selector, wait = 900) => {
    const pressed = await page.evaluate(selector => {
        const seen = element => element.checkVisibility({ visibilityProperty: true });
        const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(seen);
        const target = figure?.querySelector(selector) ?? null;
        target?.click();
        return target !== null;
    }, selector);
    await settle(wait);
    return pressed;
};
const moved = async (act, wait = 3200) => {
    const before = await page.evaluate(() => window.openPlace());
    await act();
    await page.waitForFunction(before => window.openPlace() !== before, { timeout: 8000 }, before).catch(() => undefined);
    await settle(wait);
    return facts();
};

try {
    const plain = await facts();
    check('a wireframe with nothing lit shows the caption of one device and marks no region, and its head has no button', plain !== null && plain.lit.length === 0 && plain.chosen.length === 0 && Boolean(plain.device) && plain.says !== '' && plain.buttons === 0, plain);
    const first = plain.regions[0];
    await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe .pd-region-name')][0].click());
    await settle(600);
    const chosen = await facts();
    check('where no other wireframe of the plan lights a region, a click on the region marks it and shows its caption, in place', chosen.place === plain.place && chosen.chosen.join() === first.name && chosen.says !== plain.says && chosen.figure.height === plain.figure.height, { place: chosen.place, chosen: chosen.chosen, says: chosen.says });

    await arrive(page, `${library}public-design/#books`);
    await settle(2400);
    const rest = await facts();
    check('in a chapter with one wireframe for each part of a plan, the wireframe with nothing lit lights nothing', rest !== null && rest.wireframes > 1 && rest.lit.length === 0 && rest.chosen.length === 0, { wireframes: rest?.wireframes, lit: rest?.lit, name: rest?.name });
    check('a region with parts draws its parts', rest.regions.every(one => one.parts.length > 0), rest.regions.map(one => `${one.name}: ${one.parts.join(' ')}`));

    const lights = [];
    const marks = await page.evaluate(() => [...document.querySelectorAll('.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark > a')].map(one => one.getAttribute('href')));
    for (const address of marks.slice(1)) {
        const at = await moved(() => page.evaluate(address => document.querySelector(`.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark > a[href="${address}"]`).click(), address), 1600);
        if (at === null) continue;
        lights.push({ address, name: at.name, place: at.place, lit: at.lit, covered: at.regions.some(each => each.covered), says: at.says, figure: at.figure.height, top: at.figure.top, page: at.page, device: at.device, frame: at.frame.width });
    }
    const one = lights.filter(each => each.lit.length === 1);
    const fixed = lights.filter(each => each.lit.length === 0);
    check('every other wireframe of the plan lights the one region or part that its markup names, or lights nothing and shows a device', one.length > 0 && one.length + fixed.length === lights.length && lights.length === rest.wireframes - 1, lights.map(each => `${each.name}: ${each.lit.join(' ') || each.device}`));
    check('the figure has one height and one place at every one of them, and the page is as long', new Set(lights.map(each => each.figure)).size === 1 && new Set(lights.map(each => each.top)).size === 1 && new Set(lights.map(each => each.page)).size === 1 && lights[0].figure === rest.figure.height, { figure: [...new Set(lights.map(each => each.figure))], top: [...new Set(lights.map(each => each.top))], page: [...new Set(lights.map(each => each.page))], rest: rest.figure.height });

    await moved(() => page.evaluate(address => document.querySelector(`.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark > a[href="${address}"]`).click(), marks[0]), 1600);
    const target = lights.find(each => each.lit.join() === rest.regions[0].name);
    const went = await moved(() => press('.pd-region-name > a, .pd-region-name[role="button"]', 0));
    check('a click on a region goes to the section whose wireframe lights it', target !== undefined && went.name === target.name && went.lit.join() === rest.regions[0].name && went.place !== rest.place, { name: went.name, lit: went.lit, place: went.place });
    const part = went.regions[0].parts[0];
    const partly = await moved(() => press(`.pd-part-${part} > a`, 0));
    check('a click on a part of a region goes to the section whose wireframe lights the part', partly.lit.join() === part && partly.place !== went.place, { name: partly.name, lit: partly.lit, place: partly.place });

    await moved(() => page.evaluate(address => document.querySelector(`.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark > a[href="${address}"]`).click(), marks[0]), 1600);
    const over = lights.find(each => each.covered)?.address;
    const slid = over === undefined ? null : await moved(() => page.evaluate(address => document.querySelector(`.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark > a[href="${address}"]`).click(), over), 1600);
    check('a wireframe that is slid in its markup shows its region at the second place, over the region that it covers', slid !== null && slid.regions.some(each => each.covered) && slid.regions.find(each => each.name === 'Illustrator').width > rest.regions.find(each => each.name === 'Illustrator').width, slid?.regions.map(each => `${each.name} ${each.width}${each.covered ? ' covered' : ''}`));
    const back = slid === null ? null : (await press('.pd-region.pd-lit > .pd-region-name'), await facts());
    const again = slid === null ? null : (await press('.pd-region.pd-lit > .pd-region-name'), await facts());
    check('a click on the region that such a wireframe lights slides the region back in place, and a second click slides it again', back !== null && back.place === slid.place && back.name === slid.name && !back.regions.some(each => each.covered) && again.regions.some(each => each.covered) && back.figure.height === slid.figure.height && back.page === slid.page, { place: back?.place, name: back?.name, back: back?.regions.filter(each => each.covered).length, again: again?.regions.filter(each => each.covered).length });

    const leading = async (scroll = false) => {
        await arrive(page, `${library}public-design/#books`);
        await settle(1600);
        if (scroll) {
            await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(element => element.checkVisibility({ visibilityProperty: true })).scrollIntoView({ block: 'center' }));
            await settle(800);
        }
        return page.evaluate(() => {
            const seen = element => element.checkVisibility({ visibilityProperty: true });
            const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(seen);
            const region = [...figure.querySelectorAll('.pd-region')].find(one => one.querySelector('.pd-region-name > a') !== null && one.querySelector('.pd-part > a') !== null);
            if (region === undefined) return null;
            const link = region.querySelector('.pd-region-name > a');
            const part = region.querySelector('.pd-part > a');
            const text = link.getBoundingClientRect();
            const box = region.getBoundingClientRect();
            const inside = (x, y, rect) => x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
            let beside = null;
            for (let y = box.bottom - 3; y > box.top && beside === null; y -= 2)
                for (const x of [box.left + box.width / 2, box.left + 4, box.right - 4])
                    if (beside === null && document.elementFromPoint(x, y) === link && !inside(x, y, text)) beside = { x, y };
            const { left, top, width, height } = part.getBoundingClientRect();
            return { region: new URL(link.href).hash, part: new URL(part.href).hash, beside, on: { x: left + width / 2, y: top + height / 2 } };
        });
    };
    const controls = () => page.evaluate(() => {
        const seen = element => element.checkVisibility({ visibilityProperty: true });
        const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(seen);
        const named = one => `${one.closest('.pd-part') === null ? 'region' : 'part'} ${one.textContent.trim()} ${one.getAttribute('href') ?? 'button'}`;
        return { all: [...figure.querySelectorAll('.pd-frame :is(a[href], [role="button"])')].map(named), regions: [...figure.querySelectorAll('.pd-region')].map(region => ({ name: region.querySelector('.pd-region-name').textContent.trim(), href: region.querySelector('.pd-region-name > a') === null ? null : new URL(region.querySelector('.pd-region-name > a').href).hash, parts: [...region.querySelectorAll('.pd-part')].map(part => ({ name: [...part.classList].find(name => name.startsWith('pd-part-') && name !== 'pd-part-mark').slice(8), href: part.querySelector(':scope > a') === null ? null : new URL(part.querySelector(':scope > a').href).hash })) })) };
    });
    const placeOf = name => lights.find(each => each.lit.join() === name)?.place ?? null;
    await leading();
    const opening = await controls();
    check('a region or a part that another wireframe of the plan lights is a link to the section of that wireframe, and no other is', opening.regions.length > 0 && opening.regions.every(region => region.href === placeOf(region.name) && region.parts.every(part => part.href === placeOf(part.name))), opening.regions.map(region => `${region.name} ${region.href}: ${region.parts.map(part => `${part.name} ${part.href}`).join(', ')}`));

    const started = await page.evaluate(() => {
        const first = [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(element => element.checkVisibility({ visibilityProperty: true })).querySelector('.pd-frame :is(a[href], [role="button"])');
        first.focus();
        return `${first.closest('.pd-part') === null ? 'region' : 'part'} ${first.textContent.trim()} ${first.getAttribute('href') ?? 'button'}`;
    });
    const tabbed = [started];
    for (let step = 0; step < 40; step += 1) {
        await page.keyboard.press('Tab');
        const at = await page.evaluate(() => {
            const one = document.activeElement;
            if (one === null || one.closest('.pd-frame') === null) return null;
            return `${one.closest('.pd-part') === null ? 'region' : 'part'} ${one.textContent.trim()} ${one.getAttribute('href') ?? 'button'}`;
        });
        if (at === null) break;
        tabbed.push(at);
    }
    check('Tab reaches each region and then the parts of it that lead, in the order of the figure', tabbed.length > 0 && tabbed.join(' | ') === opening.all.join(' | '), tabbed);

    const keyed = async key => {
        const spot = await leading();
        await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(element => element.checkVisibility({ visibilityProperty: true })).querySelector('.pd-region-name > a').focus());
        await page.keyboard.press(key);
        await page.waitForFunction(href => window.openPlace() === href, { timeout: 8000 }, spot.region).catch(() => undefined);
        await settle(1200);
        return { href: spot.region, place: await page.evaluate(() => window.openPlace()) };
    };
    const entered = await keyed('Enter');
    const spaced = await keyed('Space');
    check('Enter and Space on the link of a region follow it, as a click does', entered.place === entered.href && spaced.place === spaced.href, { entered, spaced });

    const spot = await leading();
    const stayed = await page.evaluate(() => window.openPlace());
    const tabs = await browser.pages();
    if (spot?.beside) {
        await page.keyboard.down('Control');
        await page.mouse.click(spot.beside.x, spot.beside.y);
        await page.keyboard.up('Control');
    }
    await settle(1600);
    const opened = (await browser.pages()).filter(other => !tabs.includes(other));
    const shown = await Promise.all(opened.map(async other => {
        await other.bringToFront();
        await other.waitForFunction(() => location.hash === '#books' && [...document.querySelectorAll('.pa-page.pa-open .pa-slide')].some(slide => slide.checkVisibility({ visibilityProperty: true })), { timeout: 20000 }).catch(() => undefined);
        await settle(600);
        return other.evaluate(() => `#${[...document.querySelectorAll('.pa-page.pa-open .pa-slide')].find(slide => slide.checkVisibility({ visibilityProperty: true }))?.querySelector('.pd-heading').id}`);
    }));
    await page.bringToFront();
    const still = await page.evaluate(() => window.openPlace());
    check('a click with Ctrl beside the parts of a region that leads opens its section in a new tab, and the page stays where it was', Boolean(spot?.beside) && shown.length === 1 && shown[0] === spot.region && still === stayed, { shown, still, stayed });
    for (const other of opened) await other.close();

    const menu = await page.evaluate(() => [...[...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(element => element.checkVisibility({ visibilityProperty: true })).querySelectorAll('.pd-frame a')].map(link => link.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true }))));
    check('nothing in the figure stops the menu that the browser opens on a link', menu.length > 0 && menu.every(Boolean), menu);

    const pointed = await page.evaluate(() => {
        const link = [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(element => element.checkVisibility({ visibilityProperty: true })).querySelector('.pd-region-name > a');
        const { x, y, width, height } = link.getBoundingClientRect();
        return { x: x + width / 2, y: y + height / 2, name: link.textContent.trim() };
    });
    const light = () => page.evaluate(() => {
        const seen = element => element.checkVisibility({ visibilityProperty: true });
        const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(seen);
        const named = one => one.dataset.region ?? one.dataset.part;
        const look = one => { const style = getComputedStyle(one); return `${style.boxShadow} | ${style.outlineStyle} ${style.outlineWidth}`; };
        const lit = name => [...(CSS.highlights.get(name) ?? [])].map(range => range.startContainer instanceof Element ? range.startContainer : range.startContainer.parentElement).filter(seen);
        return {
            marked: [...figure.querySelectorAll('[data-lit]')].map(named),
            looks: Object.fromEntries([...figure.querySelectorAll('[data-region], [data-part]')].map(one => [named(one), look(one)])),
            letters: lit('pa-lit-figure').filter(one => one.closest('.pd-wireframe') !== null).length,
            words: lit('pa-lit-word').map(one => one.textContent.trim()),
        };
    });
    const point = async at => {
        await page.mouse.move(at.x, at.y);
        await settle(700);
        return light();
    };
    const inFigure = await point(pointed);
    check('the pointer on the name of a region in the figure lights that name in the words, and the figure keeps its letters and marks no region', inFigure.words.includes(pointed.name) && inFigure.letters === 0 && inFigure.marked.length === 0, { name: pointed.name, words: inFigure.words, letters: inFigure.letters, marked: inFigure.marked });

    await arrive(page, `${library}public-design/#books`);
    const dark = await point({ x: 5, y: 5 });
    const words = await page.evaluate(() => {
        const seen = element => element.checkVisibility({ visibilityProperty: true });
        const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(seen);
        const links = [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph a')].filter(seen);
        const first = attribute => {
            const names = [...figure.querySelectorAll(`[${attribute}]`)].map(one => one.getAttribute(attribute));
            const link = links.find(one => names.includes(one.textContent.trim()));
            if (link === undefined) return null;
            const { x, y, width, height } = link.getBoundingClientRect();
            return { x: x + width / 2, y: y + height / 2, name: link.textContent.trim() };
        };
        return { region: first('data-region'), part: first('data-part') };
    });
    const others = (now, name) => Object.keys(dark.looks).filter(other => other !== name).every(other => now.looks[other] === dark.looks[other]);
    const regionLit = words.region === null ? null : await point(words.region);
    check('the pointer on the name of a region in the words lights that region in the figure that a reader sees, and nothing else in it', regionLit !== null && dark.marked.length === 0 && regionLit.marked.join() === words.region.name && regionLit.looks[words.region.name] !== dark.looks[words.region.name] && others(regionLit, words.region.name), { name: words.region?.name, marked: regionLit?.marked, before: dark.looks[words.region?.name], now: regionLit?.looks[words.region?.name] });
    const partLit = words.part === null ? null : await point(words.part);
    check('and the pointer on the name of a part lights that part, and nothing else', partLit !== null && partLit.marked.join() === words.part.name && partLit.looks[words.part.name] !== dark.looks[words.part.name] && others(partLit, words.part.name), { name: words.part?.name, marked: partLit?.marked, before: dark.looks[words.part?.name], now: partLit?.looks[words.part?.name] });
    const left = await point({ x: 5, y: 5 });
    check('and when the pointer leaves the name, the figure is as it was', left.marked.length === 0 && JSON.stringify(left.looks) === JSON.stringify(dark.looks), { marked: left.marked });

    await moved(() => press('.pd-region-name > a'), 1600);
    const own = await page.evaluate(() => {
        const name = [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(element => element.checkVisibility({ visibilityProperty: true })).querySelector('.pd-region.pd-lit > .pd-region-name[role="button"]');
        if (name === null) return null;
        const range = new Range();
        range.selectNodeContents(name);
        const { x, y, width, height } = range.getBoundingClientRect();
        return { x: x + width / 2, y: y + height / 2, name: name.textContent.trim() };
    });
    const onOwn = own === null ? null : await point(own);
    check('on the frame that a region is the subject of, the pointer on the name of that region leaves its letters as they are', onOwn !== null && onOwn.letters === 0, { name: own?.name, letters: onOwn?.letters });
    await page.mouse.move(5, 5);

    await page.setViewport({ width: 1024, height: 884 });
    await arrive(page, `${library}public-design/#books`);
    await reload(page);
    await settle(2400);
    const tablet = await facts();
    check('in a window of the width of a tablet, a wireframe with no device in its markup shows the tablet', tablet.device === 'tablet', { device: tablet.device, frame: tablet.frame });

    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    const tapped = async where => {
        const spot = await leading(true);
        if (spot === null || spot[where] === null) return null;
        const href = where === 'on' ? spot.part : spot.region;
        await page.touchscreen.tap(spot[where].x, spot[where].y);
        await page.waitForFunction(href => window.openPlace() === href, { timeout: 8000 }, href).catch(() => undefined);
        await settle(1200);
        return { href, place: await page.evaluate(() => window.openPlace()) };
    };
    const onPart = await tapped('on');
    const besidePart = await tapped('beside');
    check('on a phone, a tap on a part that leads goes to its section, and a tap beside the parts goes to the section of the region', onPart !== null && besidePart !== null && onPart.place === onPart.href && besidePart.place === besidePart.href, { onPart, besidePart });

    await arrive(page, `${library}public-design/#books`);
    await reload(page);
    await settle(2400);
    const every = await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].map(figure => ({
        lit: figure.querySelectorAll('.pd-lit').length,
        device: figure.querySelector('.pd-frame').dataset.device ?? null,
        regions: [...figure.querySelectorAll('.pd-region')].map(region => region.querySelector('.pd-region-name').textContent.trim()),
    })));
    const led = every.filter(each => each.lit > 0);
    const fallen = led.filter(each => each.device !== 'phone');
    check('on a phone, a wireframe whose lit region has no place on the phone shows the first device that has one, and every other wireframe that lights a region shows the phone', fallen.length > 0 && fallen.length < led.length && fallen.every(each => each.regions.includes('Navigator')) && led.filter(each => each.device === 'phone').every(each => !each.regions.includes('Navigator')), led.map(each => `${each.device}: ${each.regions.join(' ')}`));
} finally {
    await page.setViewport({ width: 1540, height: 884 }).catch(() => undefined);
    report();
    await browser.close();
}
