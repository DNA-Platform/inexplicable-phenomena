import * as sample from './2.4.8-on-tests~sample-book.ts';
import { before, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, type ReactElement } from 'react';
import { Figure, Heading, Paragraph, Section } from '@dna-platform/public';
import { Summary } from './1.9-on-summaries~code.tsx';
import { Presentation } from './1.10-on-presentations~code.tsx';
import { Book } from './2-on-books~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import type { SimulatedPage } from './2.4.8-on-tests~simulated-page.ts';

const figure = (name: string): ReactElement => createElement(Figure, { key: name, identifier: name, type: '.txt' } as never);
const summarized = (words: string): ReactElement => createElement(Paragraph, { key: words }, createElement(Summary), words);
const paragraph = (words: string): ReactElement => createElement(Paragraph, { key: words }, words);
const regions = createElement(Section, { key: 'regions' }, createElement(Heading, { key: 'heading' }, 'Regions'), paragraph('Above the map.'), figure('map'), paragraph('Below the map.'), paragraph('And below that.'));
const opened = '.pa-page.pa-open';
const kinds = (page: SimulatedPage, writing: string): string[] => page.all(`${opened} ${writing} > .pd-interactives > *`).map(({ classList }) => [...classList].find(name => name === 'pd-turns' || name.endsWith('-interactive') && !['pd-interactive', 'pd-shaped-interactive', 'pd-arrow-interactive'].includes(name))!.replace(/^pd-|-interactive$/gu, ''));
const press = (page: SimulatedPage, writing: string, name: string): Promise<void> => page.click(page.element(`${opened} ${writing} > .pd-interactives .pd-${name}-interactive`));
const state = (page: SimulatedPage, writing: string, name: string, attribute = 'aria-pressed'): string | null => page.element(`${opened} ${writing} > .pd-interactives .pd-${name}-interactive`).getAttribute(attribute);
const tip = (page: SimulatedPage, writing: string, name: string): string => page.element(`${opened} ${writing} > .pd-interactives .pd-${name}-interactive > .pd-tip`).textContent;
const has = (page: SimulatedPage, words: string): boolean => page.seen(`${opened} .pd-paragraph`).some(({ textContent }) => textContent.includes(words));

const open = (place = {}): Promise<SimulatedPage> => sample.openBook(Book, [
    sample.chapter('Talk', summarized('A first sentence of the talk. A second sentence of the talk.'), 'The same words.', 'The same words.',
        regions,
        createElement(Listing, { key: 'listing' }), sample.file('map', '.txt', 'the map'), sample.file('rivers', '.txt', 'the rivers')),
    sample.chapter('Time', 'The hours.'),
], place);

describe('each kind of writing', () => {
    let page: SimulatedPage;
    before(async () => { page = await open(); });

    it('has its own interactives in their order, with the note first and Reset last, or the fold and the bookmark first on a figure [see: ParagraphInteractives:cells, FigureInteractives:cells, HeadingInteractives:cells, TitleInteractives:cells]', () => {
        assert.deepEqual(kinds(page, '.pd-paragraph.pa-summary'), ['canonical', 'reading', 'notes', 'summary', 'turns', 'reset']);
        assert.deepEqual(kinds(page, '.pd-figure'), ['fold', 'bookmark', 'canonical', 'notes', 'turns', 'reset']);
        assert.deepEqual(kinds(page, '.pd-heading'), ['canonical', 'notes', 'fold', 'figures-fold', 'turns', 'reset']);
        assert.deepEqual(kinds(page, '.pd-title'), ['canonical', 'notes', 'figures-fold', 'turns', 'reset']);
    });

    it('has none for a summary where the paragraph has no summary [see: Interactives:summary]', () => {
        assert.deepEqual(page.all(`${opened} .pd-paragraph.pa-margin`).map(paragraph => paragraph.querySelector('.pd-summary-interactive') !== null), [true, false, false, false, false, false]);
    });

    it('has a place of its own, of the book, the chapter, its number and its first words, also where two paragraphs have the same words [see: Margin:$place]', () => {
        const places = page.all(`${opened} [aria-label^="a note on "]`).map(square => square.getAttribute('aria-label')!.replace('a note on ', ''));
        assert.deepEqual(places, ['1 Talk', '2 A first sentence of the talk.', '3 The same words.', '4 The same words.', '5 Regions', '6 Above the map.', '7 map.txt', '8 Below the map.', '9 And below that.'].map(name => `A Book / Talk / ${name}`));
    });
});

describe('the heads of the Navigator and of the Illustrator', () => {
    it('have the note and the switch of the notes [see: NavigatorInteractives, IllustratorInteractives]', async () => {
        const page = await open();
        for (const head of ['.pd-parts > .pd-navigator-interactives', '.pd-illustrator-bar > .pd-illustrator-interactives'])
            assert.deepEqual(page.all(`${head} > *`).map(({ className }) => /pd-(canonical|notes)-interactive/u.exec(className)?.[1]), ['canonical', 'notes']);
    });
});

describe('a note', () => {
    let page: SimulatedPage;
    beforeEach(async () => { page = await open(); });

    it('opens in its margin with the caret in it, is kept when the person clicks elsewhere, and closes with Escape [see: Margin:press, Margin:wrote, Margin:key]', async () => {
        assert.equal(state(page, '.pd-title', 'canonical'), 'false');
        await press(page, '.pd-title', 'canonical');
        assert.equal(state(page, '.pd-title', 'canonical'), 'true');
        assert.ok(page.element(`${opened} .pd-title > textarea.pd-note`).matches(':focus'));
        await page.write('A thought');
        await page.press('Escape');
        assert.equal(page.all('textarea.pd-note').length, 0);
        assert.equal(state(page, '.pd-title', 'canonical', 'data-state'), 'written');
        await press(page, '.pd-title', 'canonical');
        assert.equal((page.element('textarea.pd-note') as HTMLTextAreaElement).value, 'A thought');
    });

    it('moves nothing when it opens whole on the screen, and comes into view when it opens or grows past the foot of the screen [see: Margin:room, Margin:change]', async () => {
        const { scrollIntoView } = Element.prototype;
        const moved: Element[] = [];
        Element.prototype.scrollIntoView = function (this: Element) { moved.push(this); };
        const times = async (top: number, work: () => Promise<void>): Promise<number> => {
            page.place('textarea.pd-note', 300, top, 300, 60);
            moved.splice(0);
            await work();
            assert.ok(moved.every(element => element.matches('textarea.pd-note')));
            return moved.length;
        };
        const opening = async (): Promise<void> => {
            await page.press('Escape');
            await press(page, '.pd-title', 'canonical');
        };
        const counts = [await times(100, opening), await times(100, () => page.write('A thought')), await times(860, () => page.write(' that grows')), await times(860, opening)];
        Element.prototype.scrollIntoView = scrollIntoView;
        assert.deepEqual(counts, [0, 0, 1, 1]);
    });

    it('is shown from the start, and the switch of any margin hides the notes and shows them again [see: Interactives:notes, Notes:expands]', async () => {
        await press(page, '.pd-title', 'canonical');
        assert.equal(tip(page, '.pd-figure', 'notes'), 'Hide the notes');
        await press(page, '.pd-figure', 'notes');
        assert.equal(tip(page, '.pd-heading', 'notes'), 'Show the notes');
        assert.equal(page.all('textarea.pd-note').length, 0);
        await press(page, '.pd-heading', 'notes');
        assert.equal(page.all('textarea.pd-note').length, 1);
    });
});

describe('a figure', () => {
    let page: SimulatedPage;
    beforeEach(async () => { page = await open(); });

    it('folds with the paragraphs after it, keeps its fold and its bookmark alone, and unfolds with them [see: Interactives:fold, FigureInteractives:cells, Book:boundTo]', async () => {
        await press(page, '.pd-figure', 'fold');
        assert.deepEqual(['Above the map.', 'Below the map.', 'And below that.'].map(words => has(page, words)), [true, false, false]);
        assert.deepEqual(kinds(page, '.pd-figure'), ['fold', 'bookmark']);
        assert.equal(tip(page, '.pd-figure', 'fold'), 'Unfold');
        await press(page, '.pd-figure', 'fold');
        assert.ok(has(page, 'Below the map.') && has(page, 'And below that.'));
        assert.ok(kinds(page, '.pd-paragraph:last-of-type').includes('canonical'));
    });

    it('is undone, redone and reset: this one, then every one, then as it was [see: Interactives:turns, Interactives:reset]', async () => {
        await page.select(page.seen(`${opened} .pd-paragraph.pa-margin`).find(({ textContent }) => textContent.startsWith('Below'))!, 'Below');
        await press(page, '.pd-figure', 'bookmark');
        await press(page, '.pd-heading', 'undo');
        assert.equal(state(page, '.pd-figure', 'bookmark'), 'false');
        await press(page, '.pd-heading', 'redo');
        assert.equal(state(page, '.pd-figure', 'bookmark'), 'true');
        const stages = [];
        for (let stage = 0; stage < 3; stage += 1) {
            stages.push(`${state(page, '.pd-figure', 'reset', 'data-state')} ${tip(page, '.pd-figure', 'reset')}`);
            await press(page, '.pd-figure', 'reset');
        }
        assert.deepEqual(stages, ['this Reset this', 'all Reset all', 'as-it-was As it was']);
        assert.equal(state(page, '.pd-figure', 'bookmark'), 'true');
    });
});

describe('a paragraph with a summary', () => {
    const summary = '.pd-paragraph.pa-summary';
    let page: SimulatedPage;
    beforeEach(async () => { page = await open(); });

    it('shows the summary while its square is held, and the whole paragraph after that [see: Interactives:summary, Margin:hold]', async () => {
        const square = page.element(`${opened} ${summary} .pd-summary-interactive`);
        await page.down(square, 400);
        assert.equal(page.all(`${opened} .pa-summarized`).length, 1);
        assert.equal(tip(page, summary, 'summary'), 'Let go to read it all');
        await page.up(square);
        assert.equal(page.all(`${opened} .pa-summarized`).length, 0);
    });

    it('shows it while its words are held, and not while the margin beside them is [see: Book:down, Book:within]', async () => {
        const words = page.element(`${opened} ${summary}`);
        const beside = page.element(`${opened} ${summary} > .pd-interactives`);
        page.place(`${opened} ${summary}`, 300, 100, 600, 40);
        page.place(`${opened} ${summary} > .pd-interactives`, 920, 100, 60, 40);
        await page.down(words, 400);
        assert.equal(page.all(`${opened} .pa-summarized`).length, 1);
        await page.up(words);
        await page.down(beside, 400);
        assert.equal(page.all(`${opened} .pa-summarized`).length, 0);
        await page.up(beside);
    });
});

describe('the interactives of a chapter with two Presentations', () => {
    const slides = ['one', 'two', 'three'].map(name => sample.section(name, figure(name), `The words of ${name}.`));
    const others = ['four', 'five'].map(name => sample.section(name, figure(name), `The words of ${name}.`));
    const files = ['one', 'two', 'three', 'four', 'five'].map(name => sample.file(name, '.txt', name));
    const show = (place = {}): Promise<SimulatedPage> => sample.openBook(Book, [
        sample.chapter('Talk', 'Above.', sample.section('Design', sample.is(Presentation), ...slides), sample.section('Plan', sample.is(Presentation), ...others), ...files),
        sample.chapter('Time', 'The hours.', 'The days.'),
    ], place);
    const drawn = (page: SimulatedPage): string[] => page.all(`${opened} .pa-slide`).filter(slide => slide.querySelector('.pd-interactive') !== null).map(slide => slide.querySelector('.pd-heading')!.id.replace('talk-design-', '').replace('talk-plan-', ''));
    const without = (page: SimulatedPage): number => page.seen(`${opened} .pa-margin`).filter(writing => writing.querySelector(':scope > .pd-interactives .pd-interactive') === null).length;

    it('are drawn for the slide that is shown and for each slide that was shown before, also after a visit to another chapter [see: Margin:arrange, WritingInteractives:write]', async () => {
        const page = await show();
        assert.deepEqual(drawn(page), ['one']);
        assert.equal(without(page), 0);
        await page.press('ArrowRight');
        assert.deepEqual(drawn(page), ['one', 'two']);
        await page.click(page.interactive('Time', 'nav .pa-table-of-contents'));
        assert.equal(without(page), 0);
        await page.click(page.interactive('Talk', 'nav .pa-table-of-contents'));
        assert.deepEqual(drawn(page), ['one', 'two']);
        await page.click(page.element(`${opened} .pd-presentations > :not(.pa-here) a`));
        assert.deepEqual(drawn(page), ['one', 'two', 'four']);
        assert.equal(without(page), 0);
    });

    it('are drawn for a folded figure before its slide is shown, and for a paragraph that comes out of a fold [see: Margin:inUse, Margin:arrange]', async () => {
        const page = await show();
        await press(page, '.pd-title', 'figures-fold');
        assert.equal(page.seen(`${opened} .pd-figure.pa-folded`).length, 1);
        assert.equal(page.all(`${opened} .pd-figure.pa-folded > .pd-interactives > .pd-fold-interactive`).length, 5);
        await page.press('ArrowRight');
        await page.click(`${opened} .pa-slide.pa-open .pd-figure .pd-fold-interactive`);
        assert.ok(has(page, 'The words of two.'));
        assert.equal(without(page), 0);
    });

    it('are drawn for every slide in a narrow window with a mouse, and for none on a phone [see: Margin:arrange]', async () => {
        const narrow = await show({ width: 600 });
        assert.deepEqual(drawn(narrow), ['one', 'two', 'three', 'four', 'five']);
        assert.equal(without(narrow), 0);
        const phone = await show({ width: 390, height: 844 });
        assert.ok(phone.seen(`${opened} .pa-margin`).length > 10);
        assert.deepEqual(drawn(phone), []);
    });
});
