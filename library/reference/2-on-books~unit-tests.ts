import { afterEach, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement, Fragment, ReactElement, ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { $ } from '@dna-platform/chemistry';
import { $Format, $Section, Heading, Paragraph, Section, TableOfContents, Title } from '@dna-platform/public';
import { Chapter } from './1-on-chapters~code.tsx';
import { Cover } from './1.2-on-covers~code.tsx';
import { Presentation } from './1.10-on-presentations~code.tsx';
import { $Book, Book, Series } from './2-on-books~code.tsx';
import { manuscript, whereabouts } from './3.1-on-journeys~code.tsx';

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
    it('prints the words of every chapter', () => {
        const print = printed('/a-book/');
        for (const name of chapters) assert.ok(print.includes(`The words of ${name}.`), name);
    });

    it('puts each closed chapter in a boundary of its own', () => {
        const inside = boundaries(printed('/a-book/'));
        assert.equal(inside.length, chapters.length);
        for (const [index, name] of chapters.entries()) assert.ok(inside[index].includes(`The words of ${name}.`), name);
    });

    it('keeps its cover and its contents out of those boundaries, because a person sees them first', () => {
        const inside = boundaries(printed('/a-book/')).join('');
        assert.ok(!inside.includes('pa-cover'));
        assert.ok(!inside.includes('The contents of the book.'));
    });
});

describe('the browser finds the styles of a printed Book', () => {
    it('because every style that the manual declares has a name of its own, and not a number that depends on what was printed before', () => {
        const folder = dirname(fileURLToPath(import.meta.url));
        const styles = readdirSync(folder).filter(file => file.endsWith('~code.tsx')).flatMap(file =>
            [...readFileSync(join(folder, file), 'utf8').matchAll(/selection\.[a-z]+(?:\.withConfig\(\{ componentId: '([a-z-]+)' \}\))?(?=\.attrs\(|`)/gu)].map(([, name]) => [file, name]));
        assert.ok(styles.length >= 8);
        assert.deepEqual(styles.filter(([, name]) => name === undefined), []);
        assert.equal(new Set(styles.map(([, name]) => name)).size, styles.length);
    });
});

describe('a Book at a chapter draws that chapter and its contents', () => {
    it('draws no other chapter', () => {
        const print = printed('/a-book/#types');
        assert.ok(print.includes('The words of Types.'));
        assert.ok(!print.includes('The words of Regions.'));
        assert.ok(!print.includes('The words of Names.'));
    });

    it('draws a chapter anew when it opens before the browser has taken it over', () => {
        const book = bookAt('/a-book/');
        const closed = keyAt(book, 3);
        book.$bookmark = '/a-book/#types';
        assert.notEqual(closed, null);
        assert.notEqual(keyAt(book, 3), null);
        assert.notEqual(keyAt(book, 3), closed);
    });

    it('keeps the key of a chapter for as long as it draws that chapter, when two chapters open before the browser has taken them over', () => {
        const book = bookAt('/a-book/#regions');
        const opened = keyAt(book, 2);
        book.$bookmark = '/a-book/';
        assert.notEqual(opened, null);
        assert.equal(keyAt(book, 2), opened);
        book.$bookmark = '/a-book/#types';
        assert.equal(keyAt(book, 2), null);
    });
});

class StandIn {
    tagName = 'DIV';
    classList = { contains: () => false };
    constructor(readonly name: string, readonly top: number, readonly height: number, readonly head?: StandIn) {}
    contains(element: unknown): boolean { return element === this || element !== undefined && element === this.head; }
    checkVisibility(): boolean { return true; }
    getBoundingClientRect(): { top: number; bottom: number } { return { top: this.top, bottom: this.top + this.height }; }
    querySelector(): StandIn | null { return this.head ?? null; }
    closest(selector: string): StandIn | null { return selector === '.pa-presentation' ? this : null; }
}

let did: string[] = [];
let entries: string[] = [];
let tabs = 2;

class $TrialBook extends $Book {
    override back(): void { did.push('back'); }
    override forward(): void { did.push('forward'); }
    override moveTab(by: number): boolean {
        if (tabs > 0) did.push(`tab ${by}`);
        return tabs > 0;
    }
    protected override turn(): void {}
    override go(address: string | undefined): void {
        if (address !== undefined) did.push(address);
        super.go(address);
    }
}

const TrialBook = $($TrialBook);

class $Clock extends $Format implements Series {
    element: Element | undefined = undefined;
    hours: number[] = [];

    step(by: number): boolean {
        this.hours.push(by);
        return true;
    }
}

const Clock = $($Clock);

const slides = ['one', 'two', 'three'];
const presented = (name: string): ReactNode =>
    createElement(Chapter, { key: name },
        createElement(Title, null, `[${name}](/a-book/#${name})`),
        ...['first', 'second'].map(which => createElement(Section, { key: which },
            createElement(Presentation),
            createElement(Heading, null, `[${which}](/a-book/#${name}-${which})`),
            ...slides.map(slide => createElement(Section, { key: slide }, createElement(Heading, null, `[${slide}](/a-book/#${name}-${which}-${slide})`), createElement(Paragraph, null, slide))))));

describe('a Book is at a chapter and at a place inside it, and the left and right arrow keys act there', () => {
    const page = globalThis as unknown as Record<string, unknown>;
    const stand = ['location', 'history', 'requestAnimationFrame', 'document', 'innerHeight', 'Element', 'Node', 'getComputedStyle', 'matchMedia'];
    const before = new Map(stand.map(name => [name, Object.getOwnPropertyDescriptor(globalThis, name)]));
    const illustrator = new StandIn('illustrator', 0, 900);
    const words = new StandIn('the words of a chapter', 0, 20);
    let places: Record<string, StandIn> = {};
    let under: StandIn;
    let book: $Book;

    const layOut = (name: string, top: number): void => {
        places[name] = new StandIn(name, top, 400, new StandIn(`the head of ${name}`, top + 14, 22));
    };
    const event = (given: object): never => ({ pointerType: 'touch', button: 0, isPrimary: true, target: null, ...given }) as never;
    const pointAt = (element: StandIn, x = 500, y = element.top + 5): void => {
        under = element;
        book.move(event({ clientX: x, clientY: y }));
    };
    const focusOn = (element: StandIn): void => book.enter(element as unknown as EventTarget);
    const press = (key: string, held: Partial<KeyboardEvent> = {}): boolean => {
        let handled = false;
        book.key({ key, target: null, defaultPrevented: false, repeat: false, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, preventDefault: () => { handled = true; }, ...held } as KeyboardEvent);
        return handled;
    };

    const tab = new Map<string, string>();
    const made = (): $Book => $(createElement(TrialBook, null,
        createElement(Chapter, { key: 'cover' }, createElement(Cover), createElement(Title, null, '[A Book](/a-book/)')),
        createElement(Chapter, { key: 'contents' }, createElement(TableOfContents), createElement(Title, null, '[Contents](/a-book/#contents)'), createElement(Paragraph, null, 'The contents of the book.')),
        presented('talk'),
        createElement(Chapter, { key: 'time' }, createElement(Title, null, '[Time](/a-book/#time)'), createElement(Section, { key: 'hours' }, createElement(Clock), createElement(Heading, null, '[Hours](/a-book/#time-hours)'), createElement(Paragraph, null, 'The hours.')))) as never) as unknown as $Book;
    const madeAgainAt = (place: string): $Book => {
        const again = made();
        again.$bookmark = place;
        return again;
    };

    beforeEach(() => {
        tab.clear();
        Object.assign(globalThis, { sessionStorage: {
            getItem: (key: string) => tab.get(key) ?? null,
            setItem: (key: string, value: string) => void tab.set(key, value),
            removeItem: (key: string) => void tab.delete(key),
        } });
        whereabouts.move('');
        did = [];
        entries = [];
        tabs = 2;
        places = {};
        layOut('talk-first', 100);
        layOut('talk-second', 600);
        under = words;
        const values: Record<string, unknown> = {
            location: {
                href: 'http://localhost/a-book/',
                assign: (address: string) => { entries.push(`loaded ${address}`); },
            },
            history: {
                pushState: (_state: null, _title: string, address: string) => { entries.push(address); },
                replaceState: (_state: null, _title: string, address: string) => { entries[Math.max(entries.length - 1, 0)] = address; },
            },
            requestAnimationFrame: () => 0,
            document: {
                getElementById: (identifier: string) => places[identifier] ?? Object.values(places).find(({ name }) => identifier.startsWith(`${name}-`))?.head ?? null,
                querySelector: (selector: string) => selector === '.pd-illustrator' ? illustrator : null,
                elementFromPoint: () => under,
                activeElement: null,
            },
            innerHeight: 900,
            Element: StandIn,
            Node: { ELEMENT_NODE: 1 },
            getComputedStyle: () => ({ visibility: 'visible' }),
            matchMedia: () => ({ matches: false }),
        };
        for (const [name, value] of Object.entries(values)) Object.defineProperty(page, name, { value, configurable: true, writable: true });
        book = made();
        book.$bookmark = '/a-book/#talk';
    });

    afterEach(() => {
        for (const [name, descriptor] of before) {
            if (descriptor === undefined) delete page[name];
            else Object.defineProperty(page, name, descriptor);
        }
    });

    it('over a Presentation they turn that one, and the pointer or the focus decides, whichever moved last', () => {
        pointAt(places['talk-second']);
        assert.equal(press('ArrowRight'), true);
        pointAt(places['talk-first'], 520);
        press('ArrowRight');
        focusOn(places['talk-second'].head as StandIn);
        press('ArrowRight');
        assert.deepEqual(did, ['#talk-second-two', '#talk-first-two', '#talk-second-two']);
    });

    it('over the Illustrator they go through its tabs, and no slide turns', () => {
        pointAt(illustrator, 1200);
        assert.equal(press('ArrowRight'), true);
        press('ArrowLeft');
        assert.deepEqual(did, ['tab 1', 'tab -1']);
    });

    it('anywhere else they turn the Presentation on the screen that is nearest', () => {
        pointAt(words, 500, 560);
        press('ArrowRight');
        assert.deepEqual(did, ['#talk-second-two']);
        pointAt(words, 500, 20);
        press('ArrowRight');
        assert.equal(did.at(-1), '#talk-first-two');
    });

    it('with no Presentation on the screen they go through the tabs of the Illustrator', () => {
        layOut('talk-first', -900);
        layOut('talk-second', 1200);
        pointAt(words);
        assert.equal(press('ArrowRight'), true);
        assert.deepEqual(did, ['tab 1']);
    });

    it('with no Presentation on the screen and no tabs they step through the Journey', () => {
        tabs = 0;
        layOut('talk-first', -900);
        layOut('talk-second', 1200);
        press('ArrowLeft');
        press('ArrowRight');
        assert.deepEqual(did, ['back', 'forward']);
    });

    it('a new type of figure answers them by having a step of its own, and the Book is not edited', () => {
        book.$bookmark = '/a-book/#time';
        const [clock] = book.bookmark?.text.find($Section).flatMap(section => section.annotations.find($Clock)) ?? [];
        clock.element = new StandIn('clock', 100, 400) as unknown as Element;
        pointAt(clock.element as unknown as StandIn);
        assert.equal(press('ArrowRight'), true);
        press('ArrowLeft');
        assert.deepEqual([clock.hours, did], [[1, -1], []]);
    });

    it('before the pointer moves they act at the address, also after a click in the Illustrator that led there', () => {
        pointAt(illustrator, 1200);
        book.$bookmark = '/a-book/#talk-second-two';
        press('ArrowRight');
        assert.deepEqual(did, ['#talk-second-three']);
    });

    it('a pointer that trembles by 4 pixels or less takes nothing back', () => {
        pointAt(illustrator, 1200, 300);
        book.$bookmark = '/a-book/#talk-second-two';
        pointAt(illustrator, 1203, 301);
        press('ArrowRight');
        assert.deepEqual(did, ['#talk-second-three']);
        pointAt(illustrator, 1210, 301);
        press('ArrowRight');
        assert.equal(did.at(-1), 'tab 1');
    });

    it('at the first slide and at the last they stop, and the key goes nowhere else', () => {
        assert.equal(press('ArrowLeft'), true);
        assert.deepEqual(did, []);
        press('ArrowRight');
        press('ArrowRight');
        assert.equal(press('ArrowRight'), true);
        assert.deepEqual(did, ['#talk-first-two', '#talk-first-three']);
    });

    it('the Book is at a chapter, and the place inside it is not in the address', () => {
        press('ArrowRight');
        assert.deepEqual([book.$bookmark, book.spot, entries], ['/a-book/#talk', 'talk-first-two', []]);
        book.$bookmark = '/a-book/#time';
        assert.deepEqual([book.$bookmark, book.spot], ['/a-book/#time', '']);
    });

    it('a Book that is made again opens its chapter at the beginning', () => {
        press('ArrowRight');
        assert.equal(whereabouts.spot, 'talk-first-two');
        assert.deepEqual([madeAgainAt('/a-book/#talk').$bookmark, whereabouts.spot], ['/a-book/#talk', '']);
    });

    it('a Book that is made again from a Manuscript opens its chapter at the slide that was open, and another chapter at its beginning', () => {
        manuscript.enter('?edit');
        press('ArrowRight');
        whereabouts.spot = '';
        const again = madeAgainAt('/a-book/#talk');
        assert.deepEqual([again.$bookmark, again.spot], ['/a-book/#talk', 'talk-first-two']);
        again.$bookmark = '/a-book/#time';
        assert.equal(again.spot, '');
        again.$bookmark = '/a-book/#talk';
        assert.equal(again.spot, '');
    });

    it('a Book that is made again from a Manuscript at another chapter opens that chapter at its beginning', () => {
        manuscript.enter('?edit');
        press('ArrowRight');
        const again = madeAgainAt('/a-book/#time');
        assert.deepEqual([again.$bookmark, again.spot, manuscript.spot], ['/a-book/#time', '', '']);
    });

    it('an address that names a place in a chapter opens it there, and becomes the address of the chapter', () => {
        book.$bookmark = '/a-book/#talk-second-two';
        assert.deepEqual([book.$bookmark, book.spot, entries], ['/a-book/#talk', 'talk-second-two', ['/a-book/#talk']]);
    });

    it('a move to a place in another chapter is one entry of the history, with the address of that chapter', () => {
        book.go('#time-hours');
        assert.deepEqual([book.$bookmark, book.spot, entries], ['/a-book/#time', 'time-hours', ['/a-book/#time']]);
        book.go('/a-book/#time-hours');
        book.go('/a-book/#time');
        assert.deepEqual([book.spot, entries], ['', ['/a-book/#time']]);
    });

    it('a move to the cover loads no page', () => {
        book.go('/a-book/');
        assert.deepEqual([book.$bookmark, book.bookmark === book.cover, entries], ['/a-book/', true, ['/a-book/']]);
    });

    it('a move to another book is left to the browser', () => {
        book.go('/another-book/#talk');
        assert.deepEqual([book.$bookmark, entries], ['/a-book/#talk', ['loaded /another-book/#talk']]);
    });

    it('an address that no chapter has opens no chapter and stays as it is', () => {
        book.$bookmark = '/a-book/#nothing';
        assert.deepEqual([book.$bookmark, book.bookmark, entries], ['/a-book/#nothing', undefined, []]);
    });

    it('a key that is held, or pressed with another key, turns nothing', () => {
        for (const held of ['repeat', 'metaKey', 'ctrlKey', 'shiftKey', 'altKey']) assert.equal(press('ArrowRight', { [held]: true }), false, held);
        assert.deepEqual(did, []);
    });
});
