import * as sample from './2.4.8-on-tests~sample-book.ts';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, type ElementType, type ReactElement } from 'react';
import { Presentation } from './1.10-on-presentations~code.tsx';
import { Design, DesktopMark, PhoneMark, Preview, TabletMark, Viewer } from './2.3-on-designs~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { journey } from './3.1-on-journeys~code.tsx';

const book = [
    sample.chapter('Talk', 'The writing above.',
        sample.section('Devices', sample.is(Presentation),
            sample.section('All', 'Every device.'),
            sample.section('Desktop', sample.is(DesktopMark), 'The desktop.'),
            sample.section('Tablet', sample.is(TabletMark), 'The tablet.'),
            sample.section('Phone', sample.is(PhoneMark), 'The phone.')),
        createElement(Listing, { key: 'listing' }),
        sample.file('one', '.txt', 'the first file')),
    sample.chapter('Time', 'The hours.'),
];

describe('the head of a Presentation on devices', () => {
    it('has the mark of the device on the mark of each slide that bears one, and no other mark has a device [see: Presentation:marks, DesktopMark]', async () => {
        const page = await sample.openBook(Design, book);
        const marks = page.all('.pa-presentation.pa-shown > .pd-presentation-bar .pd-mark');
        assert.deepEqual(marks.map(({ classList }) => [...classList].filter(name => name.startsWith('pd-mark-'))), [[], ['pd-mark-desktop'], ['pd-mark-tablet'], ['pd-mark-phone']]);
    });
});

describe('a design in a figure', () => {
    it('is the design of that name on the device of the figure, and waits to load until the figure is on the screen [see: Preview:write]', async () => {
        const preview = (identifier: string, more: { device?: string } = {}): ReactElement => createElement(Preview as ElementType, { key: 'preview', identifier, ...more }, 'The caption');
        const page = await sample.openBook(Design, [sample.chapter('Talk', 'The writing above.',
            sample.section('Devices', sample.is(Presentation),
                sample.section('Lamp', preview('lamp')),
                sample.section('Desktop', preview('design', { device: 'desktop' })),
                sample.section('Tablet', preview('design', { device: 'tablet' })),
                sample.section('Phone', preview('design', { device: 'phone' }))),
            sample.file('design', '.html', '/design.html'),
            sample.file('lamp', '.html', '/lamp.html'))]);
        const frames = page.all('.pd-preview-figure iframe');
        assert.deepEqual(frames.map(frame => frame.getAttribute('src')), ['/lamp.html?device=desktop', '/design.html?device=desktop', '/design.html?device=tablet', '/design.html?device=phone']);
        assert.deepEqual(frames.map(frame => frame.getAttribute('loading')), ['lazy', 'lazy', 'lazy', 'lazy']);
    });
});

describe('the designs of a chapter in the Illustrator', () => {
    it('stand in one order: the first on a desktop, a tablet and a phone, and then every other design [see: Viewer:write, Viewer:screens]', async () => {
        const page = await sample.openBook(Design, [sample.chapter('Talk', 'The writing above.',
            createElement(Viewer, { key: 'viewer' }),
            ...['design', 'lamp', 'bell'].map(name => sample.file(name, '.html', `/${name}.html`)))]);
        assert.deepEqual(page.all('.pd-viewer .pd-preview').map(preview => `${preview.querySelector('.pd-caption')!.firstChild!.textContent} ${preview.querySelector('iframe')!.getAttribute('src')}`), [
            'desktop /design.html?device=desktop',
            'tablet /design.html?device=tablet',
            'phone /design.html?device=phone',
            'lamp /lamp.html?device=screen',
            'bell /bell.html?device=screen',
        ]);
    });

    it('open in a tab of the browser with a click: the first on the device that is clicked, and any other on a desktop [see: Viewer:screen, On Designs:openDesign]', async () => {
        const page = await sample.openBook(Design, [sample.chapter('Talk', 'The writing above.',
            createElement(Viewer, { key: 'viewer' }),
            sample.file('design', '.html', '/design.html'),
            sample.file('lamp', '.html', '/lamp.html'))]);
        const opened: unknown[] = [];
        Object.assign(globalThis, { open: (address: string) => { opened.push(address); } });
        await page.click('.pd-viewer .pd-screen-preview .pd-open');
        await page.click('.pd-viewer .pd-preview.pd-phone .pd-open');
        assert.deepEqual(opened, ['/lamp.html?device=desktop', '/design.html?device=phone']);
    });
});

describe('the Illustrator of a design in a window of its own', () => {
    it('is popped out for one chapter only: from the cover, a click opens the first chapter in its three regions [see: Book:popOut, Book:reopen, Book:popIn]', async () => {
        const page = await sample.openBook(Design, book);
        journey.opening = ['/a-book/#time', 'one.txt', '0'].join('\n');
        await page.click(page.interactive('Time', 'nav .pa-table-of-contents'));
        assert.ok(page.element('.pd-book').matches('.pa-popped-out.pa-phone-device'));
        history.pushState(null, '', '/a-book/');
        await page.back();
        await page.click(page.interactive('Talk', 'nav .pa-table-of-contents'));
        assert.ok(!page.element('.pd-book').matches('.pa-popped-out'));
        assert.ok(page.element('.pd-book').matches('.pa-editing'));
        assert.ok(page.words('.pa-page.pa-open > .pd-paragraph')[0].startsWith('The writing above.'));
    });
});
