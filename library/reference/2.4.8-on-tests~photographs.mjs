import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const puppeteer = createRequire(import.meta.url)('puppeteer');
const library = process.env.BINDING_ADDRESS ?? 'http://localhost:5173/inexplicable-phenomena/';
const here = dirname(fileURLToPath(import.meta.url));
const record = join(here, '2.4.8-on-tests~approved.json');
const sheet = join(here, '2.4.8-on-tests~approved.png');
const photographs = join(tmpdir(), 'the-library-tests', 'view');
mkdirSync(photographs, { recursive: true });

const small = 4;
const noise = 4;
const tile = 48;
const laptop = { width: 1536, height: 864 };
const tablet = { width: 820, height: 1180 };
const phone = { width: 390, height: 844, isMobile: true, hasTouch: true };
const books = 'public-design/#books';
const regions = { the: 'the caption of the first figure of the open chapter', at: '.pa-page.pa-open .pd-wireframe .pd-caption > [aria-hidden="false"]', words: null };
const first = { the: 'the first paragraph of the open chapter', at: '.pa-page.pa-open .pd-paragraph:not(.pa-parenthetical)', words: 6 };

export const views = {
    'the library, its cover': [laptop, 'public-library/', async () => undefined],
    'the library, its first chapter': [laptop, 'public-library/', async see => see.turn('Library')],
    'a book, its cover': [laptop, 'public-identity/', async () => undefined],
    'a book, its contents': [laptop, 'public-reference-manual/#table-of-contents', async () => undefined],
    'a part of the manual': [laptop, 'public-reference-manual/#on-chapters', async () => undefined],
    'a chapter of the manual': [laptop, 'public-reference-manual/#on-interactives', async () => undefined],
    'a chapter of the project': [laptop, 'public-project/', async see => see.turn('Project')],
    'a chapter of words and pictures': [laptop, 'public-identity/#my-sense-of-aesthetics', async () => undefined],
    'a chapter of figures': [laptop, books, async () => undefined],
    'the title, pointed at': [laptop, books, async see => see.over('Books', 'title')],
    'a figure, pointed at': [laptop, books, async see => see.over(regions)],
    'a figure, folded and bookmarked': [laptop, books, async see => {
        await see.over(regions);
        await see.press('Bookmark');
        await see.press('Fold');
        await see.away();
    }],
    'a paragraph, pointed at': [laptop, books, async see => see.over(first)],
    'a paragraph, highlighted': [laptop, books, async see => {
        await see.drag(first);
        await see.away();
    }],
    'a paragraph, with a note open': [laptop, books, async see => {
        await see.over(first);
        await see.press('Write a note');
        await see.type('A thought about this.');
        await see.rest();
        await see.over(first);
    }],
    'a paragraph, held for its summary': [laptop, books, async see => {
        await see.over(first);
        await see.hold('Hold for summary');
    }],
    'every figure folded': [laptop, books, async see => {
        await see.over('Books', 'title');
        await see.press('Fold every figure beneath');
        await see.away();
    }],
    'the abstractions, in the Illustrator': [laptop, books, async see => {
        await see.press('abstraction.txt');
        await see.away();
    }],
    'the illustrations, in the light': [laptop, books, async see => {
        await see.press('light illustrations');
        await see.away();
    }],
    'the Illustrator, over the words': [laptop, books, async see => {
        await see.press('slide the illustrator over the words');
        await see.away();
    }],
    'on a tablet, a chapter of figures': [tablet, books, async () => undefined],
    'on a tablet, a chapter of words': [tablet, 'public-identity/#my-sense-of-aesthetics', async () => undefined],
    'on a phone, the cover': [phone, 'public-library/', async () => undefined],
    'on a phone, a chapter of figures': [phone, books, async () => undefined],
    'on a phone, the contents': [phone, 'public-reference-manual/#table-of-contents', async () => undefined],
    'on a phone, a chapter of words': [phone, 'public-identity/#my-sense-of-aesthetics', async () => undefined],
};

export const approved = () => {
    const { lines = [], views: kept = {} } = existsSync(record) ? JSON.parse(readFileSync(record, 'utf8')) : {};
    return Object.fromEntries(Object.entries(kept).map(([name, { look, ...one }]) => [name, { ...one, look: Object.fromEntries(Object.entries(look).map(([what, list]) => [what, list.map(at => lines[at])])) }]));
};

const looking = () => {
    const shown = element => element.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    const inside = ({ left, top, right, bottom, width, height }) => width > 0 && height > 0 && right > 0 && bottom > 0 && left < innerWidth && top < innerHeight;
    const texts = () => {
        const found = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const { currentNode: node } = walker;
            if (node.data.trim() === '' || node.parentElement.closest('style, script') !== null || !shown(node.parentElement)) continue;
            const range = new Range();
            range.selectNodeContents(node);
            const box = range.getBoundingClientRect();
            if (inside(box)) found.push({ node, range, box });
        }
        return found;
    };
    const middle = ({ left, top, width, height }) => [left + width / 2, top + height / 2];
    const stretch = (node, start, end) => {
        const range = new Range();
        range.setStart(node, start);
        range.setEnd(node, end);
        const lines = [...range.getClientRects()];
        return { from: [lines[0].left + 1, middle(lines[0])[1]], to: [lines.at(-1).right - 1, middle(lines.at(-1))[1]], middle: [Math.min(lines[0].left + 40, middle(lines[0])[0]), middle(lines[0])[1]] };
    };
    const place = decodeURIComponent(location.hash.slice(1));
    let opened = place === '';
    const pencil = document.createElement('canvas').getContext('2d');
    const width = typeface => {
        pencil.font = `40px ${typeface}`;
        return pencil.measureText('mill Wow 019 {}').width;
    };
    const arrived = typeface => ['serif', 'monospace'].some(substitute => width(`${typeface}, ${substitute}`) !== width(substitute));
    window.sight = {
        words(text, size) {
            const all = texts().filter(({ node }) => node.data.includes(text) || node.data.toUpperCase().includes(text) && getComputedStyle(node.parentElement).textTransform === 'uppercase');
            const large = ({ node }) => Number.parseFloat(getComputedStyle(node.parentElement).fontSize);
            const [one] = size === 'title' ? all.sort((a, b) => large(b) - large(a)) : all;
            if (one === undefined) return null;
            const at = Math.max(0, one.node.data.toUpperCase().indexOf(text.toUpperCase()));
            return stretch(one.node, at, at + text.length);
        },
        writing(selector, count) {
            const element = [...document.querySelectorAll(selector)].find(one => shown(one) && inside(one.getBoundingClientRect()));
            const one = element === undefined ? undefined : texts().find(({ node }) => element.contains(node));
            if (one === undefined) return null;
            const start = one.node.data.search(/\S/u);
            const words = one.node.data.slice(start).trimEnd().split(/(?<=\S)(?=\s)/u);
            return stretch(one.node, start, start + words.slice(0, count ?? words.length).join('').length);
        },
        control(name, near) {
            const said = element => [element.getAttribute('aria-label'), ...[...element.childNodes].map(one => one.textContent)].map(one => one?.trim());
            const all = [...document.querySelectorAll('button, a, [role="button"]')].filter(element => said(element).includes(name) && shown(element) && inside(element.getBoundingClientRect()));
            const pointed = near === null ? null : document.elementFromPoint(...near)?.closest('.pa-margin') ?? null;
            const one = all.find(element => pointed?.contains(element)) ?? all[0];
            return one === undefined ? null : middle(one.getBoundingClientRect());
        },
        facts() {
            const number = value => Math.round(Number.parseFloat(value) * 100) / 100;
            const written = texts();
            const types = written.map(({ node }) => { const style = getComputedStyle(node.parentElement); return [number(style.fontSize), number(style.lineHeight), style.fontStyle, style.fontWeight, style.fontFamily.split(',')[0].replaceAll('"', ''), style.color].join(' '); });
            const columns = written.map(({ node }) => { let block = node.parentElement; while (getComputedStyle(block).display.startsWith('inline')) block = block.parentElement; const { left, width } = block.getBoundingClientRect(); return width > 200 ? `${Math.round(left)} for ${Math.round(width)}` : undefined; });
            const grounds = [...document.querySelectorAll('body *')].filter(element => shown(element)).filter(element => { const { width, height, ...box } = element.getBoundingClientRect().toJSON(); return width * height > 2000 && inside({ ...box, width, height }); }).map(element => getComputedStyle(element).backgroundColor).filter(colour => colour !== 'rgba(0, 0, 0, 0)');
            const lines = [...document.querySelectorAll('body *')].filter(element => shown(element) && inside(element.getBoundingClientRect())).flatMap(element => { const style = getComputedStyle(element); return ['Top', 'Right', 'Bottom', 'Left'].filter(side => number(style[`border${side}Width`]) > 0 && style[`border${side}Style`] !== 'none').map(side => `${number(style[`border${side}Width`])} ${style[`border${side}Color`]}`); });
            const once = list => [...new Set(list.filter(one => one !== undefined))].sort();
            return { words: written.map(({ node }) => node.data.trim()).join(' ').replace(/\s+/gu, ' '), look: { types: once(types), columns: once(columns), grounds: once(grounds), lines: once(lines).filter(one => !one.endsWith('rgba(0, 0, 0, 0)')) } };
        },
        awaited() {
            const writing = document.getElementById(place);
            opened ||= writing !== null && shown(writing);
            if (!opened) return `the writing at #${place}`;
            const written = texts();
            if (written.length < 3) return 'the words';
            const typeface = [...new Set(written.map(({ node }) => getComputedStyle(node.parentElement).fontFamily.split(',')[0]))].find(typeface => !arrived(typeface));
            if (typeface !== undefined) return `the typeface ${typeface.replaceAll('"', '')}`;
            if (document.fonts.status !== 'loaded' || [...document.fonts].some(face => face.status === 'error')) return 'a typeface';
            return [...document.images].some(image => !image.complete && inside(image.getBoundingClientRect())) ? 'an image' : '';
        },
        rest() {
            const written = texts();
            return `${written.map(({ box }) => [box.left, box.top, box.width].map(Math.round).join(' ')).join()} ${document.querySelectorAll('*').length} ${[...CSS.highlights].map(([name, one]) => `${name} ${one.size}`).join()}`;
        },
        async painted() {
            await Promise.all([...document.images].filter(one => inside(one.getBoundingClientRect())).map(one => one.decode().catch(() => undefined)));
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        },
        near(left, top, size) {
            return texts().map(({ node, box }) => ({ text: node.data.trim().replace(/\s+/gu, ' ').slice(0, 40), far: Math.hypot(Math.max(left - box.right, 0, box.left - left - size), Math.max(top - box.bottom, 0, box.top - top - size)) })).sort((one, other) => one.far - other.far)[0]?.text ?? '';
        },
    };
};

const still = '*, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; caret-color: transparent !important; } iframe { visibility: hidden !important; }';

const reading = page => {
    const until = async (look, what) => {
        for (let tries = 0; tries < 60; tries += 1) {
            const found = await page.evaluate(look.of, ...look.with).catch(() => null);
            if (found !== null && found !== undefined) return found;
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        throw new Error(`a reader would look for ${what} and not find it`);
    };
    const words = (text, size) => typeof text === 'string'
        ? until({ of: (text, size) => window.sight.words(text, size), with: [text, size] }, `the words "${text}"`)
        : until({ of: (at, count) => window.sight.writing(at, count), with: [text.at, text.words] }, text.the);
    let pointed = null;
    const control = name => until({ of: (name, near) => window.sight.control(name, near), with: [name, pointed] }, `the control "${name}"`);
    const point = async at => {
        pointed = at;
        await page.mouse.move(...at, { steps: 2 });
    };
    return {
        over: async (text, size) => {
            let at = (await words(text, size)).middle;
            await point(at);
            for (let tries = 0; tries < 5; tries += 1) {
                const now = (await words(text, size)).middle;
                if (now[0] === at[0] && now[1] === at[1]) return;
                at = now;
                await point(at);
            }
        },
        rest: () => rested(page),
        press: async name => {
            await point(await control(name));
            await page.mouse.down();
            await page.mouse.up();
        },
        hold: async name => {
            await point(await control(name));
            await page.mouse.down();
        },
        drag: async text => {
            const { from, to } = await words(text);
            await page.mouse.move(...from);
            await page.mouse.down();
            await page.mouse.move(...to, { steps: 6 });
            await page.mouse.up();
        },
        turn: async text => {
            await page.mouse.click(...(await words(text)).middle);
            await page.mouse.move(2, 2);
        },
        type: text => page.keyboard.type(text),
        away: () => page.mouse.move(2, 2),
    };
};

const rested = async page => {
    let before = '';
    let held = 0;
    let awaited = '';
    for (let tries = 0; tries < 120; tries += 1) {
        const [waiting, now] = await page.evaluate(() => [window.sight.awaited(), window.sight.rest()]).catch(() => ['the page', '']);
        held = waiting === '' && now === before ? held + 1 : 0;
        if (held === 3) return;
        before = now;
        awaited = waiting;
        await new Promise(resolve => setTimeout(resolve, 80));
    }
    throw new Error(awaited === '' ? 'the page never came to rest' : `the page was drawn without ${awaited}`);
};

const settled = async page => {
    await rested(page);
    await page.evaluate(() => window.sight.painted());
    return page.screenshot({ encoding: 'base64' });
};

const compared = (page, picture, approved, at) => page.evaluate(async (picture, approved, at, small, noise) => {
    const drawn = async data => {
        const image = new Image();
        image.src = `data:image/png;base64,${data}`;
        await image.decode();
        const canvas = document.createElement('canvas');
        [canvas.width, canvas.height] = [image.width, image.height];
        const context = canvas.getContext('2d', { willReadFrequently: true });
        context.drawImage(image, 0, 0);
        return { canvas, context };
    };
    const { canvas, context } = await drawn(picture);
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
    const [width, height] = [Math.floor(canvas.width / small), Math.floor(canvas.height / small)];
    const reduced = new ImageData(width, height);
    for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) for (let colour = 0; colour < 4; colour += 1) {
        let sum = 0;
        for (let down = 0; down < small; down += 1) for (let across = 0; across < small; across += 1) sum += data[((y * small + down) * canvas.width + x * small + across) * 4 + colour];
        reduced.data[(y * width + x) * 4 + colour] = Math.round(sum / small / small);
    }
    const changed = [];
    if (at !== null) {
        const before = (await drawn(approved)).context.getImageData(...at, width, height).data;
        for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) if ([0, 1, 2].some(colour => Math.abs(before[(y * width + x) * 4 + colour] - reduced.data[(y * width + x) * 4 + colour]) > noise)) changed.push([x * small, y * small]);
    }
    const kept = document.createElement('canvas');
    [kept.width, kept.height] = [width, height];
    kept.getContext('2d').putImageData(reduced, 0, 0);
    return { changed, reduced: kept.toDataURL('image/png').split(',')[1] };
}, picture, approved, at, small, noise);

const marked = (page, picture, squares) => page.evaluate(async (picture, squares, tile) => {
    const image = new Image();
    image.src = `data:image/png;base64,${picture}`;
    await image.decode();
    const canvas = document.createElement('canvas');
    [canvas.width, canvas.height] = [image.width, image.height];
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0);
    context.strokeStyle = '#f75c66';
    context.lineWidth = 2;
    for (const [left, top] of squares) context.strokeRect(left + 1, top + 1, tile - 2, tile - 2);
    return canvas.toDataURL('image/png').split(',')[1];
}, picture, squares, tile);

const digest = text => {
    let hash = 5381n;
    for (const letter of text) hash = (hash * 33n ^ BigInt(letter.codePointAt(0))) & 0xffffffffffffffffn;
    return hash.toString(36);
};

const file = name => join(photographs, `${name.toLowerCase().replace(/[^a-z]+/gu, '-')}.png`);

export const develop = async (names = Object.keys(views), abreast = 3) => {
    const browser = await puppeteer.launch({ headless: true, protocolTimeout: 30000 });
    const seen = {};
    const held = approved();
    const contact = existsSync(sheet) ? readFileSync(sheet, 'base64') : '';
    const take = async name => {
        const [size, address, reach] = views[name];
        const context = await browser.createBrowserContext();
        const page = await context.newPage();
        try {
            await page.setViewport({ ...size, deviceScaleFactor: 1 });
            await page.setRequestInterception(true);
            page.on('request', request => { if (request.isNavigationRequest() && request.frame() !== page.mainFrame()) void request.abort(); else void request.continue(); });
            await page.evaluateOnNewDocument(looking);
            await page.evaluateOnNewDocument(still => addEventListener('DOMContentLoaded', () => { const style = document.createElement('style'); style.textContent = still; document.head.append(style); }), still);
            await page.goto(`${library}${address}`, { waitUntil: 'load', timeout: 30000 });
            await settled(page);
            await reach(reading(page));
            const picture = await settled(page);
            const { words, look } = await page.evaluate(() => window.sight.facts());
            const at = held[name]?.at ?? null;
            const { changed, reduced } = await compared(page, picture, contact, contact === '' ? null : at);
            const squares = [...new Set(changed.map(([left, top]) => `${Math.floor(left / tile) * tile} ${Math.floor(top / tile) * tile}`))].map(one => one.split(' ').map(Number));
            const near = squares.length === 0 ? '' : await page.evaluate((left, top, size) => window.sight.near(left, top, size), ...squares[0], tile);
            writeFileSync(file(name), Buffer.from(squares.length === 0 ? picture : await marked(page, picture, squares), 'base64'));
            seen[name] = { words: digest(words), look, squares, near, reduced, size: [Math.floor(size.width / small), Math.floor(size.height / small)] };
        } catch (error) {
            seen[name] = { lost: error.message };
        } finally {
            await context.close();
        }
    };
    const waiting = [...names];
    try {
        await Promise.all(Array.from({ length: abreast }, async () => { while (waiting.length > 0) await take(waiting.shift()); }));
    } finally {
        await browser.close();
    }
    return seen;
};

export const judged = (name, now, before = approved()[name]) => {
    if (now.lost !== undefined) return [false, now.lost];
    if (before === undefined) return [false, 'nobody has approved this view yet'];
    if (now.words === before.words) return [now.squares.length === 0, now.squares.length === 0 ? 'the same picture' : { changed: `${now.squares.length} places, the first by "${now.near}"`, photograph: file(name) }];
    const lost = Object.entries(before.look).flatMap(([what, list]) => [...list.filter(one => !now.look[what].includes(one)).map(one => `${what} without ${one}`), ...now.look[what].filter(one => !list.includes(one)).map(one => `${what} with ${one}`)]);
    return [lost.length === 0, lost.length === 0 ? 'its words have changed and its look has not' : { changed: lost.slice(0, 6), photograph: file(name) }];
};

export const keep = async seen => {
    for (const [name, { lost }] of Object.entries(seen)) if (lost !== undefined) throw new Error(`${name}: ${lost}`);
    const before = approved();
    const names = Object.keys(views).filter(name => seen[name] !== undefined || before[name] !== undefined);
    const sizes = Object.fromEntries(names.map(name => [name, seen[name]?.size ?? before[name].size]));
    const places = {};
    let [left, top, tall] = [12, 12, 0];
    for (const name of names) {
        const [width, height] = sizes[name];
        if (left + width + 12 > 1600) [left, top, tall] = [12, top + tall + 12, 0];
        places[name] = [left, top];
        left += width + 12;
        tall = Math.max(tall, height);
    }
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    const picture = await page.evaluate(async (contact, names, places, sizes, before, fresh, height) => {
        const drawn = async data => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); return image; };
        const canvas = document.createElement('canvas');
        [canvas.width, canvas.height] = [1600, height];
        const context = canvas.getContext('2d');
        context.fillStyle = '#8f9ea3';
        context.fillRect(0, 0, 1600, height);
        const held = contact === '' ? undefined : await drawn(contact);
        for (const name of names) {
            const [width, tall] = sizes[name];
            if (fresh[name] !== undefined) context.drawImage(await drawn(fresh[name]), ...places[name]);
            else context.drawImage(held, ...before[name].at, width, tall, ...places[name], width, tall);
        }
        return canvas.toDataURL('image/png').split(',')[1];
    }, existsSync(sheet) ? readFileSync(sheet, 'base64') : '', names, places, sizes, before, Object.fromEntries(Object.entries(seen).map(([name, { reduced }]) => [name, reduced])), top + tall + 12);
    await browser.close();
    const lines = [...new Set(names.flatMap(name => Object.values((seen[name] ?? before[name]).look).flat()))].sort();
    const kept = Object.fromEntries(names.map(name => { const { words, look } = seen[name] ?? before[name]; return [name, { at: places[name], size: sizes[name], words, look: Object.fromEntries(Object.entries(look).map(([what, list]) => [what, list.map(one => lines.indexOf(one))])) }]; }));
    writeFileSync(sheet, Buffer.from(picture, 'base64'));
    writeFileSync(record, `${JSON.stringify({ lines, views: kept }, null, 1).replace(/\[\s+([\d,\s]*?)\s*\]/gu, (all, numbers) => `[${numbers.replace(/\s+/gu, ' ')}]`)}\n`);
};
