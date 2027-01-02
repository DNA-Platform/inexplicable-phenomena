// Checks the assurances of a chapter or a book in the browser of the open workbench:
//
//     node library/.public/.binding/scripts/assurances.mjs "On Section Catalogues"
//     node library/.public/.binding/scripts/assurances.mjs reference built
//     node library/.public/.binding/scripts/assurances.mjs design "three heads"
//
// The first word is the name of a chapter, a book or the folder of a book, and the others choose assurances by their
// names. With the word built it opens the site that the last bind wrote, and without it the live one, except for an
// assurance of the published site, which always opens the site that the last bind wrote. It opens each
// page once and runs on it every check that the assurances of that page contain, two pages at a time, each in a session
// of its own. More than two are slower. A page is loaded again only after a check that left it different. The form of an
// assurance, and what a check can use, are in On Assurances in the Reference Manual.
//
// A run that is stopped in the middle leaves its sessions open. The next run closes them.
//
// It prints what each check found beside the expected result. An assurance with no check is listed as one to do by hand.
// The exit code is 1 when a value is not the expected one or a check could not finish.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { books, chaptersIn } from '../../../reference/2.4.10-on-indexes~contents.mjs';
import { readAssurances } from '../../../reference/2.4.11-on-assurances~reading.mjs';
import { openWorkbench, placeOfWorkbench } from './open.mjs';

const binding = dirname(dirname(fileURLToPath(import.meta.url)));
const library = dirname(dirname(binding));
const AsyncFunction = (async () => undefined).constructor;
const [named, ...others] = process.argv.slice(2);
const built = others.includes('built');
const words = others.filter(word => word !== 'built');
if (named === undefined) throw new Error('name a chapter or a book');

const same = (name, other) => name.toLowerCase() === other.toLowerCase();
const chosen = books().flatMap(book => same(book.name, named) || basename(book.folder) === named ? chaptersIn(book) : chaptersIn(book).filter(({ path }) => same(path.at(-1), named)));
const assurances = chosen.flatMap(({ path, resources }) => resources.filter(({ name }) => name === 'assurances.md')
    .flatMap(({ file }) => readAssurances(file).map(assurance => ({ ...assurance, file, chapter: path.at(-1) }))))
    .filter(({ name }) => words.length === 0 || words.some(word => name.toLowerCase().includes(word.toLowerCase())));
if (assurances.length === 0) throw new Error(`no assurance is in ${named}`);

const workbench = await openWorkbench(library);
if (workbench === undefined) throw new Error('open the workbench first: node library/.public/.binding/scripts/workbench.mjs');
const bound = `http://localhost:4343${JSON.parse(readFileSync(join(binding, '.pubconfig'), 'utf8')).resolution?.base ?? '/'}`;
const photographs = join(placeOfWorkbench(library).folder, 'assurances');
mkdirSync(photographs, { recursive: true });

const puppeteer = createRequire(join(binding, 'package.json'))('puppeteer');
const browser = await puppeteer.connect({ browserWSEndpoint: workbench.browser, defaultViewport: null });
const sessions = join(placeOfWorkbench(library).folder, 'sessions');
mkdirSync(sessions, { recursive: true });
const isRunning = process => {
    try {
        return globalThis.process.kill(process, 0);
    } catch (error) {
        return error.code === 'EPERM';
    }
};
// Each run has one file, named for its process, with the sessions that it opened.
for (const file of readdirSync(sessions).filter(file => !isRunning(Number.parseInt(file, 10)))) {
    const left = readFileSync(join(sessions, file), 'utf8').split('\n');
    for (const context of browser.browserContexts()) if (left.includes(context.id)) await context.close();
    rmSync(join(sessions, file));
}
const own = join(sessions, `${process.pid}.txt`);
const began = performance.now();
const since = from => `${((performance.now() - from) / 1000).toFixed(1)} s`;

const load = async (page, { address, width, height, touch, published }) => {
    await page.setViewport({ width, height, hasTouch: touch, isMobile: touch });
    await page.goto('about:blank');
    await page.goto(`${built || published ? bound : workbench.site}${address}`, { waitUntil: 'load' });
    await page.waitForFunction(place => {
        const root = document.getElementById('root');
        const drawn = root !== null && Object.keys(root).some(key => key.startsWith('__reactContainer')) && document.querySelector('link[data-prerendered]') === null;
        return drawn && document.body.innerText.trim() !== '' && (place === undefined || (document.getElementById(place)?.getBoundingClientRect().height ?? 0) > 0);
    }, { timeout: 20000 }, address.split('#')[1]?.split('--').at(-1));
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
};
const settle = page => page.evaluate(() => new Promise(done => {
    const stateNow = () => [scrollX, scrollY, document.documentElement.scrollHeight, document.getAnimations().filter(({ playState, effect }) => playState === 'running' && Number.isFinite(effect?.getComputedTiming().endTime)).length].join();
    let changed = performance.now();
    let state = stateNow();
    const observer = new MutationObserver(() => { changed = performance.now(); });
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
    const look = () => {
        const now = stateNow();
        if (now !== state || !now.endsWith(',0')) changed = performance.now();
        state = now;
        if (performance.now() - changed < 100) return setTimeout(look, 20);
        observer.disconnect();
        return done();
    };
    setTimeout(look, 50);
}));
const stateOf = async page => {
    await settle(page);
    return page.evaluate(() => JSON.stringify([location.href, innerWidth, innerHeight, { ...localStorage }, document.getElementById('root').innerHTML]));
};

const run = async (page, assurance) => {
    const found = [];
    const wrong = [];
    const pictures = [];
    // The visible match with a number, counted from 1, or the first whose text has the words. It waits for the match.
    const find = async (selector, which = 1) => (await page.waitForFunction((selector, which) => {
        const visible = [...document.querySelectorAll(selector)].filter(element => element.checkVisibility({ visibilityProperty: true }) && element.getBoundingClientRect().width > 0);
        return typeof which === 'number' ? visible[which - 1] : visible.find(element => element.textContent.includes(which));
    }, {}, selector, which).catch(() => { throw new Error(`nothing visible matches ${selector}, ${which}`); })).asElement();
    // Waits until nothing on the page has moved or changed for a tenth of a second.
    const settled = () => settle(page);
    const show = (name, value) => { found.push(`${name}: ${JSON.stringify(value)}`); };
    const agree = (name, value, expected) => {
        if (isDeepStrictEqual(value, expected)) return found.push(`${name}: ${JSON.stringify(value)}`);
        return wrong.push(`${name}: ${JSON.stringify(value)}, and not ${JSON.stringify(expected)}`);
    };
    const photograph = async selector => {
        const file = join(photographs, `${assurance.name.replace(/\W+/gu, '-').slice(0, 60)}-${page.viewport().width}-${pictures.length + 1}.png`);
        const box = selector === undefined ? null : await (await find(selector)).evaluate(element => {
            const { left, top, width, height } = element.getBoundingClientRect();
            return { x: left + scrollX, y: top + scrollY, width, height };
        });
        await page.screenshot({ path: file, captureBeyondViewport: false, ...box === null ? {} : { clip: box } });
        pictures.push(file);
    };
    try {
        await new AsyncFunction('page', 'find', 'settled', 'show', 'agree', 'photograph', assurance.check)(page, find, settled, show, agree, photograph);
    } catch (error) {
        wrong.push(`the check did not finish: ${error.message.split('\n')[0]}`);
    }
    if (wrong.length > 0) await photograph().catch(() => undefined);
    return { found, wrong, pictures };
};

const report = ({ name, line, file, expected, specification, see }, state, details, time, say = console.log) => {
    say(`  ${state.padEnd(8)} ${name}${time === undefined ? '' : `  (${time})`}`);
    for (const detail of details) say(`             ${detail}`);
    if (state === 'agrees') return;
    say(`             expected: ${expected?.replace(/\s+/gu, ' ')}`);
    say(`             specified in: ${specification}`);
    say(`             ${relative(dirname(library), file).replaceAll('\\', '/')}:${line}  [see: ${see.join(', ')}]`);
};

const counts = { agrees: 0, look: 0, differs: 0, 'by hand': 0 };
const checked = assurances.filter(({ check, pages }) => check !== undefined && pages.length > 0);
const places = Map.groupBy(checked.flatMap(assurance => assurance.pages.map(page => ({ assurance, place: JSON.stringify(page) }))), ({ place }) => place);
const waiting = [...places].map(([key, group]) => ({ place: JSON.parse(key), group }));

const visit = async (context, { place, group }) => {
    const lines = [];
    const say = line => lines.push(line);
    const named = `${place.address}, ${place.width} by ${place.height}${place.touch ? ', touch' : ''}${place.published ? ', published' : ''}`;
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    page.setDefaultNavigationTimeout(30000);
    const faults = [];
    page.on('pageerror', error => { faults.push(error.message.split('\n')[0]); });
    const from = performance.now();
    try {
        await load(page, place);
        say(`${named}, loaded in ${since(from)}`);
        const clean = await stateOf(page);
        for (const { assurance } of group) {
            const start = performance.now();
            const { found, wrong, pictures } = await run(page, assurance);
            const state = wrong.length > 0 ? 'DIFFERS' : pictures.length > 0 || !/\bagree\(/u.test(assurance.check) ? 'look' : 'agrees';
            counts[state.toLowerCase()] += 1;
            report(assurance, state, [...wrong, ...found, ...pictures], since(start), say);
            if (assurance === group.at(-1).assurance) break;
            await page.mouse.move(0, 0);
            await page.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); });
            if (await stateOf(page) !== clean) {
                await page.evaluate(() => localStorage.clear());
                await load(page, place);
                await settle(page);
            }
        }
        if (faults.length > 0) {
            counts.differs += 1;
            say(`  DIFFERS  the page has no error: ${[...new Set(faults)].join(' | ')}`);
        }
    } catch (error) {
        counts.differs += 1;
        say(`${named}  DIFFERS, the page did not open: ${error.message.split('\n')[0]}`);
    }
    await page.evaluate(() => localStorage.clear()).catch(() => undefined);
    await page.close();
    console.log(lines.join('\n'));
};

const work = async () => {
    const context = await browser.createBrowserContext();
    writeFileSync(own, `${context.id}\n`, { flag: 'a' });
    try {
        while (waiting.length > 0) await visit(context, waiting.shift());
    } finally {
        await context.close();
    }
};
try {
    await Promise.all(Array.from({ length: Math.min(2, waiting.length) }, work));
} finally {
    rmSync(own, { force: true });
    await browser.disconnect();
}
for (const assurance of assurances.filter(each => !checked.includes(each))) {
    counts['by hand'] += 1;
    report(assurance, 'by hand', assurance.steps);
}
console.log(`${Object.entries(counts).map(([state, count]) => `${count} ${state}`).join(', ')}, in ${since(began)}`);
process.exitCode = counts.differs > 0 ? 1 : 0;
