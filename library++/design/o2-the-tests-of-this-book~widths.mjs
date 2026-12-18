import { arrive, photograph, promises, read, settle, workbench } from './o2-the-tests-of-this-book~reader.mjs';

const { check, report } = promises('the widths');

const measure = page => page.evaluate(() => {
    const box = element => {
        if (element === null || element === undefined) return null;
        const { left, top, right, bottom, width } = element.getBoundingClientRect();
        return { left, top, right, bottom, width };
    };
    const open = document.querySelector('.pa-page.pa-open');
    const paragraph = open.querySelector('.pd-paragraph.pa-margin');
    const column = [...open.querySelectorAll('.pd-paragraph-interactives, .pd-figure-interactives')].map(one => one.getBoundingClientRect().right);
    const drawings = [...open.querySelectorAll('.pd-drawing')].map(drawing => {
        const band = drawing.getBoundingClientRect().right;
        return Math.max(...[...drawing.querySelectorAll('.pd-art')].map(art => {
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
        drawn: [...new Set([...open.querySelectorAll('.pd-drawing .pd-art')].map(art => getComputedStyle(art).fontSize))],
        drawingsOver: drawings.filter(over => over > 0.5).length,
        drawings: drawings.length,
    };
});

for (const [width, height] of [[1536, 864], [1280, 800], [1024, 768], [820, 1180], [390, 844]]) {
    const { browser, page } = await read('public-designs/#books', { width, height });
    try {
        const seen = await measure(page);
        check(`at ${width} nothing scrolls sideways`, seen.scrolls === width, { scrolls: seen.scrolls });
        if (width > 1200) check(`at ${width}, a laptop, the drawings keep their 12 pixels`, seen.drawn.join() === '12px', seen.drawn);
        if (width <= 1200 || width === 1536) check(`at ${width} every drawing stands whole in its band`, seen.drawings > 0 && seen.drawingsOver === 0, { drawings: seen.drawings, over: seen.drawingsOver });
        check(`at ${width} the page is never wider than the book`, seen.paragraph.width <= 656, { words: seen.paragraph.width });
        if (width === 1536) {
            const laptop = [seen.navigator.right, seen.paragraph.left - seen.navigator.right, seen.paragraph.width, seen.dark.left - seen.paragraph.right, seen.dark.width].map(Math.round);
            check('the laptop is the book: 240 of Navigator, 56 of white, 656 of words, 56 of white, 496 of Illustrator', laptop.join(' ') === '240 56 656 56 496', laptop);
            await page.setViewport({ width: 1540, height: 884 });
            await arrive(page, `${workbench}/design/1.1-books~design.html?device=desktop`);
            await settle(800);
            const designed = await measure(page.frames().find(frame => frame.url().includes('?frame')));
            check('and it is the design\'s laptop, region for region', ['navigator', 'head', 'paragraph', 'dark'].every(region => Math.abs(designed[region].left - seen[region].left) < 1 && Math.abs(designed[region].width - seen[region].width) < 1), { design: designed.paragraph, library: seen.paragraph });
            await page.setViewport({ width, height });
            await arrive(page, `${workbench}/public-designs/#books`);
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
report();
