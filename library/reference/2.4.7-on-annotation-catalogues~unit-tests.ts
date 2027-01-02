import * as sample from './2.4.8-on-tests~sample-book.ts';
import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { Figure } from '@dna-platform/public';
import { Presentation } from './1.10-on-presentations~code.tsx';
import { Book } from './2-on-books~code.tsx';
import { Diagram } from './2.3.3-on-abstractions~code.tsx';
import type { SimulatedPage } from './2.4.8-on-tests~simulated-page.ts';

const opened = '.pa-page.pa-open';
const catalogue = 'nav .pd-annotation-catalogue';
const figures = ['figure Map', '', 'class River', '  the water of the map'].join('\n');
const talk = [
    sample.chapter('Talk', 'The writing above.',
        sample.section('Regions', createElement(Diagram, { key: 'map', name: 'Map' } as never, 'The map'), 'The regions of a page.'),
        sample.section('Margins', createElement(Figure, { key: 'rivers', identifier: 'rivers', type: '.txt' } as never), 'The margins of a page.'),
        sample.file('abstraction', '.txt', figures), sample.file('rivers', '.txt', 'the rivers')),
    sample.chapter('Time', 'The hours.'),
];
const paragraph = (page: SimulatedPage, words: string): Element => page.seen(`${opened} .pd-paragraph`).find(({ textContent }) => textContent.startsWith(words))!;
const figure = (page: SimulatedPage, at: number): Element => page.all(`${opened} .pd-figure.pa-margin`)[at];
const bookmark = (page: SimulatedPage, at: number): Promise<void> => page.click(figure(page, at).querySelector('.pd-bookmark-interactive')!);
const note = async (page: SimulatedPage, words: string, text: string): Promise<void> => {
    await page.click(paragraph(page, words).querySelector('.pd-canonical-interactive')!);
    await page.write(text);
    await page.press('Escape');
};
const rows = (page: SimulatedPage): string[] => page.seen(`${catalogue} .pd-catalogue-entry`).map(row => `${/pd-catalogue-(bookmark|highlight|note)/u.exec(row.className)![1]} ${row.querySelector('.pd-interactive:nth-child(2)')!.getAttribute('aria-label')}`);
const marked = (page: SimulatedPage): string[] => rows(page).filter((_, at) => page.seen(`${catalogue} .pd-catalogue-entry`)[at].classList.contains('pa-here'));
const turn = (page: SimulatedPage, name: string): Promise<void> => page.click(page.interactive(name, catalogue));
const remove = (page: SimulatedPage, at: number): Promise<void> => page.click(page.seen(`${catalogue} .pd-catalogue-entry > .pd-interactive:first-child`)[at]);

describe('the annotations in the Navigator', () => {
    let page: SimulatedPage;
    beforeEach(async () => { page = await sample.openBook(Book, talk); });

    it('are the bookmarks first, then every highlight and note, in the order of the book [see: AnnotationCatalogue:entries]', async () => {
        await note(page, 'The margins', 'A thought');
        await page.select(paragraph(page, 'The writing'), 'writing');
        await bookmark(page, 1);
        await bookmark(page, 0);
        assert.deepEqual(rows(page), ['bookmark Map', 'bookmark Margins', 'highlight writing', 'note A thought']);
    });

    it('have a bookmark by the name of its figure, or by the name of its section where the figure has none [see: On Annotation Catalogues:shortName]', async () => {
        await bookmark(page, 0);
        assert.deepEqual(rows(page), ['bookmark Map']);
        await bookmark(page, 0);
        await bookmark(page, 1);
        assert.deepEqual(rows(page), ['bookmark Margins']);
    });

    it('have whole words for a highlight that starts and ends inside a word [see: On Annotation Catalogues:wholeWords]', async () => {
        await page.select(paragraph(page, 'The regions'), 'gions of a pa');
        assert.deepEqual(rows(page), ['highlight regions of a page.']);
    });

    it('go away from the list and from the page with a click on their square, and the others stay [see: AnnotationCatalogue:remove]', async () => {
        await bookmark(page, 0);
        await bookmark(page, 1);
        await page.select(paragraph(page, 'The writing'), 'writing');
        await note(page, 'The margins', 'A thought');
        await remove(page, 3);
        assert.deepEqual(rows(page), ['bookmark Map', 'bookmark Margins', 'highlight writing']);
        assert.notEqual(paragraph(page, 'The margins').querySelector<HTMLElement>('.pd-canonical-interactive')!.dataset.state, 'written');
        await remove(page, 2);
        await remove(page, 0);
        assert.deepEqual(rows(page), ['bookmark Margins']);
        assert.deepEqual(page.highlighted('pa-highlight'), []);
        assert.deepEqual([0, 1].map(at => figure(page, at).querySelector('.pd-bookmark-interactive')!.getAttribute('aria-pressed')), ['false', 'true']);
    });
});

describe('a click on an annotation', () => {
    it('shows its section and unfolds it, where the section is folded and another one is shown [see: Book:visit, Book:approach]', async () => {
        const page = await sample.openBook(Book, [sample.chapter('Talk', 'The writing above.',
            sample.section('Plan', sample.is(Presentation),
                sample.section('Regions', 'The regions of a page.'),
                sample.section('Margins', 'The margins of a page.')))]);
        await page.press('ArrowRight');
        await page.select(paragraph(page, 'The margins'), 'margins of');
        await page.click(`${opened} .pa-slide.pa-open .pd-fold-interactive`);
        await page.press('ArrowLeft');
        assert.deepEqual(['The regions', 'The margins'].map(words => paragraph(page, words) !== undefined), [true, false]);
        await page.press('ArrowRight');
        assert.equal(paragraph(page, 'The margins'), undefined);
        await page.press('ArrowLeft');
        await page.click(page.interactive('margins of', catalogue));
        assert.deepEqual(['The regions', 'The margins'].map(words => paragraph(page, words) !== undefined), [false, true]);
    });
});

describe('the arrows of the annotations', () => {
    const paragraphs = ['The writing', 'The regions', 'The margins'];
    let page: SimulatedPage;
    const scroll = async (...tops: number[]): Promise<void> => {
        for (const [at, top] of tops.entries()) page.place(`[id="${paragraph(page, paragraphs[at]).id}"]`, 300, top, 600, 40);
        document.body.dispatchEvent(new Event('wheel', { bubbles: true }));
        dispatchEvent(new Event('scroll'));
        await page.wait(50);
    };
    beforeEach(async () => {
        page = await sample.openBook(Book, talk);
        for (const words of paragraphs) await note(page, words, words);
    });

    it('have no row to start from where no annotated writing is on the screen, and both can be clicked [see: AnnotationCatalogue:locate]', async () => {
        await scroll(2000, 2200, 2400);
        assert.deepEqual(marked(page), []);
        assert.ok(page.seen(`${catalogue} .pd-catalogue-head .pd-turns button`).every(arrow => !(arrow as HTMLButtonElement).disabled));
    });

    it('go round, from the last annotation to the first and back [see: AnnotationCatalogue:turn]', async () => {
        await page.click(page.interactive('The margins', catalogue));
        assert.deepEqual(marked(page), ['note The margins']);
        await turn(page, 'The next annotation');
        assert.deepEqual(marked(page), ['note The writing']);
        await turn(page, 'The annotation before');
        assert.deepEqual(marked(page), ['note The margins']);
    });

    it('start from the place of the page where no row is marked: the next annotation is the first one under it, and the one before is the last one above it [see: AnnotationCatalogue:turn]', async () => {
        await scroll(-900, 1200, 2000);
        await turn(page, 'The next annotation');
        assert.deepEqual(marked(page), ['note The regions']);
        await scroll(-900, 1200, 2000);
        await turn(page, 'The annotation before');
        assert.deepEqual(marked(page), ['note The writing']);
    });
});
