import * as sample from './2.4.8-on-tests~sample-book.ts';
import { before, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, type ElementType, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { $ } from '@dna-platform/chemistry';
import { Presentation } from './1.10-on-presentations~code.tsx';
import { Book } from './2-on-books~code.tsx';
import { $Wireframe, Plan, planDevice, planRegion, sliding, Wireframe } from './2.3.2-on-wireframes~code.tsx';
import type { Place, SimulatedPage } from './2.4.8-on-tests~simulated-page.ts';

const plan: Plan = {
    title: 'The Three Regions',
    devices: {
        desktop: { caption: 'three columns', ratio: 1.75 },
        tablet: { caption: 'two columns', ratio: 0.7 },
        phone: { caption: 'one column', ratio: 0.5 },
    },
    regions: [
        {
            name: 'Navigator',
            kind: 'navigator',
            says: 'the navigator',
            parts: [{ name: 'Contents', kind: 'contents', lines: 5 }, { name: 'Annotations', kind: 'annotations', lines: 3 }],
            boxes: { desktop: [3, 5, 17, 90], tablet: [4, 3, 24, 94] },
        },
        {
            name: 'Page',
            kind: 'page',
            says: 'the page',
            lines: 14,
            boxes: { desktop: [22, 5, 44, 90], tablet: [30, 3, 66, 58], phone: [5, 4, 90, 60] },
        },
        {
            name: 'Illustrator',
            kind: 'illustrator',
            says: 'the illustrator',
            parts: [{ name: 'Tabs', kind: 'tabs', marks: 2 }],
            boxes: { desktop: [68, 5, 29, 90], phone: [5, 68, 90, 28], 'desktop slid': [22, 5, 75, 90] },
        },
    ],
};

describe('a name of a plan is a region or a part of a region', () => {
    it('finds the region of that name [see: planRegion:region.name === name]', () => {
        assert.equal(planRegion(plan, 'Page')?.name, 'Page');
    });

    it('finds the region that has the part of that name [see: planRegion:part.name === name]', () => {
        assert.equal(planRegion(plan, 'Annotations')?.name, 'Navigator');
        assert.equal(planRegion(plan, 'Tabs')?.name, 'Illustrator');
    });

    it('finds nothing for no name and for a name that the plan does not have [see: planRegion]', () => {
        assert.equal(planRegion(plan, ''), undefined);
        assert.equal(planRegion(plan, 'Footer'), undefined);
    });
});

describe('a wireframe shows a device on which its lit region has a place', () => {
    it('shows the device that was asked for when nothing is lit [see: planDevice:region === undefined]', () => {
        assert.equal(planDevice(plan, 'phone', ''), 'phone');
    });

    it('shows the first device when none was asked for, or one that the plan does not have [see: planDevice:devices.includes]', () => {
        assert.equal(planDevice(plan, '', ''), 'desktop');
        assert.equal(planDevice(plan, 'watch', 'Page'), 'desktop');
    });

    it('shows the device that was asked for when the lit region has a place on it [see: planDevice:const fits]', () => {
        assert.equal(planDevice(plan, 'tablet', 'Navigator'), 'tablet');
        assert.equal(planDevice(plan, 'phone', 'Tabs'), 'phone');
    });

    it('shows the first device that has the lit region when the device that was asked for does not [see: planDevice:devices.find(fits)]', () => {
        assert.equal(planDevice(plan, 'phone', 'Navigator'), 'desktop');
        assert.equal(planDevice(plan, 'phone', 'Contents'), 'desktop');
        assert.equal(planDevice(plan, 'tablet', 'Illustrator'), 'desktop');
    });
});

describe('a wireframe with a device in its markup', () => {
    class $PlannedWireframe extends $Wireframe {
        override get plan(): Plan { return plan; }
    }
    const PlannedWireframe = $($PlannedWireframe);
    const frame = (device: string): { device?: string; regions: string[]; boxes: string[] } => {
        const drawn = renderToString(createElement(PlannedWireframe, { device } as never));
        return {
            device: /data-device="([^"]*)"/u.exec(drawn)?.[1],
            regions: [...drawn.matchAll(/data-region="([^"]*)"/gu)].map(([, name]) => name),
            boxes: [...drawn.matchAll(/left:([\d.]+)%;top:([\d.]+)%;width:([\d.]+)%;height:([\d.]+)%/gu)].map(([, ...box]) => box.join(' ')),
        };
    };

    it('shows the regions that have a place on that device, each at its place [see: Wireframe:region]', () => {
        assert.deepEqual(frame('desktop'), { device: 'desktop', regions: ['Navigator', 'Page', 'Illustrator'], boxes: ['3 5 17 90', '22 5 44 90', '68 5 29 90'] });
        assert.deepEqual(frame('tablet'), { device: 'tablet', regions: ['Navigator', 'Page'], boxes: ['4 3 24 94', '30 3 66 58'] });
        assert.deepEqual(frame('phone'), { device: 'phone', regions: ['Page', 'Illustrator'], boxes: ['5 4 90 60', '5 68 90 28'] });
    });
});

describe('a region slides on a device that has a second place for it', () => {
    it('slides on the desktop and on no other device [see: sliding]', () => {
        assert.equal(sliding(plan, 'desktop'), true);
        assert.equal(sliding(plan, 'tablet'), false);
        assert.equal(sliding(plan, 'phone'), false);
    });
});

const drawnPlan: Plan = {
    ...plan,
    devices: { ...plan.devices, tablet: { ...plan.devices.tablet, media: '(min-width: 641px) and (max-width: 1200px)' }, phone: { ...plan.devices.phone, media: '(max-width: 640px)' } },
    regions: plan.regions.map(region => region.name === 'Page' ? { ...region, covered: true } : region),
};
const regions = sample.file('regions', '.json', JSON.stringify(drawnPlan));
const wireframe = (more: object = {}): ReactElement => createElement(Wireframe as ElementType, { key: 'wireframe', identifier: 'regions', type: '.json', ...more });
const frames = (place: Place = {}): Promise<SimulatedPage> => sample.openBook(Book, [
    sample.chapter('Talk',
        'The writing above.',
        sample.section('Design', sample.is(Presentation),
            sample.section('Regions', wireframe(), 'The [Navigator](/a-book/#talk-design-columns) has the [Contents](/a-book/#talk-design-entries).'),
            sample.section('Columns', wireframe({ lit: 'Navigator' }), 'The Navigator.'),
            sample.section('Entries', wireframe({ lit: 'Contents' }), 'The Contents.'),
            sample.section('Plates', wireframe({ lit: 'Illustrator', slid: true }), 'The Illustrator.')),
        regions),
], place);
const figure = '.pa-page.pa-open .pd-wireframe';
const shownFrame = (page: SimulatedPage): Element => page.seen(figure)[0];
const inFrame = (page: SimulatedPage, selector: string): Element[] => [...shownFrame(page).querySelectorAll(selector)];
const named = (element: Element): string => element.getAttribute('data-region') ?? element.getAttribute('data-part') ?? '';
const litIn = (page: SimulatedPage): string[] => inFrame(page, '.pd-lit').map(named);
const captions = (page: SimulatedPage): (string | null)[] => inFrame(page, '.pd-caption > [aria-hidden="false"]').map(({ textContent }) => textContent);
const chosen = (page: SimulatedPage): string[] => inFrame(page, '.pd-region-name[aria-pressed="true"]').map(({ textContent }) => textContent);
const regionName = (page: SimulatedPage, name: string): Element => inFrame(page, `[data-region="${name}"] > .pd-region-name`).map(element => element.querySelector('a') ?? element)[0];
const partName = (page: SimulatedPage, name: string): Element => inFrame(page, `[data-part="${name}"] a`)[0];
const shownSection = (page: SimulatedPage): string => shownFrame(page).closest('.pd-section')!.querySelector('.pd-heading')!.id;

describe('a wireframe that no other wireframe of the plan leads from', () => {
    let page: SimulatedPage;
    beforeEach(async () => { page = await sample.openBook(Book, [sample.chapter('Talk', wireframe(), regions)]); });

    it('has the caption of one device and marks no region, and its head has no button [see: Wireframe:write]', () => {
        assert.deepEqual(litIn(page), []);
        assert.deepEqual(chosen(page), []);
        assert.deepEqual(captions(page), ['three columns']);
        assert.equal(inFrame(page, '.pd-wireframe-head button').length, 0);
    });

    it('marks a region with a click and shows its caption in place, and a second click returns both [see: Wireframe:press]', async () => {
        await page.click(regionName(page, 'Navigator'));
        assert.deepEqual(chosen(page), ['Navigator']);
        assert.deepEqual(captions(page), ['the navigator']);
        assert.equal(page.address, '/a-book/#talk');
        await page.click(regionName(page, 'Navigator'));
        assert.deepEqual(captions(page), ['three columns']);
    });

    it('marks a region with Enter and with Space [see: Wireframe:key]', async () => {
        await page.focus(regionName(page, 'Page'));
        await page.press('Enter');
        assert.deepEqual(chosen(page), ['Page']);
        await page.press(' ');
        assert.deepEqual(chosen(page), []);
    });
});

describe('the wireframes of one plan in the sections of a Presentation', () => {
    let page: SimulatedPage;
    beforeEach(async () => { page = await frames(); });

    it('draw every part of every region, and each lights the one region or part that its markup names [see: Wireframe:region]', async () => {
        assert.deepEqual(litIn(page), []);
        assert.deepEqual(inFrame(page, '.pd-part').map(named), ['Contents', 'Annotations', 'Tabs']);
        assert.deepEqual(page.all(figure).map(each => [...each.querySelectorAll('.pd-lit')].map(named)), [[], ['Navigator'], ['Contents'], ['Illustrator']]);
    });

    it('lead from a region and from a part to the section whose wireframe lights it [see: Wireframe:address, Wireframe:sectionReference]', async () => {
        await page.click(regionName(page, 'Navigator'));
        assert.equal(shownSection(page), 'talk-design-columns');
        assert.deepEqual(litIn(page), ['Navigator']);
        await page.click(partName(page, 'Contents'));
        assert.equal(shownSection(page), 'talk-design-entries');
        assert.deepEqual(litIn(page), ['Contents']);
    });

    it('have a link on each name that another one lights and on no other, in the order of the figure for the Tab key [see: Wireframe:places]', () => {
        const controls = inFrame(page, '.pd-frame :is(a[href], [role="button"])');
        assert.deepEqual(controls.map(({ textContent }) => textContent), ['Navigator', 'Contents', 'Page', 'Illustrator']);
        assert.deepEqual(controls.map(control => control.getAttribute('href')?.replace(/^[^#]*/u, '')), ['#talk-design-columns', '#talk-design-entries', undefined, '#talk-design-plates']);
        for (const control of controls) assert.ok((control as HTMLElement).tabIndex === 0);
    });

    it('follow a link with Space as with a click, and leave Enter to the browser [see: Wireframe:key]', async () => {
        const link = regionName(page, 'Navigator');
        assert.ok(link.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })));
        assert.equal(shownSection(page), 'talk-design-regions');
        await page.focus(link);
        await page.press(' ');
        assert.equal(shownSection(page), 'talk-design-columns');
    });

    it('leave a click with Ctrl and the menu of a link to the browser [see: Book:click]', async () => {
        const link = regionName(page, 'Navigator');
        let isPrevented: boolean | undefined;
        addEventListener('click', event => { isPrevented = event.defaultPrevented; event.preventDefault(); }, { once: true });
        await page.click(link, { ctrlKey: true });
        assert.equal(isPrevented, false);
        assert.equal(shownSection(page), 'talk-design-regions');
        for (const each of inFrame(page, '.pd-frame a')) assert.ok(each.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })));
    });

    it('show a region at its second place where the markup slides it, over the region that it covers, and a click slides it back and again [see: Wireframe:press, On Wireframes:sliding]', async () => {
        await page.click(regionName(page, 'Illustrator'));
        const width = (): string => (inFrame(page, '[data-region="Illustrator"]')[0] as HTMLElement).style.width;
        const covered = (): string[] => inFrame(page, '.pd-covered').map(named);
        assert.deepEqual([width(), covered()], ['75%', ['Page']]);
        await page.click(regionName(page, 'Illustrator'));
        assert.deepEqual([width(), covered()], ['29%', []]);
        assert.equal(shownSection(page), 'talk-design-plates');
        await page.click(regionName(page, 'Illustrator'));
        assert.deepEqual([width(), covered()], ['75%', ['Page']]);
    });
});

describe('the name of a region in a figure and in the words', () => {
    const lit = (name: string): string[] => [...CSS.highlights.get(name) ?? []].map(range => range.startContainer.textContent!.trim());
    const marked = (page: SimulatedPage): string[] => page.all(`${figure} [data-lit]`).filter(element => shownFrame(page).contains(element)).map(named);
    let page: SimulatedPage;
    before(async () => { page = await frames(); });

    it('has a light in the words while the pointer is on it in the figure, which has none of its own [see: On Books:pa-lit-word]', async () => {
        await page.pointAt(regionName(page, 'Navigator'), 'Navigator');
        assert.ok(lit('pa-lit-word').includes('Navigator'));
        assert.deepEqual(lit('pa-lit-figure'), []);
        assert.deepEqual(marked(page), []);
    });

    it('lights its region, or its part, and nothing else in the figure while the pointer is on it in the words [see: On Books:data-lit]', async () => {
        await page.pointAt(regionName(page, 'Navigator'), 'Navigator');
        for (const name of ['Navigator', 'Contents']) {
            await page.pointAt(page.seen('.pa-page.pa-open .pd-section > .pd-paragraph a').find(({ textContent }) => textContent === name)!, name);
            assert.deepEqual(marked(page), [name]);
        }
        await page.pointAway();
        assert.deepEqual(marked(page), []);
    });

    it('changes nothing else in the figure and in the words while the pointer is on it [see: On Books:data-lit, On Books:pa-lit-word]', async () => {
        const markup = (): string[] => page.all('.pa-page.pa-open :is(.pd-wireframe, .pd-paragraph)').map(({ outerHTML }) => outerHTML.replace(/ data-(?:lit|passed)="[^"]*"/gu, ''));
        await page.pointAway();
        const before = markup();
        for (const element of [regionName(page, 'Navigator'), page.seen('.pa-page.pa-open .pd-section > .pd-paragraph a')[0]]) {
            await page.pointAt(element, 'Navigator');
            assert.ok(marked(page).length + lit('pa-lit-word').length > 0);
            assert.deepEqual(markup(), before);
        }
        await page.pointAway();
    });

    it('has no light where its region is the subject of the wireframe [see: On Books:pa-lit-figure]', async () => {
        await page.click(regionName(page, 'Navigator'));
        await page.pointAt(regionName(page, 'Navigator'), 'Navigator');
        assert.deepEqual(lit('pa-lit-figure'), []);
        await page.pointAway();
    });
});

describe('a wireframe with no device in its markup', () => {
    it('shows the device whose width the window has [see: Wireframe]', async () => {
        for (const [width, device] of [[1540, 'desktop'], [1024, 'tablet'], [390, 'phone']] as const) {
            const page = await frames({ width });
            assert.equal(page.element(`${figure} .pd-frame`).getAttribute('data-device'), device);
        }
    });
});
