import { arrive, followLink, library, printed, promises, quiet, read, reload, seed, settle, show } from './2.4.8-on-tests~reader.mjs';

const { check, report } = promises('the book');

const opened = page => page.evaluate(() => document.querySelector('.pd-illustrator-bar > .pd-file-tab[aria-pressed="true"]')?.textContent.replace('‹›', '').trim() ?? null);

const counted = page => page.evaluate(() => document.querySelectorAll('.pd-illustrator-bar > .pd-file-tab').length + Number(document.querySelector('.pd-illustrator-bar > .pd-tab-count')?.textContent || 0));

const press = async (page, key, wait = 1100) => {
    await page.keyboard.press(key);
    await settle(wait);
};

const standing = page => page.evaluate(() => {
    const pane = document.querySelector('.pd-illustrator .pd-drawn.pa-shown :is(.pd-plates, .pd-previews, .pd-pane)');
    const slide = [...document.querySelectorAll('.pa-page.pa-open .pa-slide')].find(slide => slide.checkVisibility({ visibilityProperty: true }));
    return { scrolled: Math.round(scrollY), pane: pane === null ? null : Math.round(pane.scrollTop), slide: slide?.querySelector('.pd-heading').id ?? null, focus: document.activeElement.tagName };
});

const pointAt = async (page, selector, steps = 1) => {
    const [x, y] = await page.evaluate(selector => {
        const { left, top, right, bottom } = [...document.querySelectorAll(selector)].find(element => element.checkVisibility({ visibilityProperty: true })).getBoundingClientRect();
        return [(left + right) / 2, (Math.max(top, 0) + Math.min(bottom, innerHeight)) / 2];
    }, selector);
    await page.mouse.move(x, y, { steps });
    return [x, y];
};

const shown = page => page.evaluate(() => {
    const open = document.querySelector('.pa-page.pa-open');
    return {
        highlights: [...CSS.highlights.get('pa-highlight') ?? []].filter(range => open.contains(range.startContainer)).length,
        bookmarks: open.querySelectorAll('.pa-bookmarked').length,
        folds: open.querySelectorAll('.pd-figure.pa-folded').length,
        notes: open.querySelectorAll('.pd-canonical-interactive[data-state="written"]').length,
    };
});

const arrival = async (page, limit = 20000) => {
    await page.waitForFunction(() => {
        const place = document.getElementById(decodeURIComponent(window.openPlace().slice(1)));
        if (place?.checkVisibility({ opacityProperty: true, visibilityProperty: true }) !== true) return false;
        const { top, bottom } = place.getBoundingClientRect();
        return bottom > 0 && top < innerHeight;
    }, { timeout: limit, polling: 100 }).catch(error => {
        throw error.name === 'TimeoutError' ? new Error(`after ${limit / 1000} s the page does not show the place in its address, ${page.url()}`) : error;
    });
    await quiet(page);
};

const bare = page => page.evaluate(async () => {
    const names = css => new Set([...css.matchAll(/\.([A-Za-z][\w-]*)/gu)].map(([, name]) => name));
    const [, sheet] = /href="([^"]+)" data-prerendered/u.exec(await (await fetch(location.pathname)).text());
    const printed = names(await (await fetch(sheet)).text());
    const ruled = names([...document.styleSheets].filter(sheet => sheet.href === null || sheet.href.startsWith(location.origin)).flatMap(sheet => [...sheet.cssRules]).map(rule => rule.cssText).join(' '));
    const worn = new Set([...document.querySelectorAll('#root *')].filter(element => element.checkVisibility({ visibilityProperty: true })).flatMap(element => [...element.classList]));
    return [...worn].filter(name => printed.has(name) && !ruled.has(name));
});

const follows = async page => {
    const paragraphs = await page.evaluate(() => [...document.querySelectorAll('.pa-page.pa-open .pd-paragraph.pa-margin')].filter(one => {
        const box = one.getBoundingClientRect();
        return box.top > 100 && box.bottom < innerHeight - 20;
    }).map(one => {
        const box = one.getBoundingClientRect();
        return { x: box.left + 20, y: box.top + 10 };
    }));
    for (const at of paragraphs) {
        await page.mouse.move(at.x, at.y);
        await settle(400);
        const spot = await page.evaluate(() => {
            const key = text => text.toLowerCase().replace(/[^a-z ]/gu, '').trim().replace(/s$/u, '');
            const regions = new Set([...document.querySelectorAll('.pd-wireframe .pd-region-name')].filter(one => one.checkVisibility({ visibilityProperty: true })).map(one => key(one.textContent)));
            const phrase = [...(CSS.highlights.get('pa-trace') ?? [])].map(one => {
                const range = new Range();
                range.setStart(one.startContainer, one.startOffset);
                range.setEnd(one.endContainer, one.endOffset);
                return range;
            }).find(range => regions.has(key(range.toString())));
            if (phrase === undefined) return null;
            const box = phrase.getBoundingClientRect();
            return { phrase: phrase.toString(), x: box.left + box.width / 2, y: box.top + box.height / 2 };
        });
        if (spot === null) continue;
        await page.mouse.click(spot.x, spot.y);
        await settle(700);
        const { lit, named } = await page.evaluate(phrase => {
            const key = text => text.toLowerCase().replace(/[^a-z ]/gu, '').trim().replace(/s$/u, '');
            return {
                lit: [...(CSS.highlights.get('pa-trace-figure') ?? [])].filter(range => {
                    const container = range.startContainer instanceof Element ? range.startContainer : range.startContainer.parentElement;
                    return container?.closest('.pd-wireframe .pd-region-name') !== null;
                }).map(range => range.toString()),
                named: [...document.querySelectorAll('.pd-wireframe .pd-region-name')].filter(one => key(one.textContent) === key(phrase)).length,
            };
        }, spot.phrase);
        await page.evaluate(() => document.querySelectorAll('.pd-trace-chip > .pd-interactive')[2]?.click());
        await settle(500);
        return { phrase: spot.phrase, lit, named };
    }
    return { phrase: null, lit: [], named: 0 };
};

const { browser, page } = await read('public-design/#books');
try {
    const key = text => text.toLowerCase().replace(/[^a-z ]/gu, '').trim().replace(/s$/u, '');
    const followed = await follows(page);
    check('a press on a phrase that names a region lights the name of that region in every wireframe', followed.phrase !== null && followed.named > 0 && followed.lit.length === followed.named && followed.lit.every(one => key(one) === key(followed.phrase)), { phrase: followed.phrase, lit: followed.lit.length, named: followed.named });

    await page.click('.pd-illustrator-bar > .pd-file-tab[aria-pressed="true"]');
    await settle(600);
    const all = await counted(page);
    const first = await opened(page);
    const round = [first];
    for (let step = 0; step < all; step += 1) {
        await press(page, 'ArrowRight', 500);
        round.push(await opened(page));
    }
    check('after a click on a tab of the Illustrator the right arrow goes through every tab and comes back round to the first', all > 1 && new Set(round.slice(0, all)).size === all && round[all] === first, round);
    await press(page, 'ArrowLeft', 500);
    const last = await opened(page);
    check('the left arrow goes from the first tab back round to the last', last === round[all - 1], { first, last });
    await press(page, 'ArrowRight', 500);

    const drawn = await page.evaluate(() => document.querySelector('.pa-page.pa-open .pd-diagram[id]:has(.pd-caption)')?.id ?? null);
    if (drawn !== null) await show(page, drawn);
    const held = await opened(page);
    await page.evaluate(id => document.getElementById(id)?.querySelector('.pd-caption')?.click(), drawn);
    await settle(900);
    const pressed = await opened(page);
    check('a click on a diagram in the page leaves the Illustrator on its tab', drawn !== null && held !== null && held !== 'abstraction.txt' && pressed === held, { held, pressed });

    await arrive(page, `${library}public-design/#designs`);
    await page.evaluate(() => scrollTo(0, 0));
    await settle(400);
    await pointAt(page, '.pa-page.pa-open .pd-paragraph');
    const own = await page.evaluate(() => new Promise(done => {
        const frame = document.createElement('iframe');
        frame.srcdoc = '<body style="height: 4000px"></body>';
        frame.onload = () => done(true);
        document.body.append(frame);
    }));
    const inside = page.frames().at(-1);
    await inside.evaluate(() => focus());
    await press(page, 'ArrowDown', 500);
    const browsers = await inside.evaluate(() => scrollY);
    await page.evaluate(() => document.querySelector('body > iframe').remove());
    await page.evaluate(() => scrollTo(0, 0));
    await press(page, 'ArrowDown', 500);
    const once = await standing(page);
    check('the down arrow scrolls the page by the step of the browser', own && browsers > 0 && once.scrolled === browsers, { browsers, once });
    await page.keyboard.down('ArrowDown');
    for (let repeat = 0; repeat < 5; repeat += 1) await page.keyboard.down('ArrowDown');
    await page.keyboard.up('ArrowDown');
    await settle(700);
    const repeated = await standing(page);
    check('and it goes on scrolling while it is held', repeated.scrolled === once.scrolled + 6 * browsers, { once, repeated });
    await press(page, 'ArrowUp', 500);
    const up = await standing(page);
    check('the up arrow scrolls the page back by one step', up.scrolled === repeated.scrolled - browsers, { repeated, up });

    const view = page.viewport();
    await page.setViewport({ ...view, height: 480 });
    await page.evaluate(() => scrollTo(0, 0));
    await settle(600);
    let turned = 0;
    for (const tabs = await counted(page); turned < tabs && await opened(page) !== 'abstraction.txt'; turned += 1) await press(page, 'ArrowRight', 600);
    await page.mouse.click(...await pointAt(page, '.pd-illustrator .pd-drawn.pa-shown .pd-plates > .pd-plate .pd-head'));
    await settle(700);
    await page.evaluate(() => {
        document.querySelector('.pd-illustrator .pd-drawn.pa-shown .pd-plates').scrollTop = 200;
        scrollTo(0, 0);
    });
    await settle(300);
    const resting = { tab: await opened(page), ...await standing(page) };
    await press(page, 'ArrowDown', 500);
    const over = { tab: await opened(page), ...await standing(page) };
    await pointAt(page, '.pa-page.pa-open .pd-paragraph');
    await press(page, 'ArrowDown', 500);
    const outside = { tab: await opened(page), ...await standing(page) };
    check('after a click in the Illustrator the down arrow still scrolls the page, with the pointer over the Illustrator and back over the page, and the Illustrator stays where it was', resting.tab === 'abstraction.txt' && resting.pane > 0 && over.scrolled === browsers && outside.scrolled === 2 * browsers && [over, outside].every(({ tab, pane }) => tab === resting.tab && pane === resting.pane), { resting, over, outside });
    for (; turned > 0; turned -= 1) await press(page, 'ArrowLeft', 600);
    await page.setViewport(view);
    await settle(600);

    await arrive(page, `${library}public-design/#books`);
    await pointAt(page, '.pa-page.pa-open .pa-slide .pd-figure');
    const began = { tab: await opened(page), ...await standing(page) };
    await pointAt(page, '.pd-illustrator');
    await press(page, 'ArrowRight');
    const tabbed = { tab: await opened(page), ...await standing(page) };
    await press(page, 'ArrowLeft');
    await pointAt(page, '.pa-page.pa-open .pa-slide .pd-figure');
    await press(page, 'ArrowRight');
    const slid = { tab: await opened(page), ...await standing(page) };
    check('with no click, the right arrow goes to the next tab while the pointer is over the Illustrator, and to the next slide while it is over the Presentation', tabbed.tab !== began.tab && tabbed.slide === began.slide && slid.tab === began.tab && slid.slide !== began.slide, { began, tabbed, slid });
    await pointAt(page, '.pd-section-catalogue');
    await press(page, 'ArrowLeft');
    const aside = await standing(page);
    check('over neither of them it turns the Presentation that is on the screen', aside.slide === began.slide, aside);

    await page.evaluate(() => document.querySelector('.pd-illustrator-bar button').focus());
    let presses = 0;
    while (presses < 40 && await page.evaluate(() => document.activeElement.tagName) !== 'IFRAME') {
        await page.keyboard.press('Tab');
        presses += 1;
    }
    const inDesign = await standing(page);
    await pointAt(page, '.pa-page.pa-open .pa-slide .pd-figure', 4);
    await press(page, 'ArrowRight');
    const turnedBack = await standing(page);
    await page.setViewport({ ...view, height: 480 });
    await settle(600);
    await press(page, 'ArrowDown', 500);
    const scrolledBack = await standing(page);
    await page.setViewport(view);
    check('after the focus was inside a design, the arrows act on the page again as soon as the pointer is over the page', inDesign.focus === 'IFRAME' && turnedBack.slide !== inDesign.slide && scrolledBack.scrolled === browsers, { inDesign, turnedBack, scrolledBack });

    await arrive(page, `${library}public-design/#templates`);
    const alone = await counted(page);
    await press(page, 'ArrowRight', 1500);
    const right = await page.evaluate(() => location.hash);
    await press(page, 'ArrowLeft', 1500);
    const left = await page.evaluate(() => location.hash);
    check('with one tab the arrows keep to the Illustrator and never leave the chapter', alone === 1 && right === '#templates' && left === '#templates', { tabs: alone, right, left });

    await arrive(page, `${library}public-design/#books`);
    const where = () => page.evaluate(() => ({
        address: location.hash,
        place: window.openPlace(),
        entries: history.length,
        chapter: document.querySelector('.pa-page.pa-open .pd-title')?.id ?? null,
        slide: [...document.querySelectorAll('.pa-page.pa-open .pa-slide')].find(slide => slide.checkVisibility({ visibilityProperty: true }))?.querySelector('.pd-heading').id ?? null,
    }));
    const choose = async (selector, wait = 1500) => {
        await page.evaluate(selector => [...document.querySelectorAll(selector)].findLast(element => element.checkVisibility({ visibilityProperty: true })).click(), selector);
        await settle(wait);
        return where();
    };
    const start = await where();
    await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(tab => tab.textContent.includes('abstraction')).click());
    await settle(700);
    const chosen = [
        start,
        await choose('.pa-page.pa-open .pa-shown > .pd-presentation-bar .pd-mark > a'),
        await choose('.pd-section-catalogue > .pd-catalogue-entry a'),
        await choose('.pd-illustrator .pd-drawn.pa-shown .pd-plates > .pd-plate'),
    ];
    check('at every slide, section and figure that a reader opens, the address names the chapter', new Set(chosen.map(({ slide }) => slide)).size === chosen.length && chosen.every(({ address, chapter }) => address === '#books' && chapter === 'books'), chosen);
    check('and the history of the browser gains no entry', chosen.every(({ entries }) => entries === start.entries), chosen.map(({ entries }) => entries));
    const other = await choose('nav .pa-table-of-contents a[href$="#designs"]', 3000);
    await page.goBack();
    await settle(3000);
    const resumed = await where();
    check('the back arrow of the browser goes to the chapter before, and it opens at its beginning', other.address === '#designs' && other.entries === start.entries + 1 && resumed.address === '#books' && resumed.slide === start.slide && resumed.place === '#books', { other, resumed });
    await choose('.pa-page.pa-open .pa-shown > .pd-presentation-bar .pd-mark > a');
    const again = await choose('nav .pa-table-of-contents a[href$="#books"]');
    check('a click on the name of the open chapter in Contents shows its beginning', again.slide === start.slide && again.place === '#books', again);
    await followLink(page, '#books--book');
    await settle(1500);
    const before = await where();
    await reload(page);
    const fresh = await where();
    check('after a refresh the chapter is at its beginning', before.slide !== start.slide && fresh.slide === start.slide && fresh.address === '#books', { before, fresh });

    await arrive(page, `${library}public-reference-manual/#on-books`);
    await arrive(page, `${library}public-design/#books--book`);
    const linked = await where();
    check('a link from another book to a figure opens the slide of that figure, and then the address names the chapter', linked.slide === before.slide && linked.address === '#books' && linked.place === '#books--book', linked);
    await followLink(page, '#no-chapter-has-this');
    await settle(1500);
    const unknown = await where();
    check('an address that no chapter has shows the cover and stays as it is', unknown.address === '#no-chapter-has-this' && unknown.chapter === 'public-design', unknown);

    await arrive(page, `${library}public-design/#books`);
    await page.evaluate(() => {
        const held = JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}');
        held.$Turning = { $look: 0, _persist: true, $pid: '$Turning', hash: '#the-page' };
        held.$Whereabouts = { $look: 0, _persist: true, $pid: '$Whereabouts', address: `${location.pathname}#the-page`, spot: 'the-page' };
        localStorage.setItem('$Chemistry.hydration', JSON.stringify(held));
    });
    await reload(page);
    const restarted = await where();
    await press(page, 'ArrowRight', 1500);
    const moved = await where();
    const stored = await page.evaluate(() => localStorage.getItem('$Chemistry.hydration') ?? '');
    check('a turn that the browser had stored when a tab was closed stops no slide, and after that the browser stores no place inside a chapter', restarted.slide === start.slide && moved.slide !== start.slide && !/Turning|Whereabouts|the-page/u.test(stored) && !stored.includes(moved.place), { restarted, moved, stored: Object.keys(JSON.parse(stored || '{}')) });

    await arrive(page, `${library}public-design/#books`);
    const opening = new Promise(done => browser.once('targetcreated', done));
    await page.click('.pd-illustrator-bar .pd-pop-out');
    const popped = await (await opening).page();
    await popped.waitForSelector('.pd-book.pa-popped-out', { timeout: 60000 });
    await settle(1800);
    const alongside = { before: await opened(popped) };
    await press(popped, 'ArrowRight');
    Object.assign(alongside, { after: await opened(popped), address: await popped.evaluate(() => location.hash) });
    check('in a popped-out Illustrator the right arrow goes to the next tab, and the section behind it stays', alongside.before !== alongside.after && alongside.address === '#books', alongside);
    await popped.close();
    await page.bringToFront();

    await page.evaluate(() => { location.hash = '#templates'; });
    await settle(1500);
    const kept = [];
    for (const place of ['.pd-book', '.pa-page.pa-open', '.pd-illustrator-bar']) {
        const button = await page.evaluate(place => {
            const seen = [...document.querySelectorAll(`${place} button`)].map(button => {
                const { left, top, width, height } = button.getBoundingClientRect();
                return { button, x: left + width / 2, y: top + height / 2, name: button.getAttribute('aria-label') ?? button.textContent };
            }).find(({ button, x, y }) => button.contains(document.elementFromPoint(x, y)));
            return seen === undefined ? null : { x: seen.x, y: seen.y, name: seen.name };
        }, place);
        if (button === null) continue;
        await page.mouse.move(button.x, button.y);
        await settle(200);
        await page.mouse.down();
        await page.mouse.move(4, 4, { steps: 8 });
        await page.mouse.up();
        await settle(1500);
        kept.push([button.name, await page.evaluate(() => location.hash)]);
        await page.evaluate(() => { location.hash = '#templates'; });
        await settle(800);
    }
    check('a press on a button that is let go in the margin of the window leaves the address as it was', kept.length > 1 && kept.every(([, address]) => address === '#templates'), kept);
    await page.mouse.click(4, 4);
    await settle(1500);
    const returned = await page.evaluate(() => location.hash);
    check('a click in the left margin of the window still goes back', returned === '#books', { returned });
    await arrive(page, `${library}public-design/`);
    await page.evaluate(() => { window.unloaded = false; });
    await followLink(page, '#books');
    await settle(3000);
    await page.mouse.click(4, 4);
    await settle(3000);
    const covered = await page.evaluate(() => ({ address: location.hash, chapter: document.querySelector('.pa-page.pa-open .pd-title')?.id ?? null, loaded: window.unloaded !== false }));
    check('and from the first chapter it goes back to the cover, and the page is not loaded again', covered.address === '' && covered.chapter === 'public-design' && !covered.loaded, covered);

    const print = await printed();
    const elsewhere = new Set();
    page.on('request', request => { if (/^(?:https?|wss?):/u.test(request.url()) && !request.url().startsWith(print.address)) elsewhere.add(new URL(request.url()).host); });
    try {
        await arrive(page, `${print.address}public-design/#books`);
        await arrival(page);
        const typefaces = await page.evaluate(() => [...document.fonts].filter(({ family, status }) => family.includes('Mono') && status !== 'unloaded').map(({ family, weight, status }) => `${family} ${weight} ${status}`));
        const [paragraph, figure] = await page.evaluate(() => ['.pd-paragraph.pa-margin', '.pd-figure.pa-margin'].map(kind => {
            const writing = [...document.querySelectorAll(`.pa-page.pa-open ${kind}`)].find(one => one.checkVisibility({ visibilityProperty: true }) && one.textContent.length > 80);
            return writing.querySelector('.pd-canonical-interactive').getAttribute('aria-label').replace('a note on ', '');
        }));
        await seed(page, { notes: 1, kept: { [paragraph]: [['highlight', '4 24']], [figure]: [['bookmark', ''], ['fold', '']] } });
        const whole = seen => seen.highlights === 1 && seen.bookmarks === 1 && seen.folds === 1 && seen.notes === 1;
        await arrival(page);
        const again = await shown(page);
        check('a printed page that opens at a chapter shows the highlight, the bookmark, the fold and the note that a person made there before', whole(again), again);
        await page.evaluate(() => { location.hash = ''; });
        await settle(600);
        await reload(page);
        await page.evaluate(() => document.querySelector('.pd-front a').click());
        await arrival(page);
        const turned = await shown(page);
        check('and it shows them when that chapter opens from the cover', whole(turned), turned);

        const unstyled = {};
        for (const book of print.books) {
            await page.goto(`${print.address}${book}/`, { waitUntil: 'domcontentloaded' });
            await page.waitForFunction(() => document.querySelector('.pd-book') !== null && document.querySelector('link[data-prerendered]') === null, { timeout: 60000 });
            await settle(300);
            const names = await bare(page);
            if (names.length > 0) unstyled[book] = names;
        }
        check('every printed book keeps its styles when the app takes the page over from the print', print.books.length > 0 && Object.keys(unstyled).length === 0, { books: print.books.length, unstyled });
        check('and no printed book asks another server for anything, its typefaces and its sketches included', elsewhere.size === 0 && typefaces.length > 0 && typefaces.every(one => one.endsWith(' loaded')), { elsewhere: [...elsewhere], typefaces });
    } catch (error) {
        check('each printed page loads and shows the place in its address', false, error.message);
    } finally {
        await print.close();
    }
} finally {
    await browser.close();
    report();
}
