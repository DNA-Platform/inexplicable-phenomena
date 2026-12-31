import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer');

export const library = process.env.BINDING_ADDRESS ?? 'http://localhost:5173/inexplicable-phenomena/';
export const photos = join(tmpdir(), 'the-library-tests');
mkdirSync(photos, { recursive: true });

export const settle = ms => new Promise(resolve => setTimeout(resolve, ms));

export async function read(address = 'public-design/#books', { width = 1540, height = 884, scale = 1 } = {}) {
    const browser = await puppeteer.launch({ headless: true, protocolTimeout: 120000, args: [`--force-device-scale-factor=${scale}`] });
    const page = await browser.newPage();
    await page.setViewport({ width, height, deviceScaleFactor: 0 });
    await arrive(page, `${library}${address}`);
    return { browser, page };
}

export async function printed() {
    const root = fileURLToPath(new URL('../.public/.binding', import.meta.url));
    const server = await preview({ root, configFile: join(root, 'vite.config.ts'), logLevel: 'error', preview: { port: 0, open: false } });
    const folder = fileURLToPath(new URL('../.public/.public', import.meta.url));
    const books = readdirSync(folder).filter(name => existsSync(join(folder, name, 'index.html')));
    return { address: server.resolvedUrls.local[0], books, close: () => server.close() };
}

export async function arrive(page, address) {
    for (let tries = 0; tries < 30; tries += 1) {
        try {
            await page.goto(address, { waitUntil: 'networkidle0', timeout: 60000 });
            break;
        } catch {
            await settle(1000);
        }
    }
    await page.waitForSelector('.pd-book', { timeout: 60000 }).catch(() => undefined);
    await page.evaluate(() => document.fonts.ready);
    await settle(1800);
}

export async function reload(page) {
    await page.reload({ waitUntil: 'networkidle0' });
    await page.waitForSelector('.pd-book', { timeout: 60000 });
    await settle(2000);
}

export async function show(page, id) {
    const seen = () => page.evaluate(id => document.getElementById(id)?.checkVisibility({ visibilityProperty: true }) ?? false, id);
    if (await seen()) return true;
    await page.evaluate(id => {
        const heading = document.getElementById(id)?.closest('.pd-section')?.querySelector('.pd-heading');
        if (heading?.id) location.hash = `#${heading.id}`;
    }, id);
    await page.waitForFunction(id => document.getElementById(id)?.checkVisibility({ visibilityProperty: true }) ?? false, { timeout: 20000 }, id).catch(() => undefined);
    await quiet(page);
    return seen();
}

export async function quiet(page, still = 400, limit = 8000) {
    await page.evaluate(([still, limit]) => new Promise(done => {
        const end = () => {
            observer.disconnect();
            clearTimeout(last);
            done();
        };
        const observer = new MutationObserver(() => {
            clearTimeout(calm);
            calm = setTimeout(end, still);
        });
        let calm = setTimeout(end, still);
        const last = setTimeout(end, limit);
        observer.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
    }), [still, limit]);
}

export async function forget(page) {
    await page.evaluate(() => localStorage.clear());
    await reload(page);
}

export async function seed(page, { notes = 0, kept = {}, shown = true } = {}) {
    await page.evaluate(() => {
        const button = document.querySelector('.pd-notes-interactive');
        if (button?.getAttribute('aria-pressed') !== 'true') button?.click();
    });
    await settle(900);
    const places = await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-canonical-interactive')].map(one => one.getAttribute('aria-label').replace('a note on ', '')).slice(1));
    await page.evaluate((places, notes, kept, shown) => {
        const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
        const atoms = Object.values(held);
        const noting = atoms.find(one => typeof one?.notes === 'string');
        noting.notes = JSON.stringify(Object.fromEntries(places.slice(0, notes).map((place, at) => [place, `A note number ${at + 1}, long enough to run past the edge of the row`])));
        noting.shown = shown;
        const interacting = atoms.find(one => typeof one?.kept === 'string');
        if (interacting !== undefined) {
            interacting.kept = JSON.stringify(kept);
            interacting.history = '';
        }
        for (const [key, one] of Object.entries(held)) if (one !== null && typeof one === 'object' && 'swapped' in one && 'split' in one) delete held[key];
        localStorage.setItem('$Chemistry.hydration', JSON.stringify(held));
    }, places, notes, kept, shown);
    await reload(page);
    return places;
}

export function promises(name) {
    const kept = [];
    const check = (said, ok, seen) => kept.push({ said, ok: Boolean(ok), seen });
    const report = () => {
        for (const one of kept) console.log(`${one.ok ? 'PASS' : 'MISS'}  ${one.said}  ${JSON.stringify(one.seen)}`);
        const passed = kept.filter(one => one.ok).length;
        console.log(`${name}: ${passed} of ${kept.length}`);
        process.exitCode = passed === kept.length ? 0 : 1;
    };
    return { check, report };
}

export async function photograph(page, name, { x = 0, y = 0, width, height } = {}) {
    const scrolled = await page.evaluate(() => scrollY);
    const viewport = page.viewport();
    await page.screenshot({ path: join(photos, `${name}.png`), clip: { x, y: y + scrolled, width: width ?? viewport.width, height: height ?? viewport.height }, captureBeyondViewport: false });
}
