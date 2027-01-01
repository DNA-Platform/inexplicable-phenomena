import { arrive, library, photograph, promises, read, reload, settle } from './2.4.8-on-tests~reader.mjs';

const { check, report } = promises('the widths');

const measure = page => page.evaluate(() => {
    const box = element => {
        if (element === null || element === undefined) return null;
        const { left, top, right, bottom, width } = element.getBoundingClientRect();
        return { left, top, right, bottom, width };
    };
    const open = document.querySelector('.pa-page.pa-open');
    const paragraph = [...open.querySelectorAll('.pd-paragraph.pa-margin')].find(one => one.getClientRects().length > 0);
    const column = [...open.querySelectorAll('.pd-paragraph-interactives, .pd-figure-interactives')].map(one => one.getBoundingClientRect().right);
    const diagrams = [...open.querySelectorAll('.pd-diagram')].map(diagram => {
        const band = diagram.getBoundingClientRect().right;
        return Math.max(...[...diagram.querySelectorAll('.pd-art')].map(art => {
            const range = document.createRange();
            range.selectNodeContents(art);
            return Math.max(...[...range.getClientRects()].map(rect => rect.right));
        })) - band;
    });
    const navigator = document.querySelector('.pd-parts')?.closest('nav');
    return {
        window: innerWidth,
        scrolls: document.documentElement.scrollWidth,
        navigator: navigator === null || navigator.getClientRects().length === 0 ? null : box(navigator),
        head: box(document.querySelector('.pd-running-head')),
        headWords: box(document.querySelector('.pd-running-head .pd-book-title, .pd-running-head a')),
        paragraph: box(paragraph),
        illustrator: box(document.querySelector('.pd-illustrator')),
        chapterEnds: Math.max(...[...open.children].map(one => one.getBoundingClientRect().bottom)),
        column: Math.max(...column),
        dark: box(document.querySelector('.pd-illustrator-bar')),
        drawn: [...new Set([...open.querySelectorAll('.pd-diagram .pd-art')].map(art => getComputedStyle(art).fontSize))],
        diagramsOver: diagrams.filter(over => over > 0.5).length,
        diagrams: diagrams.length,
    };
});

for (const [width, height] of [[1536, 864], [1280, 800], [1024, 768], [820, 1180], [390, 844]]) {
    const { browser, page } = await read('public-design/#books', { width, height });
    try {
        const seen = await measure(page);
        check(`at ${width} nothing scrolls sideways`, seen.scrolls === width, { scrolls: seen.scrolls });
        if (width > 1200) check(`at ${width}, a laptop, the diagrams keep their 12 pixels`, seen.drawn.join() === '12px', seen.drawn);
        if (width <= 1200 || width === 1536) check(`at ${width} every diagram stands whole in its band`, seen.diagrams > 0 && seen.diagramsOver === 0, { diagrams: seen.diagrams, over: seen.diagramsOver });
        check(`at ${width} the page is never wider than the book`, seen.paragraph.width <= 656, { words: seen.paragraph.width });
        if (width === 1536) {
            const laptop = [seen.navigator.right, seen.paragraph.left - seen.navigator.right, seen.paragraph.width, seen.dark.left - seen.paragraph.right, seen.dark.width].map(Math.round);
            check('the laptop is the book: 240 of Navigator, 56 of white, 656 of words, 56 of white, 496 of Illustrator', laptop.join(' ') === '240 56 656 56 496', laptop);
        }
        check(`at ${width} the margin's Interactives stand inside the window`, seen.column <= width, { column: seen.column });
        if (width > 1200) check(`at ${width} the Illustrator stands beside the page`, seen.illustrator.left >= seen.paragraph.right, { illustrator: seen.illustrator.left, paragraph: seen.paragraph.right });
        if (width <= 1200 && width > 640) {
            check(`at ${width} the Navigator keeps its column and the page reads at least 500 pixels wide`, seen.navigator !== null && seen.navigator.right <= 200 && seen.paragraph.width >= 500, { navigator: seen.navigator?.right, paragraph: seen.paragraph.width });
            check(`at ${width} the Illustrator stands beneath the chapter, under the page`, seen.illustrator.top >= seen.chapterEnds - 1 && Math.abs(seen.illustrator.left - (seen.navigator?.right ?? 0)) < 20, { illustrator: seen.illustrator, chapterEnds: seen.chapterEnds });
        }
        if (width <= 640) {
            check('on a phone the Navigator is put away and the page keeps 12 pixels at the left and room for the column at the right', seen.navigator === null && Math.abs(seen.paragraph.left - 12) < 1 && width - seen.paragraph.right >= 30, { navigator: seen.navigator, paragraph: seen.paragraph });
            check('on a phone the running head stands near the top of the screen', seen.headWords.top < 40, { words: seen.headWords.top });
        }
        await photograph(page, `widths-${width}`);
    } finally {
        await browser.close();
    }
}
const watch = page => page.evaluate(() => {
    const strength = one => {
        if (one === null || one.getClientRects().length === 0 || one.getBoundingClientRect().height === 0) return 0;
        let opacity = 1;
        for (let at = one; at !== null; at = at.parentElement) opacity *= Number(getComputedStyle(at).opacity);
        return Math.round(opacity * 100);
    };
    const frames = [];
    const started = performance.now();
    const frame = () => {
        const front = document.querySelector('.pd-front');
        const box = front.getBoundingClientRect();
        const open = document.querySelector('.pd-book').classList.contains('pa-editing');
        const fades = !open || frames.some(one => one.fades.length > 0) ? [] : document.getAnimations().filter(one => one instanceof CSSTransition && one.transitionProperty === 'opacity' && one.effect.target.parentElement?.classList.contains('pd-book')).map(one => {
            const { delay, duration } = one.effect.getComputedTiming();
            return { cover: one.effect.target === front, delay, duration };
        });
        frames.push({
            open,
            cover: strength(front),
            stands: front.getClientRects().length === 0 ? null : [box.x, box.y, box.width, box.height].map(Math.round).join(' '),
            regions: ['.pd-book > .pd-running-head', '.pd-book > .pd-container:has(.pa-table-of-contents)', '.pd-book > .pd-container:has(> .pa-page.pa-open:not(.pa-cover))', '.pd-book > .pd-illustrator'].map(selector => strength(document.querySelector(selector))),
            fades,
        });
        const last = frames[frames.length - 1];
        if (last.open && last.cover === 0 && last.regions.filter(one => one === 100).length >= 3 && last.regions.every(one => one === 0 || one === 100)) window.opened = true;
        else if (performance.now() - started < 9000) requestAnimationFrame(frame);
        else window.opened = true;
    };
    window.opened = false;
    window.opening = frames;
    requestAnimationFrame(frame);
});

for (const [width, height] of [[1536, 770], [1024, 768], [390, 844]]) {
    const { browser, page } = await read('public-design/', { width, height });
    try {
        const stood = await page.evaluate(() => {
            const box = document.querySelector('.pd-front').getBoundingClientRect();
            return { place: [box.x, box.y, box.width, box.height].map(Math.round).join(' '), x: box.x + box.width / 2, y: box.y + box.height * 0.72 };
        });
        await watch(page);
        await settle(100);
        await page.mouse.click(stood.x, stood.y);
        await page.waitForFunction(() => window.opened === true, { timeout: 12000 }).catch(() => undefined);
        const frames = await page.evaluate(() => window.opening);
        const fades = frames.find(one => one.fades.length > 0)?.fades ?? [];
        const cover = fades.find(one => one.cover);
        const regions = fades.filter(one => !one.cover);
        const together = frames.filter(one => one.cover > 2 && one.regions.some(region => region > 2));
        const last = frames[frames.length - 1];
        check(`at ${width} a cover that is pressed has faded before its book begins to show, and is never on the screen with the Navigator, the chapter or the Illustrator`, cover !== undefined && regions.length > 0 && regions.every(one => one.delay >= cover.delay + cover.duration) && together.length === 0 && last.open && last.cover === 0 && last.regions.filter(one => one > 0).length >= 3 && last.regions.every(one => one === 0 || one === 100), { cover, regions: regions.length, together: together.length, last });
        check(`at ${width} the cover fades where it stood and does not move as it goes`, frames.every(one => one.stands === null || one.stands === stood.place), { stood: stood.place, moved: [...new Set(frames.map(one => one.stands).filter(one => one !== null && one !== stood.place))] });
        check(`at ${width} the running head, the Navigator, the chapter and the Illustrator arrive together, in one fade`, regions.length === (width <= 640 ? 3 : 4) && new Set(regions.map(one => `${one.delay} ${one.duration}`)).size === 1, regions);
    } finally {
        await browser.close();
    }
}

const wheel = async (page, { x, y }) => {
    await page.evaluate(() => scrollTo(0, 0));
    await page.mouse.move(x, y);
    for (let turns = 0; turns < 14; turns += 1) {
        await page.mouse.wheel({ deltaY: 700 });
        await settle(60);
    }
    await settle(400);
    return page.evaluate(() => Math.round(scrollY));
};
const middle = (page, selector) => page.evaluate(selector => {
    const { left, top, width, height } = [...document.querySelectorAll(selector)].find(one => one.getClientRects().length > 0).getBoundingClientRect();
    return { x: left + width / 2, y: Math.min(top + height / 2, innerHeight - 40) };
}, selector);

{
    const { browser, page } = await read('public-design/#books--book', { width: 1536, height: 620 });
    try {
        const moved = {};
        for (const address of ['public-design/#books--book', 'public-reference-manual/#on-books']) {
            await arrive(page, `${library}${address}`);
            moved[`${address} the Navigator`] = await wheel(page, await middle(page, 'nav.pd-container:has(.pa-table-of-contents)'));
            const tabs = await page.evaluate(() => document.querySelectorAll('.pd-illustrator-bar > .pd-file-tab').length);
            for (let at = 0; at < Math.min(tabs, 3); at += 1) {
                await page.evaluate(() => scrollTo(0, 0));
                await page.evaluate(at => document.querySelectorAll('.pd-illustrator-bar > .pd-file-tab')[at].click(), at);
                await settle(900);
                moved[`${address} the Illustrator, tab ${at + 1}`] = await wheel(page, await middle(page, '.pd-illustrator'));
            }
        }
        const read = await wheel(page, await middle(page, '.pa-page.pa-open .pd-paragraph'));
        check('on a laptop the wheel over the Navigator or the Illustrator never moves the Page, and over the Page it does', Object.keys(moved).length >= 6 && Object.values(moved).every(one => one === 0) && read > 0, { moved, read });
    } finally {
        await browser.close();
    }
}

for (const [width, height] of [[1024, 768], [390, 844]]) {
    const { browser, page } = await read('public-design/#books--book', { width, height });
    try {
        const held = await page.evaluate(() => [...document.querySelectorAll('.pd-book > .pd-container:has(.pa-table-of-contents), .pd-illustrator .pd-drawn.pa-shown :is(.pd-pane, .pd-plates, .pd-previews)')].map(one => getComputedStyle(one).overscrollBehaviorY));
        check(`at ${width} the panes hand a scroll on, as the device does`, held.length > 1 && held.every(one => one === 'auto'), held);
    } finally {
        await browser.close();
    }
}

{
    const { browser, page } = await read('public-design/#table-of-contents', { width: 390, height: 844 });
    try {
        await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
        await reload(page);
        const opened = [];
        for (const chapter of ['books', 'designs']) {
            await page.evaluate(() => { location.hash = '#table-of-contents'; });
            await page.waitForFunction(() => document.querySelector('.pa-table-of-contents').classList.contains('pa-open'), { timeout: 20000 });
            await settle(1200);
            await page.evaluate(chapter => {
                window.together = 0;
                const frame = () => {
                    const contents = document.querySelector('.pa-table-of-contents');
                    if (!contents.classList.contains('pa-open') && contents.getClientRects().length > 0) window.together += 1;
                    requestAnimationFrame(frame);
                };
                requestAnimationFrame(frame);
                location.hash = `#${chapter}`;
            }, chapter);
            await page.waitForFunction(() => !document.querySelector('.pa-table-of-contents').classList.contains('pa-open'), { timeout: 20000 });
            await settle(1500);
            opened.push(await page.evaluate(chapter => ({ chapter, scroll: Math.round(scrollY), together: window.together }), chapter));
        }
        check('on a phone a chapter opened from the contents opens at its title, and the contents are gone before it shows', opened.every(one => one.scroll === 0 && one.together === 0), opened);
    } finally {
        await browser.close();
    }
}

for (const [width, height] of [[1536, 864], [390, 844]]) {
    const { browser, page } = await read('public-reference-manual/#on-books', { width, height });
    try {
        if (width < 640) {
            await page.setViewport({ width, height, isMobile: true, hasTouch: true });
            await reload(page);
        }
        const bar = () => page.evaluate(() => {
            const bar = document.querySelector('.pd-illustrator-bar');
            return {
                height: Math.round(bar.getBoundingClientRect().height),
                inside: Math.max(...[...bar.children].map(one => one.getBoundingClientRect().right)) <= bar.getBoundingClientRect().right + 0.5,
                count: bar.querySelector('.pd-tab-count')?.textContent ?? '',
                tabs: [...bar.querySelectorAll(':scope > .pd-file-tab')].map(tab => {
                    const mark = tab.querySelector('.pd-mark').getBoundingClientRect();
                    const name = tab.lastElementChild;
                    const words = document.createRange();
                    words.selectNodeContents(name);
                    return {
                        open: tab.getAttribute('aria-pressed') === 'true',
                        marked: mark.width > 0 && mark.right <= tab.getBoundingClientRect().right,
                        cut: name.scrollWidth > name.clientWidth || words.getBoundingClientRect().width > name.getBoundingClientRect().width + 0.5,
                        ends: getComputedStyle(name).textOverflow,
                    };
                }),
            };
        });
        const bars = [];
        for (let at = 0; at < 3; at += 1) {
            await page.evaluate(at => document.querySelectorAll('.pd-illustrator-bar > .pd-file-tab')[at].click(), at);
            await settle(700);
            bars.push(await bar());
        }
        const [first] = bars;
        check(`at ${width} the tab that is open shows its whole name, the others end in an ellipsis, and the bar stays as it is`, bars.every(one => one.tabs.length === 3 && one.inside && one.height === first.height && one.count === first.count && one.tabs.every(tab => tab.marked && (tab.open ? !tab.cut : tab.ends === 'ellipsis'))), bars.map(one => `${one.height} ${one.inside} ${one.tabs.map(tab => `${tab.open ? 'open' : 'shut'} ${tab.marked ? '' : 'mark cut '}${tab.cut ? 'cut' : 'whole'} ${tab.ends}`).join(', ')}`));
    } finally {
        await browser.close();
    }
}
report();
