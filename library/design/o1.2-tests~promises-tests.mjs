import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { approved, develop, judged, views } from '../reference/2.4.8-on-tests~photographs.mjs';
import { arrive, followLink, library, photograph, promises, read, settle, show } from '../reference/2.4.8-on-tests~reader.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const promised = readdirSync(here)
    .filter(name => /^[\do][^~]*\.tsx$/u.test(name))
    .flatMap(name => [...readFileSync(join(here, name), 'utf8').matchAll(/<Paragraph>\s*<Parenthetical \/>([^<]+)<\/Paragraph>/gu)].map(([, text]) => text.replace(/\s+/gu, ' ').trim()));
const byEye = [
    'In interactives.html, the pixel grid under each icon keeps its size when other elements are made smaller.',
    'In interactives.html, the palette keeps its twelve colors: Tiffany, Highlighter, Turquoise, Mint, Ice, Sky, Lilac, Rose, Honey, Brass, Pencil Grey and Code Red.',
    'In interactives.html, every icon keeps its shape.',
    'In design.html, the page is centered in its device on a dark background, and the panel is beside the device and never covers it.',
];

const words = process.argv.slice(2);
const width = 1536;
const height = 864;
const { browser, page } = await read('public-design/#books', { width, height });
const { check, report } = promises('the promises');

const helpers = () => {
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
    window.schematic = () => [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(one => one.checkVisibility({ visibilityProperty: true }));
};
await page.evaluateOnNewDocument(helpers);
await page.evaluate(helpers);
const tab = name => page.evaluate(name => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.textContent.includes(name)).click(), name);
const top = () => page.evaluate(() => scrollTo(0, 0));
const turn = async address => {
    await page.evaluate(address => { location.hash = address; }, address);
    await settle(2600);
};
const start = async () => {
    await followLink(page, '#books');
    await settle(2600);
};
const figure = name => page.evaluate(name => {
    const plate = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate')].find(one => one.dataset.diagram === name && one.checkVisibility({ visibilityProperty: true }));
    const art = plate?.querySelector('.pd-frame > .pd-art') ?? plate?.querySelector('.pd-art');
    const box = plate?.parentElement.getBoundingClientRect();
    return {
        opened: plate?.dataset.class ?? null,
        head: plate?.querySelector('.pd-head')?.textContent ?? null,
        art: art?.textContent ?? null,
        classes: art === undefined ? [] : [...art.querySelectorAll('.pd-n, .pd-t')].map(one => one.textContent),
        top: box === undefined ? null : Math.round(box.top + scrollY),
        length: document.documentElement.scrollHeight,
    };
}, name);
const press = async (name, within, said) => {
    await page.evaluate((name, within, said) => {
        const plate = [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate')].find(one => one.dataset.diagram === name && one.checkVisibility({ visibilityProperty: true }));
        [...plate.querySelectorAll(`${within} *`)].find(one => one.closest('.pd-rest') === null && one.childElementCount === 0 && one.textContent === said)?.click();
    }, name, within, said);
    await settle(500);
    return figure(name);
};

const checks = {
    'On a laptop, the Navigator is 240 pixels wide, the text of the Page is 656 pixels wide with a margin of 56 pixels on each side, and the Illustrator is 496 pixels wide.': async () => {
        const seen = await page.evaluate(() => {
            const navigator = whole(document.querySelector('nav.pd-container'));
            const words = whole(drawn('.pd-paragraph.pa-margin')[0]);
            const illustrator = whole(document.querySelector('.pd-illustrator-bar'));
            return [navigator.right, words.left - navigator.right, words.width, illustrator.left - words.right, illustrator.width].map(Math.round);
        });
        return [seen.join(' ') === '240 56 656 56 496', seen];
    },
    'The Page has a white background, and every illustration has a dark background.': async () => {
        const seen = await page.evaluate(() => ({
            page: groundOf(drawn('.pd-paragraph.pa-margin')[0]),
            illustrations: [...document.querySelectorAll('.pa-page.pa-open :is(.pd-wireframe, .pd-diagram .pd-plate)'), document.querySelector('.pd-illustrator .pd-drawn.pa-shown :is(.pd-previews, .pd-plates)')].map(one => Math.round(light(groundOf(one)) * 100) / 100),
        }));
        return [seen.page.join() === '255,255,255' && seen.illustrations.length > 10 && seen.illustrations.every(one => one < .25), seen];
    },
    'The title, the figure The Three Regions and the first paragraph fit on the first screen, starting at the top of the Page.': async () => {
        await top();
        const seen = await page.evaluate(() => ({ title: whole(drawn('.pd-title')[0]).top, figure: whole(drawn('.pd-wireframe')[0]).top, words: whole(drawn('.pd-paragraph.pa-margin')[0]).bottom }));
        return [seen.title < 90 && seen.figure < 170 && seen.words < 710, seen];
    },
    'In The Three Regions, clicking a region shows the caption of that region.': async () => {
        await top();
        const figure = () => page.evaluate(() => ({ says: [...schematic().querySelectorAll('.pd-caption > [aria-hidden="false"]')].map(one => one.textContent).join(' | '), places: [...schematic().querySelectorAll('.pd-region')].map(one => Math.round(whole(one).left)).join() }));
        const press = selector => page.evaluate(selector => [...schematic().querySelectorAll(selector)].at(-1).click(), selector);
        const rest = await figure();
        await press('.pd-region-name > a, .pd-region-name[role="button"]');
        await settle(3200);
        const region = await figure();
        await arrive(page, `${library}public-design/#books`);
        await settle(1200);
        return [region.says !== rest.says, { rest, region }];
    },
    'The frames Desktop, Tablet and Phone show the design of this chapter on that device, the frame Interactives shows the interactives, and a design loads when its frame opens and not before.': async () => {
        await arrive(page, `${library}public-design/#books`);
        await settle(1200);
        const designs = () => page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-preview-figure iframe')].map(one => ({ design: one.contentWindow.location.href.split('~').at(-1), open: one.checkVisibility({ visibilityProperty: true }) })));
        const before = await designs();
        const shown = {};
        for (const name of ['interactives', 'desktop', 'tablet', 'phone']) {
            await turn(`#${name}`);
            shown[name] = (await designs()).filter(one => one.open).map(one => one.design).join();
        }
        await arrive(page, `${library}public-design/#books`);
        await settle(1200);
        return [before.length === 4 && before.every(one => one.design === 'about:blank') && shown.interactives === 'books-interactives.html?device=desktop' && ['desktop', 'tablet', 'phone'].every(name => shown[name] === `books-design.html?device=${name}`), { before, shown }];
    },
    'On a desktop, a tablet and a phone, clicking a region changes neither the size of The Three Regions nor the length of the page.': async () => {
        const seen = {};
        const pressing = await browser.newPage();
        for (const [device, size] of Object.entries({ desktop: [width, height], tablet: [820, 1180], phone: [390, 844] })) {
            await pressing.setViewport({ width: size[0], height: size[1] });
            await arrive(pressing, `${library}public-design/#books`);
            const facts = () => pressing.evaluate(() => {
                const figure = [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(one => one.checkVisibility({ visibilityProperty: true }));
                return { figure: Math.round(figure.getBoundingClientRect().height * 10) / 10, page: document.documentElement.scrollHeight, says: [...figure.querySelectorAll('.pd-caption > [aria-hidden="false"]')].map(one => one.textContent).join(' | ') };
            });
            const count = () => pressing.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(one => one.checkVisibility({ visibilityProperty: true })).querySelectorAll(':is(.pd-region-name > a, .pd-region-name[role="button"])').length);
            const pressed = [await facts()];
            let at = 0;
            let moves = 0;
            for (; at < await count(); at += 1) {
                const moved = await pressing.evaluate(at => {
                    const slide = () => document.querySelector('.pa-page.pa-open .pa-presentation.pa-shown > .pd-presentation-bar .pd-mark.pa-here > a')?.textContent.trim();
                    const before = slide();
                    [...document.querySelectorAll('.pa-page.pa-open .pd-wireframe')].find(one => one.checkVisibility({ visibilityProperty: true })).querySelectorAll(':is(.pd-region-name > a, .pd-region-name[role="button"])')[at].click();
                    return new Promise(resolve => setTimeout(() => resolve(slide() !== before), 400));
                }, at);
                await settle(moved ? 2800 : 700);
                pressed.push(await facts());
                if (moved) {
                    moves += 1;
                    await arrive(pressing, `${library}public-design/#books`);
                    await settle(1200);
                }
            }
            seen[device] = { presses: at, moves, figure: [...new Set(pressed.map(one => one.figure))], page: [...new Set(pressed.map(one => one.page))], said: new Set(pressed.map(one => one.says)).size };
        }
        await pressing.close();
        await page.bringToFront();
        return [Object.values(seen).every(one => one.presses >= 2 && one.figure.length === 1 && one.page.length === 1 && (one.said >= 3 || one.moves === one.presses)), seen];
    },
    'In a frame of Design, pointing at the name of a region or a part lights that one in the figure and nothing else, pointing at a name in the figure lights that name in the words, nothing on the page moves, and the figure is as it was once the pointer leaves.': async () => {
        await arrive(page, `${library}public-design/#books`);
        await settle(1200);
        await top();
        const light = () => page.evaluate(() => {
            const visible = element => element.checkVisibility({ visibilityProperty: true });
            const named = one => one.dataset.region ?? one.dataset.part;
            const look = one => { const style = getComputedStyle(one); return `${style.boxShadow} | ${style.outlineStyle} ${style.outlineWidth}`; };
            const lit = name => [...(CSS.highlights.get(name) ?? [])].map(range => range.startContainer instanceof Element ? range.startContainer : range.startContainer.parentElement).filter(visible);
            const { top, height } = schematic().getBoundingClientRect();
            return {
                marked: [...schematic().querySelectorAll('[data-lit]')].map(named),
                looks: Object.fromEntries([...schematic().querySelectorAll('[data-region], [data-part]')].map(one => [named(one), look(one)])),
                words: lit('pa-lit-word').map(one => one.textContent.trim()),
                place: `the figure at ${Math.round(top + scrollY)}, ${Math.round(height * 10) / 10} high, the page ${document.documentElement.scrollHeight} long, scrolled ${Math.round(scrollY)}`,
            };
        });
        const point = async at => {
            await page.mouse.move(at.x, at.y);
            await settle(700);
            return light();
        };
        const names = await page.evaluate(() => {
            const visible = element => element.checkVisibility({ visibilityProperty: true });
            const centre = one => { const { x, y, width, height } = one.getBoundingClientRect(); return { x: x + width / 2, y: y + height / 2, name: one.textContent.trim() }; };
            const links = [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph a')].filter(visible);
            const first = attribute => {
                const drawn = [...schematic().querySelectorAll(`[${attribute}]`)].map(one => one.getAttribute(attribute));
                const link = links.find(one => drawn.includes(one.textContent.trim()));
                return link === undefined ? null : centre(link);
            };
            const drawn = schematic().querySelector('.pd-region-name > a');
            return { region: first('data-region'), part: first('data-part'), drawn: drawn === null ? null : centre(drawn) };
        });
        if (names.region === null || names.part === null || names.drawn === null) return [false, names];
        const dark = await point({ x: 5, y: 5 });
        const region = await point(names.region);
        const part = await point(names.part);
        const drawn = await point(names.drawn);
        const left = await point({ x: 5, y: 5 });
        const alone = (now, name) => now.marked.join() === name && now.looks[name] !== dark.looks[name] && Object.keys(dark.looks).filter(other => other !== name).every(other => now.looks[other] === dark.looks[other]);
        return [dark.marked.length === 0 && alone(region, names.region.name) && alone(part, names.part.name) && drawn.words.includes(names.drawn.name)
            && [region, part, drawn, left].every(now => now.place === dark.place) && left.marked.length === 0 && JSON.stringify(left.looks) === JSON.stringify(dark.looks),
            { region: `${names.region.name} lights ${region.marked.join(' ') || 'nothing'}`, part: `${names.part.name} lights ${part.marked.join(' ') || 'nothing'}`, drawn: `${names.drawn.name} in the figure lights ${drawn.words.join(' ') || 'nothing'} in the words`, place: dark.place, moved: [region, part, drawn, left].filter(now => now.place !== dark.place).map(now => now.place), left: left.marked }];
    },
    'Above a frame of Design, the marks of the frames Desktop, Tablet and Phone have the shape of their device, every other mark is a square, each mark takes the same room, and the mark of the open frame is filled, the whole icon.': async () => {
        const devices = ['Desktop', 'Tablet', 'Phone'];
        const drawn = () => page.evaluate(() => [...document.querySelectorAll('.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark')].filter(mark => mark.checkVisibility({ visibilityProperty: true })).map(mark => {
            const link = mark.querySelector('a');
            const shape = getComputedStyle(link, '::before');
            const room = link.getBoundingClientRect();
            return { name: link.textContent.trim(), width: Math.round(parseFloat(shape.width)), height: Math.round(parseFloat(shape.height)), room: `${Math.round(room.width)} by ${Math.round(room.height)}`, filled: seen(shape.backgroundColor)[3] > 250 };
        }));
        const filled = marks => marks.filter(mark => mark.filled).map(mark => mark.name).join();
        const rest = await drawn();
        const open = await page.evaluate(() => document.querySelector('.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark.pa-here > a')?.textContent.trim());
        const opened = {};
        for (const name of devices) {
            await turn(`#${name.toLowerCase()}`);
            opened[name] = filled(await drawn());
        }
        await start();
        await top();
        const [desktop, tablet, phone] = devices.map(name => rest.find(mark => mark.name === name));
        const squares = rest.filter(mark => !devices.includes(mark.name));
        return [desktop !== undefined && tablet !== undefined && phone !== undefined
            && desktop.width > desktop.height && tablet.height > tablet.width && phone.height > phone.width && phone.width < tablet.width
            && squares.length > 0 && squares.every(mark => mark.width === mark.height) && new Set(rest.map(mark => mark.room)).size === 1
            && open !== undefined && filled(rest) === open && devices.every(name => opened[name] === name),
            { marks: rest.map(mark => `${mark.name}: ${mark.width} by ${mark.height} in ${mark.room}`), filled: { [`at ${open}`]: filled(rest), ...opened } }];
    },
    'Clicking the cover of a book opens the first chapter of that book, and the Navigator shows the table of contents.': async () => {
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
    'The rendered view is approved as it is, and a change to the names or the structure of the code must not change it.': async () => {
        const view = 'a chapter of figures';
        const waiting = Object.keys(views).filter(name => approved()[name] === undefined);
        const [same, seen] = judged(view, (await develop([view], 1))[view]);
        await page.bringToFront();
        return [waiting.length === 0 && same, waiting.length === 0 ? seen : { waiting }];
    },
    'The icons are approved as they are: every icon has the same size and a line one pixel wide, and no arrow is filled.': async () => {
        const narrow = await browser.newPage();
        await narrow.setViewport({ width: 600, height });
        await arrive(narrow, `${library}public-design/#books`);
        await settle(1200);
        const seen = await narrow.evaluate(() => {
            const icons = [...document.querySelectorAll('button[aria-label]')].flatMap(button => [...button.querySelectorAll('svg')].map(svg => ({ says: button.getAttribute('aria-label'), svg })));
            const arrows = icons.filter(({ says }) => /^(Undo|Redo|The annotation before|The next annotation|Move the )/u.test(says));
            const widths = icons.map(({ svg }) => Number(svg.getAttribute('width')));
            const lines = icons.map(({ svg }) => Math.round(Number(svg.getAttribute('width')) / svg.viewBox.baseVal.width * devicePixelRatio * 100) / 100);
            return { icons: icons.length, sizes: [...new Set(widths)], lines: [...new Set(lines)], arrows: arrows.length, filled: arrows.filter(({ svg }) => [...svg.querySelectorAll('path')].some(path => getComputedStyle(path).fill !== 'none')).length };
        });
        await narrow.close();
        await page.bringToFront();
        return [seen.icons > 100 && seen.sizes.length === 1 && seen.lines.join() === '1' && seen.arrows > 50 && seen.filled === 0, seen];
    },
    "When a bookmark is set, its fill and its outline are Tiffany Blue.": async () => {
        const press = () => page.evaluate(() => drawn('button[aria-label="Bookmark"]')[0].click());
        await press();
        await settle(500);
        const seen = await page.evaluate(() => [...new Set([...drawn('button[aria-label="Bookmark"][aria-pressed="true"] svg')].flatMap(svg => [...svg.querySelectorAll('path')].flatMap(path => { const { fill, stroke } = getComputedStyle(path); return [fill, stroke].filter(colour => colour !== 'none'); })))]);
        await press();
        await settle(500);
        return [seen.length > 0 && seen.every(colour => colour === 'rgb(129, 216, 208)' || /^color\(srgb 0\.50\d* 0\.84\d* 0\.81\d* \/ 0\.6\)$/u.test(colour)), seen];
    },
    'The fold is the only icon in the corner of its figure, and it lines up with the bookmark. A folded figure is a band as wide as the figure, the fold does not move when the figure folds, and the band shows only text that the figure already had.': async () => {
        const seen = {};
        const folding = await browser.newPage();
        await folding.setViewport({ width, height });
        for (const place of ['public-design/#books', 'public-design/#designs', 'public-reference-manual/#on-books']) {
            await arrive(folding, `${library}${place}`);
            const figures = await folding.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-figure.pa-margin')].map(one => one.id));
            seen[place] = [figures.length, 0];
            for (const id of figures) {
                await show(folding, id);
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
    'When an interactive is on, its whole icon changes color: one part is filled with the color of the interactive, and the rest is filled with the same color, partly transparent.': async () => {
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
    'Every abstraction is light monospaced text on a dark background with a border, and clicking an abstraction in the Illustrator shows its figure without scrolling the Page.': async () => {
        await tab('abstraction');
        await settle(700);
        const seen = await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator .pd-plate, .pa-page.pa-open .pd-diagram .pd-plate')].map(plate => {
            const ground = groundOf(plate);
            return { ground: light(ground), border: light(seen(getComputedStyle(plate).borderTopColor)), words: light(seen(getComputedStyle(plate.querySelector('.pd-art')).color)), mono: getComputedStyle(plate.querySelector('.pd-art')).fontFamily.includes('Mono') };
        }));
        const clicked = await page.evaluate(() => {
            const plate = [...document.querySelectorAll('.pd-illustrator .pd-drawn.pa-shown .pd-plates > .pd-plate')].at(-1);
            plate.click();
            return plate.dataset.diagram;
        });
        await settle(2600);
        const turned = await page.evaluate(clicked => { const { top, bottom } = whole(document.querySelector(`.pa-page.pa-open .pd-diagram:has(> .pd-plate[data-diagram="${clicked}"])`)); return { top, bottom, window: innerHeight, scrolled: Math.round(scrollY) }; }, clicked);
        await start();
        await top();
        await tab('design');
        await settle(1500);
        return [seen.length > 10 && seen.every(one => one.ground < .25 && one.border > one.ground + .25 && one.words > .6 && one.mono) && turned.top < turned.window && turned.bottom > 0 && turned.scrolled === 0, { diagrams: seen.length, first: seen[0], turned }];
    },
    'In the Navigator, the Sections pane is directly below the Contents pane when the current chapter has sections, and the Annotations pane is directly below both when the book has an annotation. The border of the Navigator and the border under the running head are the same grey.': async () => {
        await page.evaluate(() => document.querySelector('.pa-page.pa-open .pd-figure .pd-bookmark-interactive').click());
        await settle(700);
        const seen = await page.evaluate(() => {
            const navigator = document.querySelector('nav.pd-container');
            const last = [...navigator.querySelectorAll('.pd-section')].filter(one => one.getClientRects().length > 0).at(-1);
            const sections = navigator.querySelector('.pd-section-catalogue > .pd-catalogue-head');
            const row = navigator.querySelector('.pd-places');
            const annotations = document.querySelector('.pd-annotation-catalogue > .pd-catalogue-head');
            const beneath = (lower, upper) => lower === null || upper === undefined || upper === null ? null : Math.round(whole(lower).top - whole(upper).bottom);
            return { sections: beneath(sections, last), annotations: beneath(annotations, row), rows: document.querySelectorAll('.pd-annotation-catalogue .pd-annotation-row, .pd-annotation-catalogue .pd-catalogue-group').length, around: getComputedStyle(navigator).borderRightColor, under: getComputedStyle(document.querySelector('.pd-running-head')).borderBottomColor };
        });
        const right = gap => gap !== null && gap >= 0 && gap < 40;
        return [right(seen.sections) && right(seen.annotations) && seen.rows > 0 && seen.around === seen.under, seen];
    },
    'The Illustrator shows the devices in one column, in the order desktop, tablet, phone and then any other design, each centered below the previous one.': async () => {
        const seen = await page.evaluate(() => ({ illustrator: whole(document.querySelector('.pd-illustrator-bar')), devices: [...document.querySelectorAll('.pd-illustrator .pd-drawn.pa-shown .pd-viewer .pd-preview')].map(one => ({ name: [...one.querySelector('.pd-caption').childNodes].filter(node => !(node instanceof Element && node.matches('.pd-interactive, .pd-interactives'))).map(node => node.textContent).join('').trim(), ...whole(one.querySelector('.pd-frame')) })) }));
        const down = seen.devices.every((one, at) => at === 0 || (one.top > seen.devices[at - 1].bottom && Math.abs(one.middle - seen.devices[0].middle) < 1));
        const inside = seen.devices.every(one => one.left >= seen.illustrator.left && one.right <= seen.illustrator.right);
        return [down && inside && Math.abs(seen.devices[0].middle - seen.illustrator.middle) < 2 && seen.devices.slice(0, 3).map(one => one.name).join() === 'desktop,tablet,phone' && seen.devices.slice(3).every(one => one.name !== ''), seen.devices.map(({ name, top, middle }) => [name, Math.round(top), Math.round(middle)])];
    },
    'In design.html, clicking a link leaves the design in its device with its features working, and a link to a place outside the chapter opens in a new tab.': async () => {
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
    'Clicking a section of Books, or the name of the other Presentation, changes neither the tab of the Illustrator, nor its scroll, nor a mark in it.': async () => {
        await tab('abstraction');
        await settle(700);
        const illustrator = () => page.evaluate(() => {
            const pane = document.querySelector('.pd-illustrator .pd-drawn.pa-shown .pd-plates');
            return { address: location.hash, slide: document.querySelector('.pa-page.pa-open .pa-presentation.pa-shown > .pd-presentation-bar .pd-mark.pa-here > a')?.textContent.trim(), tab: [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.getAttribute('aria-pressed') === 'true')?.textContent.replace(/[^\w.]/gu, '') ?? null, scrolled: Math.round(pane.scrollTop), plates: pane.querySelectorAll(':scope > .pd-plate').length, drawn: pane.innerHTML };
        });
        const click = async selector => {
            await page.evaluate(selector => [...document.querySelectorAll(selector)].find(one => one.checkVisibility({ visibilityProperty: true })).click(), selector);
            await settle(2600);
            return illustrator();
        };
        await page.evaluate(() => { document.querySelector('.pd-illustrator .pd-drawn.pa-shown .pd-plates').scrollTop = 240; });
        await settle(300);
        const rest = await illustrator();
        const section = await click('nav .pd-section-catalogue .pd-catalogue-entry:not(.pa-here) a');
        const side = await click('.pd-presentations > :not(.pa-here) a');
        await page.evaluate(() => { document.querySelector('.pd-illustrator .pd-drawn.pa-shown .pd-plates').scrollTop = 0; });
        await start();
        await top();
        await tab('design');
        await settle(1500);
        const same = one => one.tab === rest.tab && one.scrolled === rest.scrolled && one.drawn === rest.drawn;
        return [rest.scrolled > 0 && section.slide !== rest.slide && side.slide !== section.slide && [rest, section, side].every(one => one.address === '#books') && same(section) && same(side), { tab: [rest.tab, section.tab, side.tab], scrolled: [rest.scrolled, section.scrolled, side.scrolled], plates: rest.plates, slides: [rest.slide, section.slide, side.slide], addresses: [rest.address, section.address, side.address], same: [section.drawn === rest.drawn, side.drawn === rest.drawn] }];
    },
    "Each device shows the page on a white background, without the panel of the design page.": async () => {
        const seen = {};
        for (const [device, wide] of Object.entries({ desktop: 1536, tablet: 820, phone: 390 })) {
            const frame = await (await page.$(`.pd-illustrator .pd-drawn.pa-shown iframe[src*="design.html?device=${device}"]`))?.contentFrame();
            await frame?.waitForSelector('.pa-page.pa-open .pd-title', { timeout: 20000 });
            seen[device] = await frame?.evaluate(wide => ({ wide: innerWidth === wide, panel: document.querySelectorAll('.pd-adjust, .pd-stage-bar').length, title: document.querySelector('.pa-page.pa-open .pd-title').getClientRects().length > 0, grounds: [...new Set([[innerWidth / 2, 6], [innerWidth / 2, innerHeight - 4]].map(([x, y]) => document.elementFromPoint(x, y)).map(one => { for (let each = one; each !== null; each = each.parentElement) { const { backgroundColor } = getComputedStyle(each); if (backgroundColor !== 'rgba(0, 0, 0, 0)') return backgroundColor; } return 'rgb(255, 255, 255)'; }))] }), wide);
        }
        return [Object.values(seen).every(one => one !== undefined && one.wide && one.panel === 0 && one.title && one.grounds[0] === 'rgb(255, 255, 255)'), seen];
    },
    'The squares beside a Writing appear within 200 milliseconds of the pointer entering the Writing or its margin, and they stay for at least 400 milliseconds after the pointer leaves.': async () => {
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
    'In a Figure in the Page, clicking a class shows the diagram of that class in place of the Abstraction, and changes neither the place of the Figure nor the length of the page.': async () => {
        await turn('#books--book');
        const rest = await figure('Book');
        const opened = await press('Book', '.pd-art', 'Chapter');
        const back = await press('Book', '.pd-head', 'Book');
        await start();
        await top();
        return [rest.opened === null && opened.opened === 'Chapter' && opened.art.includes('│ Chapter │') && opened.top === rest.top && opened.length === rest.length && back.art === rest.art, { head: opened.head, top: [rest.top, opened.top], length: [rest.length, opened.length] }];
    },
    'The head of a Figure has the name of each class that a person has clicked, and clicking an earlier name shows that class again, clicking the name of the Figure shows the Abstraction again, and Escape shows the class before.': async () => {
        await turn('#books--book');
        const rest = await figure('Book');
        const first = await press('Book', '.pd-art', 'Chapter');
        const [, base] = first.classes;
        const second = await press('Book', '.pd-art', base);
        const earlier = await press('Book', '.pd-head', 'Chapter');
        const again = await press('Book', '.pd-art', base);
        await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-diagram > .pd-plate[data-class] .pd-frame > .pd-art .pd-n')].find(one => one.checkVisibility({ visibilityProperty: true }))?.focus());
        await page.keyboard.press('Escape');
        await settle(500);
        const before = await figure('Book');
        const home = await press('Book', '.pd-head', 'Book');
        await start();
        await top();
        return [base !== undefined && second.head === `[ Book › Chapter › ${base} ]` && earlier.head === '[ Book › Chapter ]' && again.opened === base && before.opened === 'Chapter' && home.opened === null && home.art === rest.art, { heads: [first.head, second.head, earlier.head, before.head, home.head] }];
    },
    'A person who leaves a slide and returns to it finds its Figure showing the Abstraction.': async () => {
        await turn('#books--book');
        const opened = await press('Book', '.pd-art', 'Chapter');
        await turn('#books--writing');
        await turn('#books--book');
        const returned = await figure('Book');
        await start();
        await top();
        return [opened.opened === 'Chapter' && returned.opened === null && returned.head === '[ Book ]', { opened: opened.head, returned: returned.head }];
    },
    'Clicking a class in a Figure in the Page changes nothing in the Illustrator, where a class is a link.': async () => {
        await tab('abstraction');
        await settle(700);
        await turn('#books--book');
        const illustrated = () => page.evaluate(() => {
            const pane = document.querySelector('.pd-illustrator .pd-drawn.pa-shown .pd-plates');
            const classes = [...pane.querySelectorAll(':scope > .pd-plate[data-diagram="Book"] .pd-art .pd-n')];
            return { tab: [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.getAttribute('aria-pressed') === 'true')?.textContent.replace(/[^\w.]/gu, '') ?? null, scrolled: Math.round(pane.scrollTop), words: pane.textContent.length, pressed: pane.querySelectorAll('.pd-art [role="button"]').length, classes: classes.length, links: classes.filter(one => one.matches('a[href]')).length, manual: classes.filter(one => one.matches('a[href*="reference-manual"]')).length };
        });
        const rest = await illustrated();
        const opened = await press('Book', '.pd-art', 'Chapter');
        const after = await illustrated();
        await press('Book', '.pd-head', 'Book');
        await start();
        await top();
        await tab('design');
        await settle(1500);
        return [opened.opened === 'Chapter' && JSON.stringify(after) === JSON.stringify(rest) && rest.pressed === 0 && rest.classes > 0 && rest.links === rest.classes, { rest, after }];
    },
};

try {
    await tab('design');
    await settle(2500);
    for (const promise of promised.filter(one => !byEye.includes(one) && (words.length === 0 || words.some(word => one.includes(word))))) {
        if (checks[promise] === undefined) {
            check(`${promise} Nobody checks this.`, false, null);
            continue;
        }
        check(promise, ...await checks[promise]().catch(error => [false, error.message]));
    }
    for (const one of [...Object.keys(checks), ...byEye].filter(one => !promised.includes(one))) check(`${one} Nobody promises this.`, false, null);
    for (const one of byEye.filter(one => promised.includes(one))) console.log(`KEPT BY EYE  ${one}`);
    await top();
    await photograph(page, 'promises');
} finally {
    report();
    await browser.close();
}
