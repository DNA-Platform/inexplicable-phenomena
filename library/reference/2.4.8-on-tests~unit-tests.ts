import { chapter, file, openBook, section } from './2.4.8-on-tests~sample-book.ts';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Book } from './2-on-books~code.tsx';

const open = (place = {}) => openBook(Book, [
    chapter('Talk', 'The first sentence. The second sentence is longer.', section('Early', 'The words of the morning.'), section('Late', 'The words of the evening.'), file('notes', '.txt', 'some notes')),
    chapter('Time', 'The hours.'),
], place);

describe('a simulated page', () => {
    it('shows the chapter at its address [see: SimulatedPage:book.$bookmark, SimulatedPage:address]', async () => {
        const page = await open();
        assert.deepEqual(page.words('.pa-page.pa-open .pd-title').map(title => title.slice(0, 4)), ['Talk']);
        assert.equal(page.address, '/a-book/#talk');
    });

    it('opens another chapter when a reader clicks a link to it, and the first one again when the reader goes back [see: SimulatedPage:visit]', async () => {
        const page = await open();
        await page.click(page.interactive('Time', 'nav'));
        assert.deepEqual(page.words('.pa-page.pa-open .pd-title').map(title => title.slice(0, 4)), ['Time']);
        assert.equal(page.address, '/a-book/#time');
        await page.back();
        assert.deepEqual(page.words('.pa-page.pa-open .pd-title').map(title => title.slice(0, 4)), ['Talk']);
    });

    it('finds the sentence under the pointer, and two seconds pass without waiting [see: SimulatedPage:pointAt, SimulatedPage:wait, Focus:delay]', async () => {
        const page = await open();
        const began = performance.now();
        await page.pointAt('.pa-page.pa-open .pd-paragraph.pa-margin', 'second');
        await page.wait(1800);
        assert.equal(CSS.highlights.has('pa-unfocused'), false);
        await page.wait(300);
        const [range] = CSS.highlights.get('pa-unfocused') as unknown as Set<StaticRange>;
        assert.equal(range.endOffset, 'The first sentence.'.length);
        assert.ok(performance.now() - began < 1500);
    });

    it('fails the test when a handler of an event throws [see: SimulatedPage:errors.splice]', async () => {
        const page = await open();
        const faulty = (): void => { throw new Error('a fault in a handler'); };
        document.body.addEventListener('click', faulty);
        await assert.rejects(page.click('.pa-page.pa-open .pd-title'), /a fault in a handler/u);
        document.body.removeEventListener('click', faulty);
    });

    it('has nothing of the page before it: no note, no open row and no address [see: SimulatedPage:open]', async () => {
        const first = await open();
        await first.click(first.interactive('resources', 'nav'));
        await first.click('.pa-page.pa-open [aria-label^="a note on"]');
        await first.write('a thought');
        assert.equal(first.all('textarea.pd-note').length, 1);
        const second = await open();
        assert.equal(second.all('textarea.pd-note').length, 0);
        assert.equal(second.interactive('resources', 'nav').getAttribute('aria-expanded'), 'false');
        assert.equal(second.address, '/a-book/#talk');
    });

    it('gives an element the position that a test sets [see: SimulatedPage:place]', async () => {
        const page = await open();
        page.place('.pa-page.pa-open', 300, 40, 656, 2000);
        assert.equal(page.element('.pa-page.pa-open').getBoundingClientRect().right, 956);
    });

    it('has the width of the window that a test sets [see: SimulatedPage:resize]', async () => {
        const page = await open({ width: 390 });
        assert.equal(matchMedia('(max-width: 400px)').matches, true);
        await page.resize(1540);
        assert.equal(matchMedia('(max-width: 400px)').matches, false);
    });
});
