import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, Fragment, ReactElement, ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { $ } from '@dna-platform/chemistry';
import { Paragraph, TableOfContents, Title } from '@dna-platform/public';
import { Chapter } from './1-on-chapters~code.tsx';
import { Cover } from './1.2-on-covers~code.tsx';
import { $Book, Book } from './2-on-books~code.tsx';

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
