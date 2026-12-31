import { photograph, promises, read, settle } from './2.4.8-on-tests~reader.mjs';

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
report();
