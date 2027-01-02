import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Chapter, Content, Heading, Paragraph, Section, Title, Word } from '@dna-platform/public';
import { Chapter } from './1-on-chapters~code.tsx';
import { TableOfContents } from './1.1-on-contents~code.tsx';
import { Cover } from './1.2-on-covers~code.tsx';
import { turns } from './1.3-on-navigations~code.tsx';
import { Fold } from './1.4-on-parts~code.tsx';
import { $Book, Book } from './2-on-books~code.tsx';
import { Index } from './2.4.10-on-indexes~code.tsx';

const link = (chapter: string, name = chapter): string => `[${name}](/a-book/#${chapter.toLowerCase()})`;
const entry = (name: string): ReactNode => createElement(Paragraph, { key: name }, createElement(Content, null, link(name)));
const index = (chapter: string, ...names: string[]): ReactNode =>
    createElement(Paragraph, { key: names.join() }, createElement(Index), ...names.map(name => createElement(Word, { key: name }, createElement(Content, null, link(chapter, name)))));
const chapter = (name: string): ReactNode => createElement(Chapter, { key: name }, createElement(Title, null, link(name)));

const bookWith = (...contents: ReactNode[]): $Book => $(createElement(Book, null,
    createElement(Chapter, { key: 'cover' }, createElement(Cover), createElement(Title, null, '[A Book](/a-book/)')),
    createElement(Chapter, { key: 'contents' }, createElement(TableOfContents), createElement(Title, null, '[Contents](/a-book/#contents)'), ...contents),
    chapter('Shapes'), chapter('Circles'), chapter('Squares')) as never) as unknown as $Book;

const named = (book: $Book): [string, string | undefined][] => [...book.index].map(([name, chapter]) => [name, chapter.title?.name]);

const names = (chapters: { title?: { name: string } }[]): (string | undefined)[] => chapters.map(({ title }) => title?.name);
const walked = (book: $Book, turn: 'next' | 'previous', from?: $Chapter): (string | undefined)[] => {
    const passed: $Chapter[] = [];
    for (let at = from; at !== undefined && !passed.includes(at); at = at[turn]) passed.push(at);
    return names(passed);
};

describe('the order of the chapters of a Book', () => {
    const contents = (): ReactNode => createElement(Section, { key: 'one' }, createElement(Heading, null, 'Chapters'), entry('Circles'), index('Circles', 'code.tsx', 'Circle'), entry('Squares'), entry('Shapes'));

    it('is the order of the contents, and not the order of the files [see: TableOfContents:chapters, On Chapters:this.turn(1)]', () => {
        const book = bookWith(contents());
        assert.deepEqual(names(book.text.find($Chapter)), ['A Book', 'Contents', 'Shapes', 'Circles', 'Squares']);
        assert.deepEqual(walked(book, 'next', book.cover), ['A Book', 'Contents', 'Circles', 'Squares', 'Shapes']);
    });

    it('is the same order backwards [see: On Chapters:this.turn(-1)]', () => {
        const book = bookWith(contents());
        assert.deepEqual(walked(book, 'previous', book.text.find($Chapter)[2]), ['Shapes', 'Squares', 'Circles', 'Contents', 'A Book']);
    });

    it('goes into a part and out of it [see: TableOfContents:const named]', () => {
        const book = bookWith(createElement(Section, { key: 'one' }, createElement(Fold, null, link('Squares')), createElement(Section, { key: 'two' }, createElement(Fold, null, link('Circles')))), createElement(Section, { key: 'three' }, createElement(Heading, null, 'More'), entry('Shapes')));
        assert.deepEqual(walked(book, 'next', book.table), ['Contents', 'Squares', 'Circles', 'Shapes']);
    });

    it('has a chapter once, where the contents name it first [see: TableOfContents:new Set(]', () => {
        const book = bookWith(createElement(Section, { key: 'one' }, createElement(Heading, null, createElement(Content, null, link('Squares', 'Chapters'))), entry('Circles'), entry('Squares'), entry('Shapes')));
        assert.deepEqual(walked(book, 'next', book.table), ['Contents', 'Squares', 'Circles', 'Shapes']);
    });

    it('keeps a chapter that the contents leave out, after the others [see: TableOfContents:...chapters]', () => {
        const book = bookWith(createElement(Section, { key: 'one' }, createElement(Heading, null, 'Chapters'), entry('Squares')));
        assert.deepEqual(walked(book, 'next', book.table), ['Contents', 'Squares', 'Shapes', 'Circles']);
    });

    it('is in the arrows at the foot of a chapter [see: On Navigations:function turns, Chapter:turn]', () => {
        const book = bookWith(contents());
        const circles = book.text.find($Chapter)[3];
        assert.deepEqual(turns(circles, book).map(turn => turn.key), ['previous', 'table', 'next']);
        assert.deepEqual([circles.previous, circles.next].map(({ mention }) => mention?.identifier), ['/a-book/#contents', '/a-book/#squares']);
    });
});

describe('the index of a Book', () => {
    it('has each name that the contents give, with the chapter that the name links to [see: TableOfContents:index, Index:entries]', () => {
        const book = bookWith(createElement(Section, { key: 'one' }, createElement(Heading, null, 'Chapters'), entry('Circles'), index('Circles', 'Circle', 'Arc'), entry('Squares'), index('Squares', 'Square')));
        assert.deepEqual(named(book), [['Circle', 'Circles'], ['Arc', 'Circles'], ['Square', 'Squares']]);
    });

    it('has the names of a part, and of an entry inside a part [see: TableOfContents:const within]', () => {
        const book = bookWith(createElement(Section, { key: 'one' }, createElement(Fold, null, link('Shapes')), index('Shapes', 'Shape'), createElement(Section, { key: 'two' }, createElement(Fold, null, link('Circles')), index('Circles', 'Circle'))));
        assert.deepEqual(named(book), [['Shape', 'Shapes'], ['Circle', 'Circles']]);
    });

    it('has no file, because every chapter can have a file with the same name [see: Index:names]', () => {
        const book = bookWith(createElement(Section, { key: 'one' }, createElement(Heading, null, 'Chapters'), entry('Circles'), index('Circles', 'code.tsx', 'Circle')));
        assert.deepEqual(named(book), [['Circle', 'Circles']]);
    });

    it('is empty where the contents name nothing [see: TableOfContents:const indexes]', () => {
        assert.deepEqual(named(bookWith(createElement(Section, { key: 'one' }, createElement(Heading, null, 'Chapters'), entry('Circles')))), []);
    });
});
