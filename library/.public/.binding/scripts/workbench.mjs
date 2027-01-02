// The workbench: the library served live from its sources, a browser kept open on it, and a way to ask that
// browser what a page looks like. Open it once and leave it open:
//
//     node library/.public/.binding/scripts/workbench.mjs
//
// Then look at a book from another terminal, as often as needed:
//
//     node library/.public/.binding/scripts/workbench.mjs look the-team
//     node library/.public/.binding/scripts/workbench.mjs look the-team/#closure phone at=.pd-title
//
// A look waits for the last save to reach the page, prints what it found and says where it put the photograph.
// After the book's address it takes, in any order:
//
//     phone                          a phone's width, where a desk's is the default
//     built                          the site the last bind built, served on 4343, where the live one is the default
//     fresh                          load the page again first, as a reader arriving would
//     whole                          photograph the whole page, where the screen is the default
//     at=<selector>                  photograph that element alone
//     click=<selector>               press it first
//     read=<selector>                print what each match says
//     style=<selector>|<property>    print what each match computes to, the properties separated by commas
//     box=<selector>                 print where each match is
//     tree=<selector>|<depth>        print the elements under the first match, each with its classes and its size
//     after=<selector>               print what is drawn before and after the first match
//     rules=<word>|<property>        print every rule whose selector holds the word, in the order they apply
//     out=<file>                     where the photograph goes
//
// And when the work is done:
//
//     node library/.public/.binding/scripts/workbench.mjs close
//
// This file is in the scripts folder of the library's own binding. The binding is the folder above it, and the
// library is two folders above the binding.
import { execSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, watch, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { placeOfWorkbench } from './open.mjs';

const binding = dirname(dirname(fileURLToPath(import.meta.url)));
const library = dirname(dirname(binding));
const { folder: kept, note } = placeOfWorkbench(library);
const devices = { desk: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } };
const built = `http://localhost:4343${JSON.parse(readFileSync(join(binding, '.pubconfig'), 'utf8')).resolution?.base ?? '/'}`;
const [verb, ...words] = process.argv.slice(2);

const asked = async what => {
    if (!existsSync(note)) return null;
    try {
        return await (await fetch(`http://127.0.0.1:${JSON.parse(readFileSync(note, 'utf8')).port}/${what}`)).text();
    } catch {
        rmSync(note, { force: true });
        return null;
    }
};

const open = async () => {
    if (!existsSync(join(binding, 'serving.ts'))) throw new Error(`${binding} is not a binding, so this file is not in the scripts folder of one`);
    if (await asked('open') !== null) return console.log('the workbench is already open');
    mkdirSync(kept, { recursive: true });

    const live = spawn('npm run dev', { cwd: binding, shell: true });
    const site = await new Promise((resolve, reject) => {
        let said = '';
        const read = chunk => {
            said += chunk;
            const found = /http:\/\/localhost:\d+\/\S*/u.exec(said.replace(/\u001b\[[0-9;]*m/gu, ''));
            if (found === null) return;
            live.stdout.off('data', read);
            live.stderr.off('data', read);
            live.stdout.resume();
            live.stderr.resume();
            resolve(found[0]);
        };
        live.stdout.on('data', read);
        live.stderr.on('data', read);
        live.on('exit', code => reject(new Error(`the live site stopped with ${code}\n${said}`)));
    });

    const puppeteer = createRequire(join(binding, 'package.json'))('puppeteer');
    const start = () => puppeteer.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] });
    let browser = await start();
    const tabs = new Map();
    const most = 4;
    let saved = 0;
    watch(library, { recursive: true }, () => { saved = Date.now(); });

    // The live site sends a page with nothing printed on it and draws the book once its code arrives, and the
    // built site prints the page and takes it up a moment later. So a page just loaded is waited on until the
    // book's code has taken hold of it and it says something, or until the compiler speaks.
    const drawn = page => page.waitForFunction(() => {
        if (document.querySelector('vite-error-overlay') !== null) return true;
        const root = document.getElementById('root');
        const taken = root !== null && Object.keys(root).some(key => key.startsWith('__reactContainer'));
        return taken && document.body.innerText.trim() !== '';
    }, { timeout: 20000, polling: 50 }).catch(() => undefined);

    // A page behind another draws nothing and cannot be photographed, so the one looked at is brought forward.
    // The browser can go while the workbench is open, as it does when the computer sleeps. The next look starts another.
    const tab = async (address, device, fresh) => {
        if (!browser.connected) {
            tabs.clear();
            browser = await start();
            record();
        }
        const key = `${device} ${address}`;
        const held = tabs.get(key);
        if (held !== undefined && !held.page.isClosed()) {
            tabs.delete(key);
            tabs.set(key, held);
            await held.page.bringToFront();
            if (fresh) {
                await held.page.goto('about:blank');
                await held.page.goto(address, { waitUntil: 'load' });
                await drawn(held.page);
            }
            return held;
        }
        const page = await browser.newPage();
        const opened = { page, wrong: [] };
        page.on('pageerror', error => opened.wrong.push(String(error?.message ?? error)));
        page.on('console', message => { if (message.type() === 'error') opened.wrong.push(message.text()); });
        await page.setViewport({ ...devices[device], deviceScaleFactor: 1 });
        await page.goto(address, { waitUntil: 'load' });
        await drawn(page);
        tabs.set(key, opened);
        // Every open tab loads again at every save, and twelve of them made a look take ten seconds. The tab that
        // was looked at longest ago goes first.
        for (const old of [...tabs.keys()].slice(0, -most)) {
            const { page: last } = tabs.get(old);
            tabs.delete(old);
            await last.close().catch(() => undefined);
        }
        return opened;
    };

    // A save reaches the open page in under a second, so a look waits out that second and then for the page to
    // go quiet.
    const settled = async page => {
        const since = Date.now() - saved;
        if (since < 900) await new Promise(done => setTimeout(done, 900 - since));
        await page.waitForNetworkIdle({ idleTime: 100, timeout: 10000 }).catch(() => undefined);
        for (let tries = 0; tries < 3; tries++) {
            try {
                await page.evaluate(() => new Promise(done => {
                    let finished = false;
                    const finish = () => {
                        if (finished) return;
                        finished = true;
                        watching.disconnect();
                        document.fonts.ready.then(() => done());
                    };
                    let quiet = setTimeout(finish, 120);
                    const watching = new MutationObserver(() => {
                        clearTimeout(quiet);
                        quiet = setTimeout(finish, 120);
                    });
                    watching.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
                    setTimeout(finish, 3000);
                }));
                return;
            } catch {
                await new Promise(done => setTimeout(done, 300));
            }
        }
    };

    const look = async (wanted, doing) => {
        const began = Date.now();
        const device = wanted.has('phone') ? 'phone' : 'desk';
        const [book, mark] = (wanted.get('book') ?? '').split('#');
        const path = book.replace(/^\/+|\/+$/gu, '');
        const route = `${path === '' ? '' : `${path}/`}${mark === undefined ? '' : `#${mark}`}`;
        const address = `${wanted.has('built') ? built : site}${route}`;
        doing.key = `${device} ${address}`;
        doing.what = 'opening the page';
        const { page, wrong } = await tab(address, device, wanted.has('fresh'));
        // A book turns to the place its address names a moment after it is drawn, so that place is waited for.
        if (mark !== undefined) {
            doing.what = `waiting for the book to turn to ${mark}`;
            await page.waitForFunction(to => (document.getElementById(to)?.getBoundingClientRect().height ?? 0) > 0, { timeout: 5000, polling: 50 }, mark).catch(() => undefined);
        }
        doing.what = 'waiting for the page to go quiet';
        await settled(page);
        for (const selector of wanted.getAll('click')) {
            doing.what = `pressing ${selector}`;
            await page.click(selector);
            await settled(page);
        }

        doing.what = 'reading the page';
        const says = [];
        const refused = await page.evaluate(() => {
            const overlay = document.querySelector('vite-error-overlay')?.shadowRoot;
            return overlay === undefined || overlay === null ? null : (overlay.querySelector('.message-body') ?? overlay).textContent.trim().slice(0, 700);
        });
        if (refused !== null) says.push(`refused: ${refused}`);
        // What runs past the edge inside something that scrolls sideways, as a long line of code does, is not counted.
        says.push(`${await page.evaluate(() => {
            const wide = document.documentElement.clientWidth;
            const scrolled = one => {
                for (let above = one.parentElement; above !== null && above !== document.body; above = above.parentElement)
                    if (getComputedStyle(above).overflowX !== 'visible') return true;
                return false;
            };
            return Array.from(document.querySelectorAll('body *')).filter(one => {
                const box = one.getBoundingClientRect();
                return box.width > 0 && box.right > wide + 1 && getComputedStyle(one).position !== 'fixed' && !scrolled(one);
            }).length;
        })} past the right edge`);
        for (const one of new Set(wrong.splice(0))) says.push(`wrong: ${one.slice(0, 300)}`);

        for (const selector of wanted.getAll('read')) {
            const read = await page.$$eval(selector, all => all.slice(0, 12).map(one => one.innerText.replace(/\s+/gu, ' ').trim().slice(0, 300)));
            says.push(...(read.length === 0 ? [`nothing matches ${selector}`] : read.map(text => `${selector} says: ${text}`)));
        }
        for (const pair of wanted.getAll('style')) {
            const [selector, names = ''] = pair.split('|');
            const computed = await page.$$eval(selector, (all, properties) => all.slice(0, 12).map(one => {
                const style = getComputedStyle(one);
                return properties.map(name => `${name}: ${style.getPropertyValue(name) || style[name]}`).join(' · ');
            }), names.split(','));
            says.push(...(computed.length === 0 ? [`nothing matches ${selector}`] : computed.map(text => `${selector} ${text}`)));
        }
        for (const selector of wanted.getAll('box')) {
            const boxes = await page.$$eval(selector, all => all.slice(0, 12).map(one => {
                const box = one.getBoundingClientRect();
                return `${Math.round(box.x)},${Math.round(box.y)} ${Math.round(box.width)}×${Math.round(box.height)}`;
            }));
            says.push(...(boxes.length === 0 ? [`nothing matches ${selector}`] : boxes.map(text => `${selector} is at ${text}`)));
        }

        for (const pair of wanted.getAll('tree')) {
            const [selector, deep = '3'] = pair.split('|');
            const drawn = await page.$eval(selector, (one, depth) => {
                const lines = [];
                const walk = (element, level) => {
                    const box = element.getBoundingClientRect();
                    const classes = [...element.classList].map(name => `.${name}`).join('');
                    lines.push(`${'  '.repeat(level)}${element.tagName.toLowerCase()}${element.id === '' ? '' : `#${element.id}`}${classes} ${Math.round(box.width)}×${Math.round(box.height)}`);
                    if (level < depth)
                        for (const child of element.children)
                            walk(child, level + 1);
                };
                walk(one, 0);
                return lines;
            }, Number(deep)).catch(() => [`nothing matches ${selector}`]);
            says.push(...drawn);
        }
        for (const selector of wanted.getAll('after')) {
            const drawn = await page.$eval(selector, one => ['::before', '::after'].map(which => {
                const style = getComputedStyle(one, which);
                return `${which} content ${style.content} · ${style.width} by ${style.height} · display ${style.display} · background ${style.backgroundColor} · border ${style.border}`;
            })).catch(() => [`nothing matches ${selector}`]);
            says.push(...drawn.map(text => `${selector} ${text}`));
        }
        // Which rule wins is read off the page's own sheets, in their order, and never guessed.
        for (const pair of wanted.getAll('rules')) {
            const [named, names = ''] = pair.split('|');
            const rules = await page.evaluate((substring, properties) => {
                const found = [];
                for (const sheet of document.styleSheets) {
                    let rules;
                    try {
                        rules = sheet.cssRules;
                    } catch {
                        continue;
                    }
                    for (const rule of rules) {
                        if (rule.selectorText === undefined || !rule.selectorText.includes(substring)) continue;
                        const declared = properties.filter(name => name !== '').map(name => `${name}: ${rule.style.getPropertyValue(name) || 'unsaid'}`).join(' · ');
                        found.push(`${rule.selectorText.slice(0, 120)} { ${declared || rule.style.cssText.slice(0, 200)} }`);
                    }
                }
                return found;
            }, named, names.split(','));
            says.push(...(rules.length === 0 ? [`no rule names ${named}`] : rules.map(text => `rule: ${text}`)));
        }

        doing.what = 'photographing the page';
        const photograph = wanted.get('out') ?? join(kept, `${(path || 'library').replace(/\W+/gu, '-')}-${device}.png`);
        // An element is photographed by clipping the page to where it is. Asking the element to photograph
        // itself can hang.
        const clip = wanted.has('at') ? await page.$eval(wanted.get('at'), one => {
            const box = one.getBoundingClientRect();
            return { x: Math.max(0, box.left + window.scrollX), y: Math.max(0, box.top + window.scrollY), width: Math.ceil(box.width), height: Math.ceil(box.height) };
        }).catch(() => null) : null;
        if (wanted.has('at') && (clip === null || clip.width === 0 || clip.height === 0)) says.push(`nothing to photograph at ${wanted.get('at')}`);
        else if (clip !== null) {
            await page.screenshot({ path: photograph, clip, captureBeyondViewport: true });
            says.push(`photograph: ${photograph}`);
        } else {
            // A press leaves the page where the press took it; otherwise the look is at the address asked for.
            if (!wanted.has('click')) await page.evaluate(to => (to === null ? window.scrollTo(0, 0) : document.getElementById(to)?.scrollIntoView()), mark ?? null);
            await page.screenshot({ path: photograph, fullPage: wanted.has('whole') });
            says.push(`photograph: ${photograph}`);
        }

        return [`${route || 'the library'} at a ${device}, ${wanted.has('built') ? 'built' : 'live'}, in ${Date.now() - began}ms`, ...says].join('\n');
    };

    const shut = async (last = () => undefined) => {
        rmSync(note, { force: true });
        await browser.close().catch(() => undefined);
        if (process.platform === 'win32') {
            try {
                execSync(`taskkill /pid ${live.pid} /T /F`, { stdio: 'ignore' });
            } catch { /* it had already stopped */ }
        } else live.kill();
        await last();
        process.exit(0);
    };

    // The note says where the site is and how to reach the open browser, so a script or a test uses that browser.
    const record = () => writeFileSync(note, JSON.stringify({ port: answering.address().port, site, browser: browser.wsEndpoint() }));

    let turn = Promise.resolve();
    const answering = createServer((request, response) => {
        const wanted = new URL(request.url, 'http://workbench');
        const answer = text => {
            response.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
            response.end(text);
        };
        if (wanted.pathname === '/open') return answer('open');
        if (wanted.pathname === '/close') {
            return void shut(() => new Promise(done => {
                response.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
                response.end('the workbench is closed', done);
            }));
        }
        // A page that never answers is closed after thirty seconds, so one stuck look does not hold up the next.
        turn = turn.then(async () => {
            const doing = { what: 'starting', key: undefined };
            let late;
            const slow = new Promise(done => { late = setTimeout(done, 30000, null); });
            const found = await Promise.race([look(wanted.searchParams, doing).catch(error => `the look failed while ${doing.what}: ${error.message}`), slow]);
            clearTimeout(late);
            if (found !== null) return found;
            const stuck = tabs.get(doing.key);
            tabs.delete(doing.key);
            stuck?.page.close().catch(() => undefined);
            return `no answer in thirty seconds while ${doing.what}; that page is closed, and the next look opens it again`;
        }).then(answer);
    });
    answering.listen(0, '127.0.0.1', () => {
        record();
        console.log(`the library is live at ${site}`);
        console.log('look at a book with: look <its address>');
    });
    process.on('SIGINT', () => void shut());
    process.on('SIGTERM', () => void shut());
};

if (verb === undefined) await open();
else if (verb === 'look' || verb === 'close') {
    const wanted = new URLSearchParams();
    if (verb === 'look') wanted.set('book', words[0] ?? '');
    for (const word of words.slice(1)) {
        const cut = word.indexOf('=');
        if (cut === -1) wanted.append(word, '1');
        else wanted.append(word.slice(0, cut), word.slice(cut + 1));
    }
    console.log(await asked(verb === 'look' ? `look?${wanted}` : 'close') ?? 'no workbench is open; open one by running this file with nothing after it');
} else console.log('open the workbench with nothing after the file; then look <a book\'s address>, or close');
