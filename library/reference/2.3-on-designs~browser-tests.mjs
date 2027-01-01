import { photograph, promises, read, settle } from './2.4.8-on-tests~reader.mjs';

const width = 1540;
const height = 884;
const { browser, page } = await read('public-design/#books', { width, height });
const { check, report } = promises('the devices');

try {
    await page.waitForFunction(() => (document.querySelector('.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark > a')?.getBoundingClientRect().width ?? 0) > 0, { timeout: 20000 });
    const marks = await page.evaluate(() => [...document.querySelectorAll('.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark')].map(mark => {
        const link = mark.querySelector('a');
        const drawn = getComputedStyle(link, '::before');
        const room = link.getBoundingClientRect();
        return { name: link.textContent.trim(), device: [...mark.classList].find(name => name.startsWith('pd-mark-'))?.slice(8) ?? '', width: Math.round(parseFloat(drawn.width)), height: Math.round(parseFloat(drawn.height)), room: `${Math.round(room.width)} by ${Math.round(room.height)}` };
    }));
    const shaped = Object.fromEntries(marks.filter(mark => mark.device !== '').map(mark => [mark.device, mark]));
    const squares = marks.filter(mark => mark.device === '');
    check('the mark of a slide that bears the mark of a device has the shape of that device, every other mark is a square, and every mark takes the same room',
        Object.keys(shaped).sort().join() === 'desktop,phone,tablet' && squares.length > 0 && squares.every(mark => mark.width === mark.height)
        && shaped.desktop.width > shaped.desktop.height && shaped.tablet.height > shaped.tablet.width && shaped.phone.height > shaped.phone.width && shaped.phone.width < shaped.tablet.width
        && new Set(marks.map(mark => mark.room)).size === 1,
        marks.map(mark => `${mark.name}: ${mark.device || 'a square'}, ${mark.width} by ${mark.height}`));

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
    const other = await page.evaluate(() => [...document.querySelector('.pd-screen-preview .pd-caption').childNodes].filter(node => !(node instanceof Element && node.matches('.pd-interactive, .pd-interactives'))).map(node => node.textContent).join('').trim());
    check('another design of the chapter stands on a screen of its own, as wide as the phone, and not in a tab', other !== '' && Math.abs(screen.left - phone.left) < 2 && Math.abs(screen.right - phone.right) < 2 && !(await page.evaluate(name => [...document.querySelectorAll('.pd-illustrator-bar .pd-file-tab')].some(one => one.textContent.includes(`${name}.html`)), other)), { other, screen, phone });
    await page.evaluate(() => document.querySelector('.pd-screen-preview .pd-open').click());
    const opened = await browser.waitForTarget(target => target.url().includes(`${other}.html`), { timeout: 10000 }).catch(() => undefined);
    check('and a press on it opens that design', other !== '' && opened !== undefined, [other, opened?.url()]);
    await (await opened?.page())?.close();
    await photograph(page, 'devices-viewer', { x: previews.illustrator.left, width: previews.illustrator.right - previews.illustrator.left });

    const opening = new Promise(done => browser.once('targetcreated', done));
    await page.evaluate(() => document.querySelector('.pd-illustrator-bar .pd-pop-out').click());
    const popped = await (await opening).page();
    await popped.setViewport({ width, height });
    await popped.waitForSelector('.pd-book.pa-popped-out .pd-viewer .pd-stage', { timeout: 60000 });
    await settle(1000);
    for (const [index, device] of ['phone', 'tablet', 'desktop'].entries()) {
        await popped.keyboard.press(String(index + 1));
        await popped.waitForSelector(`.pd-book.pa-${device}-device .pd-viewer .pd-stage .pd-device`, { timeout: 20000 });
        await settle(2000);
        const seen = await popped.evaluate(() => {
            const stage = document.querySelector('.pd-viewer .pd-stage').getBoundingClientRect();
            const { top, bottom, left, right } = document.querySelector('.pd-viewer .pd-stage .pd-device').getBoundingClientRect();
            return { top, bottom, left, right, stage: { top: stage.top, bottom: stage.bottom } };
        });
        check(`popped out, the ${device} is centred in its stage with equal room above and below`, Math.abs((seen.top - seen.stage.top) - (seen.stage.bottom - seen.bottom)) < 2 && seen.top - seen.stage.top >= 24 && seen.bottom <= height, seen);
    }

    await popped.evaluate(() => {
        history.pushState(null, '', location.pathname);
        dispatchEvent(new PopStateEvent('popstate'));
    });
    await settle(1500);
    await popped.evaluate(() => document.querySelector('a.pd-board').click());
    await settle(2500);
    const reading = await popped.evaluate(() => ({ at: location.hash, popped: document.querySelector('.pd-book').classList.contains('pa-popped-out'), page: Math.round(document.querySelector('.pa-page.pa-open')?.getBoundingClientRect().width ?? 0), navigator: Math.round(document.querySelector('.pa-content-catalogue')?.getBoundingClientRect().width ?? 0) }));
    check('the Illustrator is popped out for one chapter only: back at the cover, a press on it opens the first chapter to read, in its three regions', reading.at === '#books' && !reading.popped && reading.page > 300 && reading.navigator > 100, reading);
} finally {
    report();
    await browser.close();
}
