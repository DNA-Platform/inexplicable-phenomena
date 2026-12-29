import { describe, expect, it } from 'vitest';
import { read } from '../.test/galleys';
import { name } from './language';
import { structure } from './structure';
import { wellformed } from './wellformed';

// The promises of the structure about a library that it read, tested on the test library in its own
// folder. The fault fixture in `wellformed.test.ts` proves what the compiler REFUSES. This suite
// proves what the structure FINDS in a valid library: every book, every chapter, every edge with both
// of its ends, and every reference. A structure that found less than the library contains would pass
// every refusal test and still be wrong.
const { found, card } = read();
const made = structure(found);

describe('the test library, read', () => {
    // Seven since U13 of Sprint 109: the seventh, `notes`, has a Cyrillic title, so the library has a book
    // whose every address is in a script other than Latin.
    it('is seven books, and holds together', () => {
        expect(found.books.map(book => book.folder).sort()).toEqual(['libby', 'library', 'manual', 'notes', 'paper', 'persona', 'projects']);
        expect(made.named.get('notes')).toBe('Записки библиотекаря');
        expect(wellformed(made)).toEqual([]);
    });

    it('names every book by its cover and every chapter within its book, each by its title form', () => {
        expect(made.named.get('library')).toBe('The Library');
        expect(made.named.get('paper/1-the-argument.tsx')).toBe('The Argument');
        expect(made.of('A Paper / The Evidence')).toBe('paper/2-the-evidence.tsx');
        expect(made.of('The Evidence')).toBeUndefined();
    });

    // The compiler reads the text of a file and never the code around it. Until Sprint 90 the scanner ran
    // over the raw source of a file, and a form in a comment above the title of a chapter would have named
    // the chapter. The parser now locates the prose and the strings, and the scanner reads only those runs.
    it('never reads a form in a comment, so The Work is named by its title and nothing is refused', () => {
        expect(made.named.get('projects/1-the-work.tsx')).toBe('The Work');
        expect(made.of('Some Projects / A Ghost Title')).toBeUndefined();
        expect(made.refused).toEqual([]);
    });

    // The second title form of a cover is its About, which is the name of the subject that its book represents.
    // Another book can be filed under a book only when that book is about a subject. Doug, 2026-09-25:
    // "Any book can be About something, but that allows other books to then be able to use it as a
    // subject catalogue." In the test library every About repeats the title of its book.
    it('reads a cover\'s second title form as the name of what the book is about', () => {
        expect(made.about).toEqual(new Map([['library', 'The Library'], ['libby', 'Libby'], ['persona', 'A Persona']]));
        expect(made.titledTwice).toEqual([]);
    });

    it('reads a cover that gives its words as naming the book behind them', () => {
        expect(made.authorOf.get('library')).toBe('libby');
        expect(made.subjectOf.get('projects')).toBe('library');
    });

    // A book that is its own subject is the one catalogue edge that is stated from one end. The cover of
    // the book states it, and no table lists the book under itself, because the self-reference IS the type:
    // there is no other end from which to confirm it. An author edge is stated only by its By since
    // 2026-09-25, when Subject collapsed the author syntax. Every other edge has both ends, or it is a fault.
    it('sees every catalogue edge from both of its ends, and every author edge from its By alone', () => {
        const halves: string[] = [];
        for (const edge of made.edges.values()) {
            const ends = new Set(edge.ends.map(end => end.end));
            if (edge.relation === 'author') { expect(ends, `author: ${edge.from} -> ${edge.to}`).toEqual(new Set(['target'])); continue; }
            if (edge.from === edge.to) { halves.push(`${edge.relation}:${edge.from}`); continue; }
            expect(ends, `${edge.relation}: ${edge.from} -> ${edge.to}`).toEqual(new Set(['source', 'target']));
        }
        expect(halves).toEqual(['subject:library']);
    });

    it('colours as authors the one book by its own subject and the books it catalogues', () => {
        expect(made.origin).toBe('libby');
        expect(made.authors).toEqual(new Set(['libby', 'persona']));
    });

    it('reaches a relative reference from where it stands and refuses it from elsewhere', () => {
        expect(made.reaches(name('./The Evidence'), 'paper')).toBe('paper/2-the-evidence.tsx');
        expect(made.reaches(name('./The Evidence'), 'libby')).toBeUndefined();
        expect(made.reaches(name('A Paper / The Evidence'), 'libby')).toBe('paper/2-the-evidence.tsx');
    });

    it('collects every reference written in the file, in a string as much as in prose', () => {
        const said = made.mentions.filter(mention => mention.by === 'paper/1-the-argument.tsx').map(mention => mention.said);
        expect(said).toEqual(['./The Evidence', 'The Library', './The Evidence', 'Some Projects / The Work', 'Libby']);
    });

    // A table is read from the notation and from no element. Doug, 2026-09-25: "You don't need the
    // compiler to check for anything. You can't! They might subclass them. That's why they are in
    // special files." A table lists a chapter by a reference to it, and a book by an answering form.
    it('reads a table\'s listings: its chapters by reference, and a book it catalogues by its answer', () => {
        const listings = [...(made.lists.get('libby')?.values() ?? [])];
        expect(listings.filter(l => l.kind === 'chapter').map(l => l.of).sort())
            .toEqual(['libby/.synopsis.tsx', 'libby/.table.tsx', 'libby/1-who-i-am.tsx', 'libby/2-the-books-i-keep.tsx', 'libby/3-writing-a-theme.tsx']);
        expect(listings.filter(l => l.kind === 'book')).toMatchObject([{ of: 'persona', canonical: true }]);
    });

    // Every table of the test library aggregates the links of its book, Sprint 99: each table refers to every
    // chapter of its book, including itself. This applies to the rendered table of Some Projects and to the
    // written tables.
    it('finds every chapter of every book listed in that book\'s own table', () => {
        const chapters = [...made.spots.values()].filter(spot => spot.kind === 'chapter');
        expect(chapters.length).toBeGreaterThan(20);
        expect(chapters.filter(spot => made.lists.get(spot.book)?.has(spot.id) !== true).map(spot => spot.id)).toEqual([]);
    });
});

describe('the catalogue over it', () => {
    // A chapter is a route of its book. Doug, 2026-09-26: "The book is a static page returned by
    // github pages, the chapters are routes on a local spa."
    it('answers a book with its page and a chapter with a fragment of it, its address the address of its book and then the fragment, Sprint 95, D1', () => {
        expect(card.where('The Library')).toBe('/the-library/');
        expect(card.where('A Paper / The Evidence')).toBe('/a-paper/#the-evidence');
        expect(card.table.routes.find(route => route.name === 'A Paper')?.chapters.map(chapter => chapter.address))
            .toEqual(['/a-paper#synopsis', '/a-paper#table-of-contents', '/a-paper#the-argument', '/a-paper#the-evidence']);
    });

    // Every chapter has its route, and the compiler never checks whether its title is printed. Doug,
    // 2026-09-20: "if you are parsing like that, you have broken polymorphism… The compiler just
    // cares that things are in the right file."
    it('answers a chapter by its route whether or not its title prints', () => {
        expect(made.spots.get('library/.synopsis.tsx')?.kind).toBe('chapter');
        expect(card.where('The Library / Synopsis')).toBe('/the-library/#synopsis');
        expect(card.where('The Library / Table of Contents')).toBe('/the-library/#table-of-contents');
    });

    it('and an anchor a chapter allocates is a spot of its book, reached by name and addressed on its chapter\'s page', () => {
        const anchor = made.spots.get('library/1-the-shelves.tsx#The First Shelf');
        expect(anchor?.kind).toBe('anchor');
        expect(made.of('The Library / The First Shelf')).toBe(anchor?.id);
        expect(card.where('The Library / The First Shelf')).toBe('/the-library/#the-first-shelf');
    });

    it('refuses by non-membership alone', () => {
        expect(card.where('The Evidence')).toBeUndefined();
        expect(card.where('A Paper / Nowhere')).toBeUndefined();
    });
});
