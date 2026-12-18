import { arrive, photograph, promises, read, settle, workbench } from './o2-the-tests-of-this-book~reader.mjs';

const width = 1540;
const height = 884;
const { browser, page } = await read('public-designs/#books', { width, height });
const { check, report } = promises('the devices');

try {
    for (const device of ['desktop', 'tablet', 'phone']) {
        for (const previewing of [false, true]) {
            await arrive(page, `${workbench}/design/1.1-books~design.html?device=${device}`);
            if (previewing) {
                await page.evaluate(() => document.querySelector('.pd-preview-button').click());
                await settle(1200);
            }
            const seen = await page.evaluate(() => {
                const frame = document.querySelector('.pd-stage iframe');
                const stage = document.querySelector('.pd-stage').getBoundingClientRect();
                const box = frame.getBoundingClientRect();
                const scale = box.width / frame.offsetWidth;
                const bezel = (Number.parseFloat(getComputedStyle(frame).boxShadow.match(/0px 0px 0px (\d+(?:\.\d+)?)px/u)?.[1] ?? 0)) * scale;
                return { top: box.top - bezel, bottom: box.bottom + bezel, left: box.left - bezel, right: box.right + bezel, stage: { top: stage.top, left: stage.left, right: stage.right, bottom: stage.bottom } };
            });
            const named = `${device}${previewing ? ', previewed,' : ''}`;
            if (previewing && device === 'desktop') {
                check('the desktop previewed fills the window', seen.top <= 0.5 && Math.abs(seen.bottom - height) < 1, seen);
                continue;
            }
            check(`the ${named} stands whole inside the window`, seen.top >= 0 && seen.bottom <= height && seen.left >= seen.stage.left && seen.right <= seen.stage.right, seen);
            if (!previewing) check(`the ${named} is centred on the window, with room above and below`, Math.abs(seen.top - (height - seen.bottom)) < 2 && seen.top - seen.stage.top >= 24, { above: seen.top, below: height - seen.bottom });
            if (!previewing) await photograph(page, `devices-stage-${device}`);
        }
    }

    await arrive(page, `${workbench}/public-designs/#books`);
    await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].find(one => one.textContent.includes('design.html'))?.click());
    await settle(2500);
    const previews = await page.evaluate(() => {
        const illustrator = document.querySelector('.pd-illustrator').getBoundingClientRect();
        const frames = Object.fromEntries([...document.querySelectorAll('.pd-viewer .pd-preview')].map(one => {
            const { top, bottom, left, right } = one.querySelector('.pd-frame').getBoundingClientRect();
            return [[...one.classList].find(name => name !== 'pd-preview').replace('pd-', '').replace('-preview', ''), { top, bottom, left, right }];
        }));
        return { illustrator: { top: illustrator.top, bottom: illustrator.bottom, left: illustrator.left, right: illustrator.right }, frames };
    });
    const { desktop, tablet, phone, screen } = previews.frames;
    check('in the Illustrator the three devices all stand inside the window', [desktop, tablet, phone].every(one => one.bottom <= height && one.left >= previews.illustrator.left && one.right <= previews.illustrator.right), previews);
    check('the tablet and the phone stand side by side beneath the desktop', Math.abs(tablet.top - phone.top) < 4 && tablet.top > desktop.bottom && phone.left > tablet.right, previews.frames);
    check('another design of the chapter stands on a screen beneath the phone, as wide as the phone, and not in a tab', screen.top > phone.bottom && Math.abs(screen.left - phone.left) < 2 && Math.abs(screen.right - phone.right) < 2 && screen.bottom <= height && !(await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].some(one => one.textContent.includes('interactives')))), { screen, phone });
    const pressed = new Promise(done => browser.once('targetcreated', done));
    await page.evaluate(() => document.querySelector('.pd-screen-preview .pd-open').click());
    const opened = await pressed;
    check('and a press on it opens that design', opened.url().includes('interactives.html'), opened.url());
    await (await opened.page())?.close();
    await photograph(page, 'devices-viewer', { x: previews.illustrator.left, width: previews.illustrator.right - previews.illustrator.left });

    const opening = new Promise(done => browser.once('targetcreated', done));
    await page.evaluate(() => document.querySelector('.pd-illustrator-bar .pd-pop-out').click());
    const popped = await (await opening).page();
    await popped.setViewport({ width, height });
    await settle(5000);
    for (const [index, device] of ['phone', 'tablet', 'desktop'].entries()) {
        await popped.keyboard.press(String(index + 1));
        await settle(2000);
        const seen = await popped.evaluate(() => {
            const stage = document.querySelector('.pd-viewer .pd-stage').getBoundingClientRect();
            const { top, bottom, left, right } = document.querySelector('.pd-viewer .pd-stage .pd-device').getBoundingClientRect();
            return { top, bottom, left, right, stage: { top: stage.top, bottom: stage.bottom } };
        });
        check(`popped out, the ${device} is centred in its stage with equal room above and below`, Math.abs((seen.top - seen.stage.top) - (seen.stage.bottom - seen.bottom)) < 2 && seen.top - seen.stage.top >= 24 && seen.bottom <= height, seen);
    }
} finally {
    report();
    await browser.close();
}
