import * as sample from './2.4.8-on-tests~sample-book.ts';
import { beforeEach, describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement, Fragment, type ElementType, type ReactElement, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { $ } from '@dna-platform/chemistry';
import { $Format, $Section, $Writing, Paragraph, TableOfContents, Title } from '@dna-platform/public';
import { Chapter } from './1-on-chapters~code.tsx';
import { Cover } from './1.2-on-covers~code.tsx';
import { Trace } from './1.8-on-interactions~code.tsx';
import { Presentation } from './1.10-on-presentations~code.tsx';
import { $Book, Book, Series } from './2-on-books~code.tsx';
import { Wireframe } from './2.3.2-on-wireframes~code.tsx';
import { Abstraction, Diagram } from './2.3.3-on-abstractions~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { journey, whereabouts } from './3.1-on-journeys~code.tsx';
import type { SimulatedPage } from './2.4.8-on-tests~simulated-page.ts';

const chapters = ['Regions', 'Types', 'Names'];

const chapter = (name: string): ReactNode =>
    createElement(Chapter, { key: name }, createElement(Title, null, `[${name}](/a-book/#${name.toLowerCase()})`), createElement(Paragraph, null, `The words of ${name}.`));

const bookAt = (place: string): $Book => {
    const book = $(createElement(Book, null,
        createElement(Chapter, { key: 'cover' }, createElement(Cover), createElement(Title, null, '[A Book](/a-book/)')),
        createElement(Chapter, { key: 'contents' }, createElement(TableOfContents), createElement(Title, null, '[Contents](/a-book/#contents)'), createElement(Paragraph, null, 'The contents of the book.')),
        ...chapters.map(chapter)) as never) as unknown as $Book;
    book.$bookmark = place;
    return book;
};

const printed = (place: string): string => renderToString(createElement(Fragment, null, bookAt(place).pages()));
const keyAt = (book: $Book, index: number): string | null => ((book.pages() as (ReactElement | null)[])[index])?.key ?? null;
const boundaries = (print: string): string[] => print.split('<!--$-->').slice(1).map(part => part.split('<!--/$-->')[0]);

describe('a Book at its cover is printed whole, and the browser takes over each closed chapter on its own', () => {
    it('prints the words of every chapter [see: Book:pages]', () => {
        const print = printed('/a-book/');
        for (const name of chapters) assert.ok(print.includes(`The words of ${name}.`), name);
    });

    it('puts each closed chapter in a boundary of its own [see: Book:<Suspense]', () => {
        const inside = boundaries(printed('/a-book/'));
        assert.equal(inside.length, chapters.length);
        for (const [index, name] of chapters.entries()) assert.ok(inside[index].includes(`The words of ${name}.`), name);
    });

    it('keeps its cover and its contents out of those boundaries, because a person sees them first [see: Book:chemical === table]', () => {
        const inside = boundaries(printed('/a-book/')).join('');
        assert.ok(!inside.includes('pa-cover'));
        assert.ok(!inside.includes('The contents of the book.'));
    });
});

describe('the browser finds the styles of a printed Book', () => {
    it('because every style that the manual declares has a name of its own, and not a number that depends on what was printed before [see: On Contents:componentId, On Themes:componentId]', () => {
        const folder = dirname(fileURLToPath(import.meta.url));
        const styles = readdirSync(folder).filter(file => file.endsWith('~code.tsx')).flatMap(file =>
            [...readFileSync(join(folder, file), 'utf8').matchAll(/selection\.[a-z]+(?:\.withConfig\(\{ componentId: '([a-z-]+)' \}\))?(?=\.attrs\(|`)/gu)].map(([, name]) => [file, name]));
        assert.ok(styles.length >= 8);
        assert.deepEqual(styles.filter(([, name]) => name === undefined), []);
        assert.equal(new Set(styles.map(([, name]) => name)).size, styles.length);
    });
});

describe('a Book at a chapter draws that chapter and its contents', () => {
    it('draws no other chapter [see: Book:pages, Editor:editing]', () => {
        const print = printed('/a-book/#types');
        assert.ok(print.includes('The words of Types.'));
        assert.ok(!print.includes('The words of Regions.'));
        assert.ok(!print.includes('The words of Names.'));
    });

    it('draws a chapter anew when it opens before the browser has taken it over [see: Book:_openedEarly, Book:$bookmark]', () => {
        const book = bookAt('/a-book/');
        const closed = keyAt(book, 3);
        book.$bookmark = '/a-book/#types';
        assert.notEqual(closed, null);
        assert.notEqual(keyAt(book, 3), null);
        assert.notEqual(keyAt(book, 3), closed);
    });

    it('keeps the key of a chapter for as long as it draws that chapter, when two chapters open before the browser has taken them over [see: Book:_openedEarly, Book:_mounted]', () => {
        const book = bookAt('/a-book/#regions');
        const opened = keyAt(book, 2);
        book.$bookmark = '/a-book/';
        assert.notEqual(opened, null);
        assert.equal(keyAt(book, 2), opened);
        book.$bookmark = '/a-book/#types';
        assert.equal(keyAt(book, 2), null);
    });
});

const shownIn = (page: SimulatedPage): string[] => page.seen('.pa-page.pa-open .pa-slide > a > .pd-heading').map(({ id }) => id);
const titleOf = (page: SimulatedPage): string => page.element('.pa-page.pa-open .pd-title').id;
const tabOf = (page: SimulatedPage): string => page.words('.pd-illustrator-bar > .pd-file-tab[aria-pressed="true"] .pd-tab-name')[0];
const inContents = (page: SimulatedPage, name: string): Element => page.interactive(name, 'nav .pa-table-of-contents');
const tabNamed = (page: SimulatedPage, name: string): Element => page.seen('.pd-illustrator-bar > .pd-file-tab').find(tab => tab.querySelector('.pd-tab-name')?.textContent === name)!;
const files = [createElement(Listing, { key: 'listing' }), sample.file('one', '.txt', 'the first file'), sample.file('two', '.txt', 'the second file')];

class $Clock extends $Format implements Series {
    static struck: string[] = [];
    get name(): string { return this.parent instanceof $Section ? this.parent.mention?.identifier?.split('-').at(-1) ?? '' : ''; }
    get element(): Element | undefined { return document.querySelector(`.clock-${this.name}`) ?? undefined; }

    step(by: number): boolean {
        $Clock.struck.push(`${this.name} ${by}`);
        return true;
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, `clock-${this.name}`);
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

const Clock = $($Clock);

describe('the left and right arrow keys act where the reader is', () => {
    const hours = [
        sample.chapter('Time', 'The hours.', sample.section('Morning', sample.is(Clock), 'The early hours.'), sample.section('Evening', sample.is(Clock), 'The late hours.'), ...files),
        sample.chapter('Place', 'The [evening](/a-book/#time-evening) is late.', ...files),
        sample.chapter('Names', 'The names.'),
    ];
    const words = '.pa-page.pa-open > .pd-paragraph';
    const boxes = {
        '.clock-morning': { left: 300, top: 100, width: 600, height: 300 },
        '.clock-evening': { left: 300, top: 600, width: 600, height: 300 },
        '.pd-illustrator': { left: 1000, top: 0, width: 500, height: 884 },
    };
    const open = (place: object = {}): Promise<SimulatedPage> => sample.openBook(Book, hours, { boxes, ...place });
    beforeEach(() => { $Clock.struck = []; });

    it('on a type of section that has a step of its own, and the pointer or the focus decides, whichever moved last [see: Book:at, Series]', async () => {
        const page = await open();
        await page.pointAt('.clock-evening');
        await page.press('ArrowRight');
        await page.pointAt('.clock-morning');
        await page.press('ArrowLeft');
        await page.focus('.clock-evening .pa-margin a, .clock-evening button');
        await page.press('ArrowRight');
        assert.deepEqual($Clock.struck, ['evening 1', 'morning -1', 'evening 1']);
    });

    it('on the tabs of the Illustrator while the pointer is over it [see: Book:series, Book:moveTab]', async () => {
        const page = await open();
        await page.pointAt('.pd-illustrator');
        const before = tabOf(page);
        await page.press('ArrowRight');
        assert.notEqual(tabOf(page), before);
        await page.press('ArrowRight');
        assert.deepEqual([tabOf(page), $Clock.struck], [before, []]);
    });

    it('on the nearest of them when the pointer is over none [see: On Books:distance]', async () => {
        const page = await open();
        page.place(words, 300, 540, 600, 20);
        await page.pointAt(words);
        await page.press('ArrowRight');
        page.place(words, 300, 20, 600, 20);
        await page.pointAt(words);
        await page.press('ArrowRight');
        assert.deepEqual($Clock.struck, ['evening 1', 'morning 1']);
    });

    it('on the tabs of the Illustrator when none of them is on the screen [see: On Books:onScreen]', async () => {
        const page = await open({ boxes: { '.clock-morning': { left: 300, top: -900, width: 600, height: 300 }, '.clock-evening': { left: 300, top: 1200, width: 600, height: 300 } } });
        const before = tabOf(page);
        await page.press('ArrowRight');
        assert.notEqual(tabOf(page), before);
        assert.deepEqual($Clock.struck, []);
    });

    it('on the section that a link has led to, before the pointer moves [see: Book:openAt]', async () => {
        const page = await open({ address: '/a-book/#place' });
        await page.click(page.interactive('evening', words));
        await page.press('ArrowRight');
        assert.deepEqual([titleOf(page), $Clock.struck], ['time', ['evening 1']]);
    });

    it('and a pointer that trembles by 4 pixels or less does not change that [see: Book:pointAt]', async () => {
        const page = await open({ address: '/a-book/#place' });
        await page.click(page.interactive('evening', words));
        page.place(words, 3, 1, 600, 20);
        await page.pointAt(words);
        await page.press('ArrowRight');
        page.place(words, 30, 1, 600, 20);
        await page.pointAt(words);
        await page.press('ArrowRight');
        assert.deepEqual($Clock.struck, ['evening 1', 'morning 1']);
    });

    it('and go through the Journey in a chapter with no section to step and no tab [see: Book:back, Book:forward]', async () => {
        const page = await open({ address: '/a-book/#place' });
        await page.click(inContents(page, 'Names'));
        await page.press('ArrowLeft');
        assert.equal(titleOf(page), 'place');
        await page.click(inContents(page, 'Names'));
        await page.press('ArrowRight');
        assert.equal(titleOf(page), 'place');
    });

    it('and stay in a chapter with one tab [see: Book:moveTab]', async () => {
        const page = await sample.openBook(Book, [sample.chapter('Time', 'The hours.'), sample.chapter('Place', 'The place.', ...files.slice(0, 2))]);
        await page.click(inContents(page, 'Place'));
        for (const key of ['ArrowRight', 'ArrowLeft']) {
            await page.press(key);
            assert.deepEqual([titleOf(page), tabOf(page)], ['place', 'one.txt']);
        }
    });

    it('and do nothing while the key is held or another key is down with it [see: Book:key]', async () => {
        const page = await open();
        await page.pointAt('.clock-evening');
        for (const held of ['repeat', 'metaKey', 'ctrlKey', 'shiftKey', 'altKey']) document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, [held]: true }));
        assert.deepEqual($Clock.struck, []);
    });
});

describe('the address of a Book names a chapter', () => {
    const talk = [
        sample.chapter('Talk', 'The [late hours](/a-book/#time-evening).',
            sample.section('Design', sample.is(Presentation), sample.section('Regions', 'The regions.'), sample.section('Margins', 'The margins.')), ...files),
        sample.chapter('Time', 'The hours.', sample.section('Morning', 'The early hours.'), sample.section('Evening', 'The late hours.')),
    ];

    it('so an address of a place in a chapter opens it there, and becomes the address of the chapter [see: Book:$bookmark]', async () => {
        const entries = history.length;
        const page = await sample.openBook(Book, talk, { address: '/a-book/#talk-design-margins' });
        assert.deepEqual([shownIn(page), page.address, history.length], [['talk-design-margins'], '/a-book/#talk', entries]);
    });

    it('and a link to a place in another chapter is one step of the browser, which goes back to the beginning of the first [see: Book:$bookmark]', async () => {
        const page = await sample.openBook(Book, talk, { address: '/a-book/#talk-design-margins' });
        const entries = history.length;
        await page.click(page.interactive('late hours', '.pa-page.pa-open'));
        assert.deepEqual([titleOf(page), page.address, history.length], ['time', '/a-book/#time', entries + 1]);
        await page.back();
        assert.deepEqual([titleOf(page), page.address, shownIn(page)], ['talk', '/a-book/#talk', ['talk-design-regions']]);
    });

    it('so a page that is loaded again opens the chapter at its beginning [see: Whereabouts]', async () => {
        const page = await sample.openBook(Book, talk);
        await page.press('ArrowRight');
        assert.deepEqual(shownIn(page), ['talk-design-margins']);
        assert.deepEqual(shownIn(await sample.openAgain(Book, talk)), ['talk-design-regions']);
    });

    it('so the browser stores the Journey, and neither the slide that is open nor a turn to it [see: Whereabouts, On Presentations:Turning]', async () => {
        const page = await sample.openBook(Book, talk);
        await page.press('ArrowRight');
        const stored = Object.keys(JSON.parse(localStorage.getItem('$Chemistry.hydration') ?? '{}'));
        assert.deepEqual(['$Journey', '$Whereabouts', '$Turning'].map(name => stored.includes(name)), [true, false, false]);
    });

    it('and a Manuscript that is loaded again opens it at the slide that was open, and then every chapter at its beginning [see: Manuscript:spot]', async () => {
        const page = await sample.openBook(Book, talk, { address: '/a-book/?edit#talk' });
        assert.equal(location.search, '');
        await page.press('ArrowRight');
        const again = await sample.openAgain(Book, talk);
        assert.deepEqual(shownIn(again), ['talk-design-margins']);
        await again.click(inContents(again, 'Time'));
        await again.click(inContents(again, 'Talk'));
        assert.deepEqual(shownIn(again), ['talk-design-regions']);
    });

    it('and a Manuscript that is loaded again at another chapter opens that one at its beginning [see: Manuscript:spot]', async () => {
        const page = await sample.openBook(Book, talk, { address: '/a-book/?edit#talk' });
        await page.press('ArrowRight');
        await sample.openAgain(Book, talk, { address: '/a-book/#time' });
        assert.equal(whereabouts.spot, '');
    });

    it('and an address that no chapter has shows the cover and stays as it is [see: Book:chapterAt]', async () => {
        const page = await sample.openBook(Book, talk, { address: '/a-book/#nothing' });
        assert.deepEqual([page.seen('.pa-page.pa-open .pa-margin'), page.address], [[], '/a-book/#nothing']);
        assert.ok(!page.element('.pd-book').matches('.pa-editing'));
    });
});

describe('a click in the margin of the window goes through the Journey', () => {
    const three = [sample.chapter('Talk', 'The talk.'), sample.chapter('Time', 'The hours.', ...files), sample.chapter('Names', 'The names.')];
    const margin = '.pd-book';
    const visited = async (): Promise<SimulatedPage> => {
        const page = await sample.openBook(Book, three, { address: '/a-book/' });
        await page.click('.pd-board');
        await page.click(inContents(page, 'Time'));
        return page;
    };

    it('back at the left, to the cover at the end, and the page is not loaded again [see: Book:press, Book:go]', async () => {
        const page = await visited();
        const loaded = mock.method(location, 'assign', () => undefined);
        await page.click(margin);
        assert.equal(titleOf(page), 'talk');
        await page.click(margin);
        assert.deepEqual([page.address, loaded.mock.callCount()], ['/a-book/', 0]);
        loaded.mock.restore();
    });

    it('forward at the right [see: Book:press]', async () => {
        const page = await visited();
        await page.click(margin);
        page.place(margin, 1500, 0, 40, 884);
        await page.click(margin);
        assert.equal(titleOf(page), 'time');
    });

    it('to another book through the browser, because a book has its own page [see: Book:go]', async () => {
        const page = await sample.openBook(Book, three);
        Object.assign(journey, { path: `/another-book/#talk\n${journey.path}`, at: 1 });
        const loaded = mock.method(location, 'assign', () => undefined);
        await page.click(margin);
        assert.deepEqual([loaded.mock.calls.map(({ arguments: [address] }) => address), titleOf(page)], [['/another-book/#talk'], 'talk']);
        loaded.mock.restore();
    });

    it('and not where the mouse went down on a button [see: Book:down]', async () => {
        const page = await visited();
        for (const button of [page.interactive('resources', 'nav'), page.element('.pd-illustrator-bar button')]) {
            await page.down(button);
            await page.up(margin);
            assert.equal(titleOf(page), 'time');
        }
    });
});

describe('the Page, the Illustrator and a window of its own', () => {
    it('a click on a diagram leaves the Illustrator on its tab [see: Book:listen]', async () => {
        const page = await sample.openBook(Book, [sample.chapter('Talk', 'The talk.',
            createElement(Abstraction, { key: 'abstraction' }),
            createElement(Diagram as ElementType, { key: 'figure', name: 'Lamp' }, 'The lamp.'),
            createElement(Listing, { key: 'listing' }),
            sample.file('abstraction', '.txt', '[ Lamp ]\n┌──────┐\n│ Lamp │\n└──────┘\n'),
            sample.file('one', '.txt', 'the first file'))]);
        await page.click(tabNamed(page, 'one.txt'));
        await page.click('.pa-page.pa-open .pd-diagram');
        assert.equal(tabOf(page), 'one.txt');
    });

    it('the Illustrator opens in a window of its own at its tab, where the arrow keys go through the tabs and Escape brings the Page back [see: Book:popOut, Book:reopen, Book:popIn]', async () => {
        const talk = [sample.chapter('Talk', 'The talk.', sample.section('Design', sample.is(Presentation), sample.section('Regions', 'The regions.'), sample.section('Margins', 'The margins.')), ...files)];
        const page = await sample.openBook(Book, talk);
        await page.press('ArrowRight');
        await page.click(tabNamed(page, 'two.txt'));
        const opened: unknown[] = [];
        Object.assign(globalThis, { open: (...given: unknown[]) => { opened.push(given); } });
        await page.click('.pd-illustrator-bar .pd-pop-out');
        assert.deepEqual(opened, [['/a-book/#talk', '_blank']]);
        const own = await sample.openAgain(Book, talk);
        assert.ok(own.element('.pd-book').matches('.pa-popped-out'));
        assert.equal(tabOf(own), 'two.txt');
        await own.press('ArrowRight');
        assert.deepEqual([tabOf(own), own.address], ['one.txt', '/a-book/#talk']);
        await own.press('Escape');
        assert.ok(!own.element('.pd-book').matches('.pa-popped-out'));
    });

    it('a phrase that is followed has the light of its name in every wireframe [see: Book:follow]', async () => {
        const plan = { title: 'The Regions', devices: { desktop: { caption: 'two columns', ratio: 1.75 } }, regions: [
            { name: 'Navigator', kind: 'navigator', says: 'the navigator', boxes: { desktop: [3, 5, 40, 90] } },
            { name: 'Lamp', kind: 'page', says: 'the page', boxes: { desktop: [50, 5, 40, 90] } },
        ] };
        const wireframe = (key: string): ReactElement => createElement(Wireframe as ElementType, { key, identifier: 'regions', type: '.json' });
        const page = await sample.openBook(Book, [sample.chapter('Talk', createElement(Trace as ElementType, { key: 'trace', phrases: 'lamp' }),
            'The lamp is on.', 'The lamp is off.', wireframe('first'), wireframe('second'), sample.file('regions', '.json', JSON.stringify(plan)))]);
        await page.clickWords('.pa-page.pa-open .pd-paragraph.pa-margin', 'lamp');
        assert.deepEqual(page.highlighted('pa-trace-figure'), ['Lamp', 'Lamp']);
    });
});
