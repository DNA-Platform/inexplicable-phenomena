import { photograph, promises, read, settle } from './o2-the-tests-of-this-book~reader.mjs';

const width = 1540;
const height = 884;
const { browser, page } = await read('public-designs/#books', { width, height });
const { check, report } = promises('the devices');

try {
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
    check('the desktop and the tablet stand whole on the first screen', [desktop, tablet].every(one => one.bottom <= height), previews);
    check('another design of the chapter stands on a screen of its own, as wide as the phone, and not in a tab', Math.abs(screen.left - phone.left) < 2 && Math.abs(screen.right - phone.right) < 2 && !(await page.evaluate(() => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].some(one => one.textContent.includes('interactives')))), { screen, phone });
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
