import * as sample from './2.4.8-on-tests~sample-book.ts';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { Book } from './2-on-books~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import type { SimulatedPage } from './2.4.8-on-tests~simulated-page.ts';

const table = 'nav .pa-table-of-contents';
const divider = 'nav .pd-divider';
const annotations = 'nav .pd-annotation-catalogue';
const files = [createElement(Listing, { key: 'listing' }), sample.file('one', '.txt', 'the first file'), sample.file('two', '.txt', 'the second file')];

describe('the Navigator with annotations in it', () => {
    const talk = [
        sample.chapter('Talk', 'The writing above.', sample.section('Regions', 'The regions of a page.'), sample.section('Margins', 'The margins of a page.')),
        sample.chapter('Time', 'The hours.'),
    ];
    const boxes = {
        [divider]: { left: 0, top: 596, width: 240, height: 9 },
        'nav :has(> .pd-divider)': { left: 0, top: 0, width: 240, height: 800 },
    };
    const paragraph = (page: SimulatedPage, words: string): Element => page.seen('.pa-page.pa-open .pd-paragraph').find(({ textContent }) => textContent.startsWith(words))!;
    const annotated = async (...given: [string, string][]): Promise<SimulatedPage> => {
        const page = await sample.openBook(Book, talk, { boxes });
        for (const [words, selected] of given) await page.select(paragraph(page, words), selected);
        return page;
    };
    const both: [string, string][] = [['The margins', 'margins'], ['The regions', 'regions'], ['The writing', 'above']];
    const shares = (page: SimulatedPage): string => (page.element('nav :has(> .pd-divider)') as HTMLElement).style.getPropertyValue('--split');
    const isSwapped = (page: SimulatedPage): boolean => page.element('nav :has(> .pd-divider)').hasAttribute('data-swapped');
    const triangles = (page: SimulatedPage): (string | undefined)[] => page.seen('nav .pd-swap-interactive').map(element => (element as HTMLElement).dataset.state);
    const groups = (page: SimulatedPage): string[] => page.seen(`${annotations} .pd-catalogue-group > .pd-interactive`).map(({ firstChild }) => firstChild!.textContent!);
    const rows = (page: SimulatedPage): string[] => page.seen(`${annotations} .pd-catalogue-entry > .pd-interactive:nth-child(2)`).map(element => element.getAttribute('aria-label')!);

    it('has a divider and a triangle on each side of it, and a Navigator with no annotations has neither [see: ContentCatalogue:.pd-divider, PartNavigation:write]', async () => {
        const page = await annotated();
        assert.deepEqual([page.seen(divider).length, triangles(page)], [0, []]);
        await page.select(paragraph(page, 'The regions'), 'regions');
        assert.deepEqual([page.seen(divider).length, triangles(page)], [1, ['down', 'up']]);
    });

    it('shares its height where a reader drags the divider, also after the page is loaded again [see: ContentCatalogue:drag, ContentCatalogue:drop, Arrangement:split]', async () => {
        const page = await annotated(...both);
        assert.equal(shares(page), '');
        await page.down(divider);
        page.place(divider, 0, 399, 240, 9);
        await page.pointAt(divider);
        assert.equal(shares(page), '0.5');
        await page.up(divider);
        const again = await sample.openAgain(Book, talk, { boxes });
        assert.equal(shares(again), '0.5');
    });

    it('moves the divider by one row with the up and down arrow keys [see: ContentCatalogue:nudge]', async () => {
        const page = await annotated(...both);
        await page.focus(divider);
        await page.press('ArrowUp');
        assert.equal(Number(shares(page)), (596 - 22) / 800);
        await page.press('ArrowDown');
        assert.equal(Number(shares(page)), (596 + 22) / 800);
    });

    it('puts the annotations on top with the triangle of the contents, turns both triangles, and the divider stays [see: ContentCatalogue:swap]', async () => {
        const page = await annotated(...both);
        await page.click(page.interactive('Move the contents down', 'nav'));
        assert.deepEqual([isSwapped(page), triangles(page), Number(shares(page))], [true, ['up', 'down'], 596 / 800]);
    });

    it('has them there after the page is loaded again, and the triangle of the annotations puts them back [see: Arrangement:swapped]', async () => {
        await (async () => { const page = await annotated(...both); await page.click(page.interactive('Move the contents down', 'nav')); })();
        const again = await sample.openAgain(Book, talk, { boxes });
        assert.equal(isSwapped(again), true);
        await again.click(again.interactive('Move the annotations down', 'nav'));
        assert.deepEqual([isSwapped(again), triangles(again), Number(shares(again))], [false, ['down', 'up'], 596 / 800]);
    });

    it('has each annotation under the name of its section, in the order of the chapter [see: AnnotationCatalogue:entries]', async () => {
        const page = await annotated(...both);
        assert.deepEqual([groups(page), rows(page)], [['Talk', 'Regions', 'Margins'], ['above.', 'regions', 'margins']]);
    });

    it('closes a section with a click on its name, and a step to an annotation in it opens it again [see: ContentCatalogue:fold, AnnotationCatalogue:visit]', async () => {
        const page = await annotated(...both);
        await page.click(page.interactive('Close Regions', annotations));
        assert.deepEqual([groups(page), rows(page)], [['Talk', 'Regions', 'Margins'], ['above.', 'margins']]);
        for (let step = 0; step < 3 && rows(page).length === 2; step += 1) await page.click(page.interactive('The next annotation', annotations));
        assert.deepEqual(rows(page), ['above.', 'regions', 'margins']);
    });
});

describe('the Table of Contents in the Navigator', () => {
    const parts = [
        sample.part('Writing', sample.chapter('Words', 'The words.'), sample.chapter('Lines', 'The lines.'),
            sample.part('Tools', sample.chapter('Pens', 'The pens.', ...files), sample.chapter('Inks', 'The inks.'))),
        sample.part('Places', sample.chapter('Rooms', 'The rooms.')),
        sample.part('Times', sample.chapter('Days', 'The days.')),
    ];
    const openParts = (page: SimulatedPage): string[] => page.seen(`${table} .pd-fold`).filter(fold => fold.querySelector('.pd-toggle')?.getAttribute('aria-expanded') === 'true').map(({ textContent }) => textContent.trim());
    const markedParts = (page: SimulatedPage): string[] => page.words(`${table} .pd-section.pa-open > a > .pd-fold`);
    const toggleOf = (page: SimulatedPage, name: string): Element => page.seen(`${table} :is(.pd-fold, .pd-folder)`).find(({ textContent }) => textContent.trim().startsWith(name))!.querySelector('.pd-toggle')!;
    const entry = (page: SimulatedPage, name: string): Element => page.interactive(name, table);

    it('has the Appendix beside the Chapters and not inside them [see: ContentCatalogue:parts]', async () => {
        const page = await sample.openBook(Book, [sample.chapter('Talk', 'The talk.'), sample.part('Appendix', sample.chapter('Files', 'The files.'))]);
        const sections = page.all(`${table} .pd-section`);
        assert.deepEqual(sections.map(section => section.querySelector('.pd-heading')!.textContent.trim()), ['Chapters', 'Appendix']);
        assert.ok(!sections[0].contains(sections[1]));
        assert.deepEqual(page.words(`${table} .pd-section:first-of-type .pd-paragraph`), ['Talk']);
    });

    it('has the part of the chapter open, with the parts around it, and every other part closed [see: Fold:standing]', async () => {
        assert.deepEqual(openParts(await sample.openBook(Book, parts)), ['Writing']);
        assert.deepEqual(openParts(await sample.openBook(Book, parts, { address: '/a-book/#pens' })), ['Writing', 'Tools']);
    });

    it('has a part that a reader opened still open after a turn to another chapter of the same part [see: Book:turn]', async () => {
        const page = await sample.openBook(Book, parts);
        await page.click(toggleOf(page, 'Places'));
        assert.deepEqual(openParts(page), ['Writing', 'Places']);
        await page.click(entry(page, 'Lines'));
        assert.deepEqual(openParts(page), ['Writing', 'Places']);
    });

    it('closes every other part when a reader turns to a chapter of another one, and marks that part alone [see: Book:turn, ContentCatalogue:mark]', async () => {
        const page = await sample.openBook(Book, parts);
        await page.click(toggleOf(page, 'Times'));
        await page.click(toggleOf(page, 'Places'));
        assert.deepEqual(markedParts(page), ['Writing']);
        await page.click(entry(page, 'Rooms'));
        assert.deepEqual([openParts(page), markedParts(page)], [['Places'], ['Places']]);
    });

    it('marks the open chapter alone, also in a part inside a part [see: Branch:defines]', async () => {
        const page = await sample.openBook(Book, parts, { address: '/a-book/#pens' });
        assert.deepEqual(page.words(`${table} .pd-paragraph.pa-open`).map(words => words.split(' ')[0]), ['Pens']);
        await page.click(entry(page, 'Inks'));
        assert.deepEqual(page.words(`${table} .pd-paragraph.pa-open`), ['Inks']);
    });

    it('has the files of a chapter closed until a click on its arrow, and a second click closes them [see: Branch:style, Toggle:press]', async () => {
        const page = await sample.openBook(Book, parts, { address: '/a-book/#pens' });
        assert.deepEqual(page.words(`${table} .pd-leaf`), []);
        await page.click(toggleOf(page, 'Pens'));
        assert.deepEqual(page.words(`${table} .pd-leaf`), ['one.txt', 'two.txt']);
        await page.click(toggleOf(page, 'Pens'));
        assert.deepEqual(page.words(`${table} .pd-leaf`), []);
    });
});
