import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { approved, develop, judged, views } from '../reference/2.4.8-on-tests~photographs.mjs';
import { arrive, library, photograph, promises, read, settle } from '../reference/2.4.8-on-tests~reader.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const promised = readdirSync(here)
    .filter(name => /^[\do][^~]*\.tsx$/u.test(name))
    .flatMap(name => [...readFileSync(join(here, name), 'utf8').matchAll(/<Paragraph>\s*<Parenthetical \/>([^<]+)<\/Paragraph>/gu)].map(([, text]) => text.replace(/\s+/gu, ' ').trim()));
const byEye = [
    'In interactives.html, the pixel grid under each icon keeps its size, whatever else is made smaller.',
    'In interactives.html, the palette keeps its twelve colors as they are, Tiffany, Highlighter, Turquoise, Mint, Ice, Sky, Lilac, Rose, Honey, Brass, Pencil Grey and Code Red.',
    'In interactives.html, every icon keeps its shape.',
    'In design.html, the page is centered in its device on a dark ground, with its panel beside it and never over it.',
];

const width = 1536;
const height = 864;
const { browser, page } = await read('public-design/#books', { width, height });
const { check, report } = promises('the promises');

await page.evaluate(() => {
    const dot = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const seen = colour => {
        dot.clearRect(0, 0, 1, 1);
        dot.fillStyle = colour;
        dot.fillRect(0, 0, 1, 1);
        return [...dot.getImageData(0, 0, 1, 1).data];
    };
    window.groundOf = element => {
        for (let one = element; one !== null; one = one.parentElement) {
            const [red, green, blue, depth] = seen(getComputedStyle(one).backgroundColor);
            if (depth > 250) return [red, green, blue];
        }
        return [255, 255, 255];
    };
    window.seen = seen;
    window.light = ([red, green, blue]) => (red * .2126 + green * .7152 + blue * .0722) / 255;
    window.whole = one => { const { left, top, right, bottom, width } = one.getBoundingClientRect(); return { left, top, right, bottom, width, middle: (left + right) / 2 }; };
    window.drawn = selector => [...document.querySelectorAll(`.pa-page.pa-open ${selector}`)].filter(one => one.getClientRects().length > 0);
});
const tab = name => page.evaluate(name => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.textContent.includes(name)).click(), name);
const top = () => page.evaluate(() => scrollTo(0, 0));

const checks = {
    'On a laptop the Navigator is 240 wide, the words are 656 with 56 of white on either side, and the Illustrator is 496.': async () => {
        const seen = await page.evaluate(() => {
            const navigator = whole(document.querySelector('nav.pd-container'));
            const words = whole(drawn('.pd-paragraph.pa-margin')[0]);
            const illustrator = whole(document.querySelector('.pd-illustrator-bar'));
            return [navigator.right, words.left - navigator.right, words.width, illustrator.left - words.right, illustrator.width].map(Math.round);
        });
        return [seen.join(' ') === '240 56 656 56 496', seen];
    },
    'The page is white, and every illustration is dark.': async () => {
        const seen = await page.evaluate(() => ({
            page: groundOf(drawn('.pd-paragraph.pa-margin')[0]),
            illustrations: [...drawn('.pd-wireframe, .pd-drawing .pd-plate'), document.querySelector('.pd-previews, .pd-plates')].map(one => Math.round(light(groundOf(one)) * 100) / 100),
        }));
        return [seen.page.join() === '255,255,255' && seen.illustrations.length > 10 && seen.illustrations.every(one => one < .25), seen];
    },
    'The title, The Three Regions and the first paragraph fill the first screen, and nothing pushes them down.': async () => {
        await top();
        const seen = await page.evaluate(() => ({ title: whole(drawn('.pd-title')[0]).top, figure: whole(drawn('.pd-wireframe')[0]).top, words: whole(drawn('.pd-paragraph.pa-margin')[0]).bottom, next: whole(drawn('.pd-drawing')[0]).top }));
        return [seen.title < 90 && seen.figure < 170 && seen.words < 710 && seen.next < innerHeightOf(height), seen];
    },
    'The Three Regions answers a press on a region and a press on a device.': async () => {
        await top();
        const figure = () => page.evaluate(() => ({ says: drawn('.pd-wireframe .pd-caption > [aria-hidden="false"]').map(one => one.textContent).join(' | '), places: drawn('.pd-wireframe .pd-region').map(one => Math.round(whole(one).left)).join() }));
        const press = selector => page.evaluate(selector => drawn(selector).at(-1).click(), selector);
        const rest = await figure();
        await press('.pd-wireframe .pd-region');
        await settle(300);
        const region = await figure();
        await press('.pd-wireframe .pd-device');
        await settle(900);
        const device = await figure();
        await page.evaluate(() => drawn('.pd-wireframe .pd-device')[0].click());
        await settle(900);
        return [region.says !== rest.says && device.places !== rest.places, { rest, region, device }];
    },
    'The size of The Three Regions and the length of the page are the same whichever region or device is pressed, on a desktop, a tablet and a phone.': async () => {
        const seen = {};
        const pressing = await browser.newPage();
        for (const [device, size] of Object.entries({ desktop: [width, height], tablet: [820, 1180], phone: [390, 844] })) {
            await pressing.setViewport({ width: size[0], height: size[1] });
            await arrive(pressing, `${library}public-design/#books`);
            const facts = () => pressing.evaluate(() => {
                const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(one => one.getClientRects().length > 0);
                return { figure: Math.round(figure.getBoundingClientRect().height * 10) / 10, page: document.documentElement.scrollHeight, says: [...figure.querySelectorAll('.pd-caption > [aria-hidden="false"]')].map(one => one.textContent).join(' | ') };
            });
            const count = await pressing.evaluate(() => document.querySelectorAll('.pa-page.pa-open .pd-wireframe :is(.pd-device, .pd-region)').length);
            const pressed = [await facts()];
            for (let at = 0; at < count; at += 1) {
                await pressing.evaluate(at => document.querySelectorAll('.pa-page.pa-open .pd-wireframe :is(.pd-device, .pd-region)')[at].click(), at);
                await settle(700);
                pressed.push(await facts());
            }
            seen[device] = { presses: count, figure: [...new Set(pressed.map(one => one.figure))], page: [...new Set(pressed.map(one => one.page))], said: new Set(pressed.map(one => one.says)).size };
        }
        await pressing.close();
        await page.bringToFront();
        return [Object.values(seen).every(one => one.presses >= 5 && one.figure.length === 1 && one.page.length === 1 && one.said >= 4), seen];
    },
    'Every book opens at its first chapter, with the Navigator beside it as the table of contents.': async () => {
        const reading = await browser.newPage();
        await reading.setViewport({ width, height });
        const opened = async address => {
            await arrive(reading, address);
            await reading.evaluate(() => document.querySelector('.pd-front > .pd-board').click());
            await reading.waitForSelector('.pd-book.pa-editing', { timeout: 20000 }).catch(() => undefined);
            await settle(700);
            return reading.evaluate(() => {
                const navigator = document.querySelector('nav.pd-container');
                const links = navigator === null ? [] : [...navigator.querySelectorAll('.pd-section a[href]')].filter(one => one.getClientRects().length > 0 && !one.contains(document.getElementById(one.hash.slice(1))));
                const chapters = links.filter(one => one.pathname === location.pathname && !['', '#synopsis', '#table-of-contents'].includes(one.hash));
                return { at: location.hash, first: chapters[0]?.hash, navigator: Math.round(navigator?.getBoundingClientRect().width ?? 0), books: [...new Set(links.filter(one => one.hash === '').map(one => one.href))] };
            });
        };
        const shelf = await opened(`${library}public-library/`);
        const seen = { library: shelf };
        for (const address of shelf.books) seen[address.slice(library.length, -1)] = await opened(address);
        await reading.close();
        const all = Object.values(seen);
        return [all.length >= 7 && all.every(one => one.at !== '' && one.at === one.first && one.navigator > 200), Object.fromEntries(Object.entries(seen).map(([name, { at, first, navigator }]) => [name, [at, first, navigator]]))];
    },
    'The whole view is approved as it is, and no change to the names or the structure of the code may change what a reader sees.': async () => {
        const view = 'a chapter of figures';
        const waiting = Object.keys(views).filter(name => approved()[name] === undefined);
        const [same, seen] = judged(view, (await develop([view], 1))[view]);
        await page.bringToFront();
        return [waiting.length === 0 && same, waiting.length === 0 ? seen : { waiting }];
    },
    'The icons are approved as they are, all of one size in a line of one pixel, with every arrow hollow.': async () => {
        const seen = await page.evaluate(() => {
            const icons = [...document.querySelectorAll('button[aria-label]')].flatMap(button => [...button.querySelectorAll('svg')].map(svg => ({ says: button.getAttribute('aria-label'), svg })));
            const arrows = icons.filter(({ says }) => /^(Undo|Redo|The annotation before|The next annotation|Move the )/u.test(says));
            const widths = icons.map(({ svg }) => Number(svg.getAttribute('width')));
            const lines = icons.map(({ svg }) => Math.round(Number(svg.getAttribute('width')) / svg.viewBox.baseVal.width * devicePixelRatio * 100) / 100);
            return { icons: icons.length, sizes: [...new Set(widths)], lines: [...new Set(lines)], arrows: arrows.length, filled: arrows.filter(({ svg }) => [...svg.querySelectorAll('path')].some(path => getComputedStyle(path).fill !== 'none')).length };
        });
        return [seen.icons > 100 && seen.sizes.length === 1 && seen.lines.join() === '1' && seen.arrows > 50 && seen.filled === 0, seen];
    },
    "A bookmark that is set is Doug's Tiffany Blue to its edge.": async () => {
        const press = () => page.evaluate(() => drawn('button[aria-label="Bookmark"]')[0].click());
        await press();
        await settle(500);
        const seen = await page.evaluate(() => [...new Set([...drawn('button[aria-label="Bookmark"][aria-pressed="true"] svg')].flatMap(svg => [...svg.querySelectorAll('path')].flatMap(path => { const { fill, stroke } = getComputedStyle(path); return [fill, stroke].filter(colour => colour !== 'none'); })))]);
        await press();
        await settle(500);
        return [seen.length > 0 && seen.every(colour => colour === 'rgb(129, 216, 208)' || /^color\(srgb 0\.50\d* 0\.84\d* 0\.81\d* \/ 0\.6\)$/u.test(colour)), seen];
    },
    'The fold stands alone in the corner of its figure, level with the bookmark, and a folded figure is a band where the figure was, with the fold still under the pointer and no word on it that the figure did not have.': async () => {
        const seen = {};
        const folding = await browser.newPage();
        await folding.setViewport({ width, height });
        for (const place of ['public-design/#books', 'public-design/#designs', 'public-reference-manual/#on-books']) {
            await arrive(folding, `${library}${place}`);
            const figures = await folding.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-figure.pa-margin')].map(one => one.id));
            seen[place] = [figures.length, 0];
            for (const id of figures) {
                const facts = () => folding.evaluate(id => {
                    const figure = document.getElementById(id);
                    const [box, fold, mark] = [figure, figure.querySelector('.pd-fold-interactive'), figure.querySelector('.pd-bookmark-interactive')].map(one => { const { left, top, right, bottom, height } = one.getBoundingClientRect(); return { left, top, right, bottom, height }; });
                    const walker = document.createTreeWalker(figure, NodeFilter.SHOW_TEXT);
                    const words = [];
                    while (walker.nextNode()) if (walker.currentNode.parentElement.closest('.pd-interactives') === null && walker.currentNode.parentElement.checkVisibility()) words.push(...walker.currentNode.data.trim().split(/\s+/u).filter(Boolean));
                    return { box, fold, mark, words };
                }, id);
                const press = async () => {
                    await folding.evaluate(id => document.getElementById(id).querySelector('.pd-fold-interactive').click(), id);
                    await settle(150);
                };
                const open = await facts();
                await press();
                const shut = await facts();
                await press();
                const corner = open.fold.right <= open.box.right + 1 && open.fold.right > open.box.right - 4 && open.fold.top - open.box.top < 4 && Math.abs(open.fold.top - open.mark.top) < 1 && open.mark.left > open.box.right;
                const still = Math.abs(shut.fold.top - shut.box.top - open.fold.top + open.box.top) < 1 && Math.abs(shut.fold.left - open.fold.left) < 1;
                const band = shut.box.height < 40 && Math.abs(shut.box.left - open.box.left) < 1 && Math.abs(shut.box.right - open.box.right) < 1;
                if (corner && still && band && shut.words.length > 0 && shut.words.every(one => open.words.includes(one))) seen[place][1] += 1;
                else seen[id] = { corner, still, band, words: shut.words };
            }
        }
        await folding.close();
        await page.bringToFront();
        return [Object.keys(seen).length === 3 && Object.values(seen).every(([of, kept]) => of > 0 && kept === of), seen];
    },
    'An interactive that is on changes whole, part of it to its color and the rest to the same color, seen through.': async () => {
        const pressed = await page.evaluate(() => ['notes'].filter(name => { const one = document.querySelector(`.pa-page.pa-open .pd-title .pd-${name}-interactive`); if (one.getAttribute('aria-pressed') === 'true') return false; one.click(); return true; }));
        await settle(600);
        const seen = await page.evaluate(() => Object.fromEntries(['reading', 'notes'].map(name => {
            const shape = [...document.querySelectorAll(`.pa-page.pa-open .pd-${name}-interactive .pd-shape`)].find(one => one.getClientRects().length > 0);
            const depth = fill => fill === 'none' ? 0 : Number(/[/,] ?([\d.]+)\)$/u.exec(fill.startsWith('rgb(') ? 'rgba(0, 0, 0, 1)' : fill)?.[1] ?? 1);
            return [name, { on: shape.classList.contains('pa-on'), area: depth(getComputedStyle(shape.querySelector('.pd-shape-area')).fill), rest: depth(getComputedStyle(shape.querySelector('.pd-shape-rest')).fill) }];
        })));
        await page.evaluate(pressed => { for (const name of pressed) document.querySelector(`.pa-page.pa-open .pd-title .pd-${name}-interactive`).click(); }, pressed);
        await settle(400);
        return [Object.values(seen).every(one => one.on && one.area === 1 && one.rest > .4 && one.rest < .8), seen];
    },
    'Every abstraction is light characters on a dark ground in a border of its own, and a press on it in the Illustrator turns the page to its figure.': async () => {
        await tab('abstraction');
        await settle(700);
        const seen = await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator .pd-plate')].map(plate => {
            const ground = groundOf(plate);
            return { ground: light(ground), border: light(seen(getComputedStyle(plate).borderTopColor)), words: light(seen(getComputedStyle(plate.querySelector('.pd-art')).color)), mono: getComputedStyle(plate.querySelector('.pd-art')).fontFamily.includes('Mono') };
        }));
        await page.evaluate(() => document.querySelectorAll('.pd-illustrator .pd-plate')[5].click());
        await settle(1600);
        const turned = await page.evaluate(() => { const { top, bottom } = whole(drawn('.pd-drawing')[5]); return { top, bottom, window: innerHeight }; });
        await top();
        await tab('design');
        await settle(1500);
        return [seen.length > 10 && seen.every(one => one.ground < .25 && one.border > one.ground + .25 && one.words > .6 && one.mono) && turned.top < turned.window && turned.bottom > 0, { drawings: seen.length, first: seen[0], turned }];
    },
    'Annotations stands right beneath the Contents once something is left on the page, and the line around the Navigator and the line under the running head are one grey.': async () => {
        await page.evaluate(() => document.querySelector('.pa-page.pa-open .pd-figure .pd-bookmark-interactive').click());
        await settle(700);
        const seen = await page.evaluate(() => {
            const navigator = document.querySelector('nav.pd-container');
            const last = [...navigator.querySelectorAll('.pd-section')].filter(one => one.getClientRects().length > 0).at(-1);
            const annotations = document.querySelector('.pd-annotation-catalogue > .pd-catalogue-head');
            return { beneath: annotations === null ? null : Math.round(whole(annotations).top - whole(last).bottom), rows: document.querySelectorAll('.pd-annotation-catalogue .pd-annotation-row, .pd-annotation-catalogue .pd-catalogue-group').length, around: getComputedStyle(navigator).borderRightColor, under: getComputedStyle(document.querySelector('.pd-running-head')).borderBottomColor };
        });
        return [seen.beneath !== null && seen.beneath >= 0 && seen.beneath < 40 && seen.rows > 0 && seen.around === seen.under, seen];
    },
    'The devices run down one column, the desktop, the tablet, the phone and then any other design, each centered under the one before.': async () => {
        const seen = await page.evaluate(() => ({ illustrator: whole(document.querySelector('.pd-illustrator-bar')), devices: [...document.querySelectorAll('.pd-viewer .pd-preview')].map(one => ({ name: [...one.querySelector('.pd-caption').childNodes].filter(node => !(node instanceof Element && node.matches('.pd-interactive, .pd-interactives'))).map(node => node.textContent).join('').trim(), ...whole(one.querySelector('.pd-frame')) })) }));
        const down = seen.devices.every((one, at) => at === 0 || (one.top > seen.devices[at - 1].bottom && Math.abs(one.middle - seen.devices[0].middle) < 1));
        const inside = seen.devices.every(one => one.left >= seen.illustrator.left && one.right <= seen.illustrator.right);
        return [down && inside && Math.abs(seen.devices[0].middle - seen.illustrator.middle) < 2 && seen.devices.map(one => one.name).join() === 'desktop,tablet,phone,interactives', seen.devices.map(({ name, top, middle }) => [name, Math.round(top), Math.round(middle)])];
    },
    'In design.html, a press on a link leaves the design in its device with its features still answering, and a place outside the chapter opens in a tab of its own.': async () => {
        const address = page.frames().find(one => one.url().includes('design.html?device=desktop')).url();
        const before = await browser.pages();
        const design = await browser.newPage();
        await design.setViewport({ width, height });
        await design.goto(address, { waitUntil: 'load' });
        await settle(2500);
        const device = () => design.evaluate(() => {
            const frame = document.querySelector('iframe');
            const view = frame.contentWindow;
            const { x, y, width } = frame.getBoundingClientRect();
            return { x, y, scale: width / frame.offsetWidth, at: `${view.location.pathname.split('/').pop()}${view.location.search}`, design: typeof view.designPage, chapter: view.document.getElementById(view.design?.chapter)?.closest('.pd-chapter').innerHTML.length ?? 0 };
        });
        const cover = await design.frames().find(one => one.parentFrame() === design.mainFrame()).evaluate(() => {
            const link = [...document.querySelectorAll('a[href]')].find(one => one.textContent.trim() === 'Cover' && one.getClientRects().length > 0);
            const { x, y, width, height } = link.getBoundingClientRect();
            return { x: x + width / 2, y: y + height / 2 };
        });
        const stood = await device();
        await design.mouse.click(stood.x + cover.x * stood.scale, stood.y + cover.y * stood.scale);
        await settle(2500);
        const opened = (await browser.pages()).filter(one => one !== design && !before.includes(one));
        const tabs = opened.map(one => one.url().slice(library.length));
        const pressed = await device();
        await design.evaluate(() => [...document.querySelectorAll('.pd-choice')].find(one => one.textContent.startsWith('Below it, all at once')).click());
        await settle(900);
        const answered = await device();
        await design.evaluate(() => document.querySelector('.pd-back-to-today').click());
        await settle(300);
        for (const one of [...opened, design]) await one.close();
        await page.bringToFront();
        const seen = { before: [stood.at, stood.design], after: [pressed.at, pressed.design], tabs, chapter: [pressed.chapter, answered.chapter] };
        return [stood.design === 'object' && pressed.design === 'object' && pressed.at === stood.at && tabs.join() === 'public-design/' && answered.chapter !== pressed.chapter, seen];
    },
    "Every device shows the page itself, on white, with none of the design's own panel.": async () => {
        const seen = {};
        for (const [device, wide] of Object.entries({ desktop: 1536, tablet: 820, phone: 390 })) {
            const frame = page.frames().find(one => one.url().includes(`design.html?device=${device}`));
            await frame?.waitForSelector('.pa-page.pa-open .pd-title', { timeout: 20000 });
            seen[device] = await frame?.evaluate(wide => ({ wide: innerWidth === wide, panel: document.querySelectorAll('.pd-adjust, .pd-stage-bar').length, title: document.querySelector('.pa-page.pa-open .pd-title').getClientRects().length > 0, grounds: [...new Set([[innerWidth / 2, 6], [innerWidth / 2, innerHeight - 4]].map(([x, y]) => document.elementFromPoint(x, y)).map(one => { for (let each = one; each !== null; each = each.parentElement) { const { backgroundColor } = getComputedStyle(each); if (backgroundColor !== 'rgba(0, 0, 0, 0)') return backgroundColor; } return 'rgb(255, 255, 255)'; }))] }), wide);
        }
        return [Object.values(seen).every(one => one !== undefined && one.wide && one.panel === 0 && one.title && one.grounds[0] === 'rgb(255, 255, 255)'), seen];
    },
    'The squares beside a writing come within a fifth of a second, even from its margin, and take their time leaving.': async () => {
        await top();
        const at = await page.evaluate(() => {
            const one = drawn('.pd-paragraph.pa-margin')[0];
            one.scrollIntoView({ block: 'center' });
            const { id } = one;
            const shown = () => Math.max(0, ...[...document.getElementById(id).querySelectorAll(':scope > .pd-interactives > :not(.pd-canonical-interactive)')].map(cell => Number(getComputedStyle(cell).opacity)));
            window.timed = { came: null, gone: null };
            let over = null;
            let left = null;
            addEventListener('pointermove', event => {
                const { top, bottom, right } = one.getBoundingClientRect();
                const inside = event.clientY > top && event.clientY < bottom && event.clientX < right + 30;
                if (inside && over === null) over = performance.now();
                if (!inside && over !== null && left === null) left = performance.now();
            }, true);
            const look = () => {
                const now = performance.now();
                if (over !== null && window.timed.came === null && shown() > .95) window.timed.came = Math.round(now - over);
                if (left !== null && window.timed.gone === null && shown() < .05) window.timed.gone = Math.round(now - left);
                requestAnimationFrame(look);
            };
            look();
            const { right, top } = one.getBoundingClientRect();
            return { x: right + 16, y: top + 30 };
        });
        await page.mouse.move(1524, 4);
        await settle(400);
        await page.mouse.move(at.x, at.y);
        await settle(700);
        await page.mouse.move(1524, 4);
        await settle(1500);
        const seen = await page.evaluate(() => window.timed);
        return [seen.came !== null && seen.came <= 200 && seen.gone !== null && seen.gone >= 400, seen];
    },
};
const innerHeightOf = tall => tall;

try {
    await tab('design');
    await settle(2500);
    for (const promise of promised.filter(one => !byEye.includes(one))) {
        if (checks[promise] === undefined) {
            check(`${promise} Nobody checks this.`, false, null);
            continue;
        }
        check(promise, ...await checks[promise]());
    }
    for (const one of [...Object.keys(checks), ...byEye].filter(one => !promised.includes(one))) check(`${one} Nobody promises this.`, false, null);
    for (const one of byEye.filter(one => promised.includes(one))) console.log(`KEPT BY EYE  ${one}`);
    await top();
    await photograph(page, 'promises');
} finally {
    report();
    await browser.close();
}
