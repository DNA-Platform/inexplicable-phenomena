import * as sample from './2.4.8-on-tests~sample-book.ts';
import { before, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { Book } from './2-on-books~code.tsx';
import { Listing, Unlisted } from './2.4.4-on-listings~code.tsx';
import type { SimulatedPage } from './2.4.8-on-tests~simulated-page.ts';

const catalogue = 'nav .pd-section-catalogue';
const resources = `${catalogue} > .pd-folder > .pd-toggle`;
const below = { '.pa-page .pd-section .pd-heading': { left: 300, top: 600, width: 600, height: 20 } };
const open = (address = '/a-book/#talk', place = {}): Promise<SimulatedPage> => sample.openBook(Book, [
    sample.chapter('Talk', 'The writing above.', ...['Regions', 'Margins', 'Notes'].map(name => sample.section(name, `The words of the ${name}.`))),
    sample.chapter('Time',
        sample.section('Days', sample.section('Mornings', 'Early.'), sample.section('Evenings', 'Late.')),
        sample.section('Years', 'Long.'),
        createElement(Listing, { key: 'listing' }),
        sample.file('hours', '.txt', 'the hours'),
        sample.file('sketch', '.html', '/a-book/sketch.html', Unlisted),
        sample.file('days', '.json', '{ "days": 7 }', Unlisted)),
    sample.chapter('Files', 'No sections.', sample.file('alone', '.txt', 'one file')),
], { address, boxes: below, ...place });

const rows = (page: SimulatedPage): string[] => page.all(`${catalogue} > .pd-catalogue-entry a, ${catalogue} > .pd-catalogue-group a`).map(({ textContent }) => textContent);
const marked = (page: SimulatedPage): string[] => page.words(`${catalogue} > .pa-here`);
const row = (page: SimulatedPage, name: string): Element => page.interactive(name, catalogue);
const turns = (page: SimulatedPage): (string | undefined)[] => page.all(`${catalogue} .pd-turns > *`).map(turn => (turn.matches('a') ? turn : turn.querySelector('a'))?.getAttribute('href')?.replace(/^[^#]*/u, ''));
const files = (page: SimulatedPage): string[] => page.words(`${catalogue} .pd-file`);
const tabs = (page: SimulatedPage, state = ''): string[] => page.words(`.pd-illustrator-bar > .pd-file-tab${state} .pd-tab-name`);
const inContents = (page: SimulatedPage, name: string): Element => page.interactive(name, 'nav .pa-table-of-contents');

describe('the sections of the open chapter', () => {
    let page: SimulatedPage;
    beforeEach(async () => { page = await open(); });

    it('stand in the order of the chapter, each by its name, under the name of the chapter, and none is marked at the top [see: SectionCatalogue:sections, SectionCatalogue:locate]', () => {
        assert.deepEqual(rows(page), ['Talk', 'Regions', 'Margins', 'Notes']);
        assert.match(row(page, 'Talk').getAttribute('href')!, /#talk$/u);
        assert.deepEqual(marked(page), []);
        assert.deepEqual(turns(page), [undefined, '#talk-regions']);
    });

    it('open with a click, which marks that row alone, and the address and the history keep the chapter [see: SectionCatalogue:turn, Book:go]', async () => {
        const entries = history.length;
        await page.click(row(page, 'Margins'));
        assert.deepEqual(marked(page), ['Margins']);
        assert.deepEqual(turns(page), ['#talk-regions', '#talk-notes']);
        assert.equal(page.address, '/a-book/#talk');
        assert.equal(history.length, entries);
    });

    it('keep the mark on the one that was clicked while its heading is at the top of the window, also when the next heading is near it [see: SectionCatalogue:locate]', async () => {
        const at = (top: number): { left: number; top: number; width: number; height: number } => ({ left: 300, top, width: 600, height: 20 });
        page = await open('/a-book/#talk', { boxes: { '[id="talk-regions"]': at(-650), '[id="talk-margins"]': at(20), '[id="talk-notes"]': at(280) } });
        await page.click(row(page, 'Margins'));
        assert.deepEqual(marked(page), ['Margins']);
        assert.deepEqual(turns(page), ['#talk-regions', '#talk-notes']);
        page.place('[id="talk-margins"]', 300, -40, 600, 20);
        window.dispatchEvent(new Event('scroll'));
        await page.wait(200);
        assert.deepEqual(marked(page), ['Notes']);
    });

    it('open one after the other with the arrows of the head [see: SectionCatalogue:pd-turns]', async () => {
        await page.click(row(page, 'Regions'));
        await page.click(row(page, '▷'));
        assert.deepEqual(marked(page), ['Margins']);
        await page.click(row(page, '◁'));
        assert.deepEqual(marked(page), ['Regions']);
    });

    it('are those of the next chapter after a turn, and each row is one link with no link inside it [see: SectionCatalogue:open]', async () => {
        await page.click(row(page, 'Notes'));
        await page.click(inContents(page, 'Time'));
        assert.deepEqual(rows(page), ['Time', 'Days', 'Mornings', 'Evenings', 'Years']);
        assert.deepEqual(marked(page), []);
        await page.click(row(page, 'Years'));
        for (const entry of page.all(`${catalogue} > .pd-catalogue-entry`)) assert.equal(entry.querySelectorAll('a').length, 1);
        assert.equal(page.all(`${catalogue} a a`).length, 0);
    });

    it('stand between the contents and the annotations [see: ContentCatalogue:.pd-catalogue-head]', async () => {
        await page.click('.pa-page.pa-open > .pd-paragraph [aria-label^="a note on"]');
        await page.write('A thought');
        await page.click('.pa-page.pa-open .pd-title');
        assert.deepEqual(page.words('nav .pd-parts .pd-label, nav .pd-catalogue-head .pd-label'), ['contents', 'sections', 'annotations']);
    });
});

describe('a chapter whose sections have sections inside them', () => {
    it('has both levels in the catalogue, and a section that has others stands as a group above them [see: SectionCatalogue:groups]', async () => {
        const page = await open('/a-book/#time');
        assert.deepEqual(page.words(`${catalogue} > .pd-catalogue-group`), ['Time', 'Days']);
        assert.deepEqual(page.words(`${catalogue} > .pd-catalogue-entry`), ['Mornings', 'Evenings', 'Years']);
    });
});

describe('the files of the open chapter', () => {
    let page: SimulatedPage;
    before(async () => { page = await open('/a-book/#time'); });

    it('are under a row named resources, which ends the catalogue, is closed and is in the order of the Tab key [see: SectionCatalogue:folder, SectionCatalogue:standing]', () => {
        const folder = page.element(`${catalogue} > .pd-folder`);
        assert.equal(page.element(catalogue).lastElementChild, folder);
        const toggle = page.element(resources);
        assert.equal(toggle.textContent.trim(), 'resources');
        assert.equal(toggle.getAttribute('aria-expanded'), 'false');
        assert.ok(toggle.matches('[role="button"][tabindex="0"]'));
        assert.deepEqual(files(page), []);
    });

    it('are shown by a click, in the order of the chapter, and closed by a second click [see: SectionCatalogue:resources, Toggle:press]', async () => {
        await page.click(resources);
        assert.deepEqual(files(page), ['hours.txt', 'sketch.html', 'days.json']);
        await page.click(resources);
        assert.deepEqual(files(page), []);
    });

    it('are a link where the file has an address of its own, and a button elsewhere [see: FileEntry:served, FileEntry:container]', () => {
        const entries = page.all(`${catalogue} .pd-file > a`);
        assert.deepEqual(entries.map(entry => entry.getAttribute('href')), [null, '/a-book/sketch.html', null]);
        assert.deepEqual(entries.map(entry => entry.getAttribute('role')), ['button', null, 'button']);
    });

    it('are not in the Illustrator when they are unlisted, until a click opens one in a tab of its own, which a click on another tab takes away [see: Unlisted, FileEntry:press, Illustrator:tabs]', async () => {
        assert.deepEqual(tabs(page), ['hours.txt']);
        await page.click(resources);
        await page.click(page.interactive('days.json', catalogue));
        assert.deepEqual(tabs(page), ['hours.txt', 'days.json']);
        assert.deepEqual(tabs(page, '[aria-pressed="true"]'), ['days.json']);
        assert.ok(page.words('.pd-illustrator .pd-drawn.pa-shown')[0].includes('7'));
        assert.equal(page.interactive('days.json', catalogue).getAttribute('aria-pressed'), 'true');
        assert.equal(page.address, '/a-book/#time');
        await page.click('.pd-illustrator-bar > .pd-file-tab');
        assert.deepEqual(tabs(page), ['hours.txt']);
    });
});

describe('a chapter with files and no sections', () => {
    it('has the row resources alone, with no head [see: SectionCatalogue:write]', async () => {
        const page = await open('/a-book/#files');
        assert.equal(page.element(catalogue).children.length, 1);
        assert.deepEqual(page.words(`${catalogue} .pd-toggle`), ['resources']);
        assert.deepEqual(page.words('nav .pd-parts .pd-label, nav .pd-catalogue-head .pd-label'), ['contents']);
    });
});

describe('a Table of Contents that is the page itself, as on a phone', () => {
    it('has no catalogue of sections [see: ContentCatalogue:.pd-section-catalogue]', async () => {
        const page = await open('/a-book/#contents', { width: 390, height: 844 });
        assert.deepEqual(page.seen('.pd-section-catalogue'), []);
        assert.ok(page.words('.pd-paragraph').some(words => words.includes('Talk')));
    });
});
