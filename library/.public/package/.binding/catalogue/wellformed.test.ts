import type { Accompanying } from '../inventory/filenames';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import type { Book, Library } from '../inventory/library';
import { structure } from './structure';
import { faults, wellformed } from './wellformed';

// The rules that make a library well-formed, tested against libraries that were built to fail.
//
// Doug, 2026-09-18: ".binder should ship with a test suite of its components." This suite matters
// most, because every check in `wellformed.ts` is a claim about a structure that the existing library
// cannot exercise: Doug's library is valid, so running the compiler on it proves only that the
// compiler reports no fault for a correct library.
//
// Each case is a library that is wrong in exactly one way, and the promise is that the compiler
// reports WHICH way. A suite that asserted only "some fault" would pass with a compiler that reported
// every fault.
//
// The fixture is written in the forms of this code: a chapter is a function that returns its Chapter,
// every title is a title form, and every listing is a reference. The compiler reads the notation and
// no tag, so the elements are present for a reader. One case writes the titles of its chapters in an
// element of a library to prove it. A fixture that does not use the real notation would test a parser
// that is not shipped.

type Made = {
    folder: string;
    name: string;
    // The words that a cover shows, when its title names the book separately from them: `[[ shown ]]( name )`.
    shown?: string;
    author: string;
    catalogue?: string;
    about?: boolean;
    retitled?: string;
    topics?: string[];
    holds?: string[];
    lists?: string[];
    synopsised?: boolean;
    anchors?: string[];
    chapters?: string[];
    titledIn?: string;
    shared?: string[];
    // A file beside the first extra chapter, by identifier and type, and the literals that the chapter
    // writes, so that a file that no literal names, and a literal that names no file, can each be a
    // library that is wrong in one way.
    resource?: string;
    inserts?: string[];
    // The entries of the index in the table of contents, each as written.
    index?: string[];
};

const where = mkdtempSync(join(tmpdir(), 'binder-wellformed-'));
let made = 0;

const page = (lines: string[]): string =>
    `export default () => (\n    <Chapter>\n${lines.map(line => `        ${line}`).join('\n')}\n    </Chapter>\n);\n`;

const built = (books: Made[]): Library => {
    const root = join(where, String(made++));
    const library: Book[] = [];
    for (const one of books) {
        const path = join(root, one.folder);
        mkdirSync(path, { recursive: true });
        writeFileSync(join(path, '.book.tsx'), 'export default class B {}\n');
        writeFileSync(join(path, '.cover.tsx'), page([
            '<Cover />',
            `<Title>${one.shown === undefined ? `[[ ${one.name} ]]` : `[[ ${one.shown} ]]( ${one.name} )`}</Title>`,
            `<Author>${one.author}</Author>`,
            ...(one.catalogue === undefined ? [] : [`<Subject>${one.catalogue}</Subject>`]),
            ...(one.topics ?? []).map(topic => `<Paragraph>${topic}</Paragraph>`),
            ...(one.about === true ? [`<About>[[ ${one.name} ]]</About>`] : []),
            ...(one.retitled === undefined ? [] : [`<About>${one.retitled}</About>`]),
        ]));
        // The synopsis imports its shared resource, as a chapter imports a tool beside it, so the
        // resource counts as used, and the case tests the content of the resource and not its presence.
        writeFileSync(join(path, '.synopsis.tsx'), (one.shared === undefined ? '' : `import './.synopsis.tsx.tsx';\n`) + page([
            '<Synopsis />',
            '<Title>[[ Synopsis ]]</Title>',
            '<Paragraph>What this is.</Paragraph>',
            ...(one.anchors ?? []).map(anchor => `<Paragraph><Mention>[[[ ${anchor} ]]]</Mention> stands here.</Paragraph>`),
        ]));
        const files = ['.book.tsx', '.cover.tsx', '.synopsis.tsx', '.table.tsx'];
        // Any further chapter that a case requests, with the title that the case gives, so that one name
        // can be given to two chapters of one book. The title is written in the element that the case
        // names, which is the element of the framework by default.
        const element = one.titledIn ?? 'Title';
        const resources = new Map<string, Accompanying[]>();
        (one.chapters ?? []).forEach((name, at) => {
            const file = `${9 + at}-chapter.tsx`;
            const inserts = at === 0 ? (one.inserts ?? []).map(form => `<Paragraph>${form}</Paragraph>`) : [];
            writeFileSync(join(path, file), page([`<${element}>[[ ${name} ]]</${element}>`, '<Paragraph>What it says.</Paragraph>', ...inserts]));
            files.push(file);
            if (at === 0 && one.resource !== undefined) {
                const beside = `${9 + at}-chapter.${one.resource}`;
                writeFileSync(join(path, beside), 'export const beside = true;\n');
                const dot = one.resource.lastIndexOf('.');
                resources.set(file, [{ file: beside, identifier: one.resource.slice(0, dot), type: one.resource.slice(dot) }]);
            }
        });
        // A table refers to every chapter of its book and has the answering form for each book that it
        // catalogues, which are the two rules of the compiler for a table. Beside each answering form it
        // refers to the synopsis of that book unless a case omits it. A catalogue can do that, and the
        // compiler required it until Sprint 99.
        const listed = one.lists ?? [one.name, 'Synopsis', 'Table of Contents', ...(one.chapters ?? [])];
        writeFileSync(join(path, '.table.tsx'), page([
            '<TableOfContents />',
            '<Title>[[ Table of Contents ]]</Title>',
            ...listed.map(name => `<Paragraph><Means>$[[ ${name === one.name ? name : `./${name}`} ]]</Means></Paragraph>`),
            ...(one.holds ?? []).map(answer => {
                const of = /\[\[\s*(.*?)\s*\]\]/u.exec(answer)?.[1] ?? answer;
                const synopsis = one.synopsised === false ? '' : ` <Means>$[[ ${of} / Synopsis ]]</Means>`;
                return `<Paragraph><Means>${answer}</Means>${synopsis}</Paragraph>`;
            }),
            ...(one.index ?? []).map(entry => `<Paragraph><Index /><Word><Content>${entry}</Content></Word></Paragraph>`),
        ]));
        // A resource beside the synopsis, with the lines that the case gives.
        if (one.shared !== undefined) {
            writeFileSync(join(path, '.synopsis.tsx.tsx'), page(one.shared));
            resources.set('.synopsis.tsx', [{ file: '.synopsis.tsx.tsx', identifier: 'tsx', type: '.tsx' }]);
        }
        library.push({ folder: one.folder, path, files, resources, unaccounted: [], clashing: [], module: join(path, '.book.tsx') });
    }

    return { root, books: library };
};

const faultsOf = (books: Made[], chosen?: { index: boolean }): string[] => wellformed(structure(built(books)), chosen).map(fault => fault.fault ?? 'SPEC');

// A valid library, and a persona who writes in it. Every case below is this library with one part
// removed, so that a fault names the removed part and not the structure of the test. The library and
// the log are each about themselves, because books are filed under each.
const whole = (): Made[] => [
    { folder: 'the-library', name: 'A Library', author: '*[[ A Log ]]', catalogue: '**[[ A Library ]]', about: true, holds: ['[[ A Log ]]**', '[[ Some Projects ]]**', '[[ A Paper ]]**'] },
    { folder: 'log', name: 'A Log', author: '*[[ A Log ]]', catalogue: '**[[ A Library ]]', about: true, holds: ['[[ A Persona ]]**'] },
    { folder: 'projects', name: 'Some Projects', author: '*[[ A Log ]]', catalogue: '**[[ A Library ]]' },
    { folder: 'persona', name: 'A Persona', author: '*[[ A Log ]]', catalogue: '**[[ A Log ]]' },
    { folder: 'paper', name: 'A Paper', author: '*[[ A Persona ]]', catalogue: '**[[ A Library ]]' },
];

afterAll(() => { rmSync(where, { recursive: true, force: true }); });

describe('a well-formed library', () => {
    it('holds together when a persona writes a paper', () => {
        expect(faultsOf(whole())).toEqual([]);
    });

    // The second title form of a cover names the subject that its book represents, which can differ from
    // its title. Doug, 2026-09-27: "YES a book that represents a subject is not necessarily named a subject. The
    // Encyclopedia of Math might represent the subject of Math!" And on 2026-10-02, when he initialized his
    // library: "Dougs Library will be <About> The Library. The autobiography, to be named, will be
    // <About> The Librarian." `**[[ A Library ]]` therefore files a book under the book that is about A
    // Library, whatever its title, and `*[[ A Log ]]` names the book that is about A Log.
    it('files books under the name a cover says its book is about, which need not be the book\'s title', () => {
        const books = whole();
        books[0].name = 'Dougs Library';
        books[0].about = false;
        books[0].retitled = '[[ A Library ]]';

        expect(faultsOf(books)).toEqual([]);
    });

    it('grounds the library in an autobiography whose author is the name its cover says it is about', () => {
        const books = whole();
        books[1].name = 'The Autobiography';
        books[1].about = false;
        books[1].retitled = '[[ A Log ]]';
        books[0].holds = ['[[ The Autobiography ]]**', '[[ Some Projects ]]**', '[[ A Paper ]]**'];

        expect(faultsOf(books)).toEqual([]);
    });

    it('lets two books catalogue each other topically, which is not a cycle to be afraid of', () => {
        const books = whole();
        books[2].topics = ['***[[ A Paper ]]'];
        books[4].topics = ['***[[ Some Projects ]]'];
        books[2].holds = ['[[ A Paper ]]***'];
        books[4].holds = ['[[ Some Projects ]]***'];

        expect(faultsOf(books)).toEqual([]);
    });

    // The compiler reads the form and never the tag. Doug, 2026-09-25: "You can't! They might
    // subclass them. That's why they are in special files."
    it('reads a chapter titled in a library\'s own element exactly as one titled in the framework\'s', () => {
        const books = whole();
        books[2].chapters = ['The Work'];
        books[2].titledIn = 'MyTitle';

        expect(faultsOf(books)).toEqual([]);
    });
});

// The books that may be an author, in the two clauses that Doug gave on 2026-09-25: "1. A book that is by
// its subject - There can be only one of those 2. Any book catalogued by one that is a subject."
describe('authorship', () => {
    it('raises a fault for a persona the library catalogues, since only the autobiography\'s books may author', () => {
        const books = whole();
        books[3].catalogue = '**[[ A Library ]]';
        books[1].holds = [];
        books[0].holds = [...(books[0].holds ?? []), '[[ A Persona ]]**'];

        expect(faultsOf(books)).toEqual([faults.mayNotAuthor]);
    });

    // A second persona under the log may be an author, although it names the first persona as its own author.
    it('lets a book catalogued by the autobiography write, whoever it names as its own author', () => {
        const books: Made[] = [...whole(), { folder: 'second', name: 'A Second Persona', author: '*[[ A Persona ]]', catalogue: '**[[ A Log ]]' }];
        books[1].holds = [...(books[1].holds ?? []), '[[ A Second Persona ]]**'];
        books[2].author = '*[[ A Second Persona ]]';

        expect(faultsOf(books)).toEqual([]);
    });

    // The rule covers one step and not a chain: a diary that the persona catalogues is two steps under the
    // log, so the persona may be an author and the diary may not.
    it('lets no book write whose subject is not the autobiography, however near it stands', () => {
        const books: Made[] = [...whole(), { folder: 'diary', name: 'A Diary', author: '*[[ A Persona ]]', catalogue: '**[[ A Persona ]]' }];
        books[3].about = true;
        books[3].holds = ['[[ A Diary ]]**'];
        books[4].author = '*[[ A Diary ]]';

        const said = wellformed(structure(built(books)));
        expect(said.map(fault => fault.fault)).toEqual([faults.mayNotAuthor]);
        expect(said[0].says).toContain('"A Diary" is catalogued by "A Persona", which is not the one book by its own subject');
    });

    it('reports an author answered in a table, since the notation has no such form', () => {
        const books = whole();
        books[3].holds = ['[[ A Paper ]]*'];

        expect(faultsOf(books)).toEqual([faults.malformed]);
    });

    it('raises a fault for a second book by its own subject, since there can be only one of those', () => {
        const books = whole();
        books[2].author = '*[[ Some Projects ]]';

        expect(faultsOf(books)).toContain(faults.twoSelfAuthors);
    });
});

describe('the catalogue', () => {
    it('raises a catalogue that does not answer for a book standing under it', () => {
        const books = whole();
        books[0].holds = ['[[ A Log ]]**', '[[ A Paper ]]**'];

        expect(faultsOf(books)).toEqual([faults.notListed]);
    });

    // Doug, 2026-09-25: "Any book can be About something, but that allows other books to then be able
    // to use it as a subject catalogue."
    it('raises a book filed under one that is about nothing', () => {
        const books = whole();
        books[1].about = false;

        const said = wellformed(structure(built(books)));
        expect(said.map(fault => fault.fault)).toEqual([faults.notASubject]);
        expect(said[0].says).toContain('files "A Persona" under "A Log", which is about nothing');
    });

    // An anchor is a name, as the name of a chapter is, and the rule that reports two chapters with one name
    // also reports an anchor allocated with the name of a chapter, once for each of the two allocations.
    // Doug, 2026-09-20: "Chapters & mentions per book, book titles across the library. These are hard
    // constraints otherwise the reference can't work."
    it('raises two chapters answering to one name in one book', () => {
        const books = whole();
        books[2].chapters = ['Synopsis'];

        expect(faultsOf(books)).toEqual([faults.duplicateTitle, faults.duplicateTitle]);
    });

    it('raises a name that answers twice in one book — an anchor allocated under a chapter\'s name', () => {
        const books = whole();
        books[2].anchors = ['Synopsis'];

        expect(faultsOf(books)).toEqual([faults.duplicateTitle, faults.duplicateTitle]);
    });


    // Doug, 2026-09-20: "it should also refuse when nothing references a mention in the whole
    // library. It is unnecessary in that case and we want a compact library."
    it('raises a mention that nothing in the library refers to', () => {
        const books = whole();
        books[2].anchors = ['A Shelf'];

        expect(faultsOf(books)).toEqual([faults.unreferencedMention]);
    });

    it('raises a table that lists what its book does not hold, as a reference to nothing', () => {
        const books = whole();
        books[2].lists = ['Some Projects', 'Synopsis', 'Table of Contents', 'Nowhere'];

        expect(faultsOf(books)).toEqual([faults.unknownReference]);
    });
});

// The table of contents aggregates the links. Doug, 2026-10-05: "The table needs to refer to all
// chapters including itself. Might as well be there, though frequently it will be placed in some
// interesting place. And it should refer to all books." And about the way to check it: "We can't have the
// binder validate TSX. It uses its templating language to validate, and the writer can use that
// anywhere." Each case is the valid library with one link removed from one table.
describe('a table of contents, the link aggregator', () => {
    it('holds when every table refers to every chapter of its book and answers for every book of its subject', () => {
        const books = whole();
        books[2].chapters = ['The Work'];

        expect(faultsOf(books)).toEqual([]);
    });

    it('raises a table that leaves out a chapter of its own book, naming the chapter and the reference it owes', () => {
        const books = whole();
        books[2].chapters = ['The Work'];
        books[2].lists = ['Some Projects', 'Synopsis', 'Table of Contents'];

        const said = wellformed(structure(built(books)));
        expect(said.map(fault => fault.fault)).toEqual([faults.chapterNotListed]);
        expect(said[0].says).toContain('"The Work" is a chapter of "Some Projects" and its table of contents does not refer to it');
        expect(said[0].says).toContain('$[[ ./The Work ]]');
        expect(said[0].file).toMatch(/\.table\.tsx$/u);
    });

    it('raises a table that leaves out its book\'s synopsis', () => {
        const books = whole();
        books[2].lists = ['Some Projects', 'Table of Contents'];

        expect(faultsOf(books)).toEqual([faults.chapterNotListed]);
    });

    it('raises a table that leaves out itself', () => {
        const books = whole();
        books[2].lists = ['Some Projects', 'Synopsis'];

        expect(faultsOf(books)).toEqual([faults.chapterNotListed]);
    });

    it('does not ask a table to refer to its own book, which its cover names', () => {
        const books = whole();
        books[2].lists = ['Synopsis', 'Table of Contents'];

        expect(faultsOf(books)).toEqual([]);
    });

    it('counts a link where it is written in the table, and not one written in a chapter', () => {
        const books = whole();
        books[2].chapters = ['The Work'];
        books[2].inserts = ['$[[ ./Synopsis ]]'];
        books[2].lists = ['Some Projects', 'Table of Contents', 'The Work'];

        expect(faultsOf(books)).toEqual([faults.chapterNotListed]);
    });

    it('reads the chapters by their title forms, whatever element a library titles them in', () => {
        const titled = whole();
        titled[2].titledIn = 'MyTitle';
        titled[2].chapters = ['The Work'];
        expect(faultsOf(titled)).toEqual([]);

        const left = whole();
        left[2].titledIn = 'MyTitle';
        left[2].chapters = ['The Work'];
        left[2].lists = ['Some Projects', 'Synopsis', 'Table of Contents'];
        expect(faultsOf(left)).toEqual([faults.chapterNotListed]);
    });

    it('does not ask for a place named in a chapter, since a place is not a chapter', () => {
        const books = whole();
        books[2].anchors = ['A Shelf'];
        books[2].chapters = ['The Work'];
        books[2].inserts = ['$[[ ./A Shelf ]]'];

        expect(faultsOf(books)).toEqual([]);
    });

    it('raises a catalogue\'s table that leaves out a book of its subject, naming the book and the answer it owes', () => {
        const books = whole();
        books[0].holds = ['[[ A Log ]]**', '[[ A Paper ]]**'];

        const said = wellformed(structure(built(books)));
        expect(said.map(fault => fault.fault)).toEqual([faults.notListed]);
        expect(said[0].says).toContain('"Some Projects" says its catalogue is "A Library"');
        expect(said[0].says).toContain('[[ Some Projects ]]**');
    });

    it('raises an answer for a book that is written anywhere but the table', () => {
        const books = whole();
        books[0].holds = ['[[ A Log ]]**', '[[ A Paper ]]**'];
        books[0].topics = ['[[ Some Projects ]]**'];

        expect(faultsOf(books)).toEqual([faults.notInTheTable]);
    });

    // The synopsis rule was removed in Sprint 99. Doug, 2026-10-05: "The synopsis rule can go if the chapter
    // rule is there right because the synopsis will have to be there?" It will be there: every book has a
    // synopsis, and its own table refers to it. A row of a catalogue can therefore be only a link.
    it('asks a catalogue\'s table for a link to each book and for nothing into it', () => {
        const books = whole();
        books[0].synopsised = false;
        books[1].synopsised = false;

        expect(faultsOf(books)).toEqual([]);
        expect(Object.values(faults)).not.toContain('NO-SYNOPSIS');
        expect(Object.values(faults)).toHaveLength(24);
    });

    it('asks a topical catalogue for the same and no more', () => {
        const books = whole();
        books[4].topics = ['***[[ Some Projects ]]'];
        books[2].about = true;
        books[2].holds = ['[[ A Paper ]]***'];
        books[2].synopsised = false;

        expect(faultsOf(books)).toEqual([]);
    });
});

// The principles of a URL, each as a scenario that the compiler reports. Doug, 2026-09-20: "Use
// principles of urls. Do you ever get the same? Then validate that that scenario is impossible."
describe('one address, one thing', () => {
    // Not `A. Paper`: a title is now parsed with the notation, in which `.` escapes what follows it.
    it('raises two books whose names meet at one path', () => {
        const books = whole();
        books[2].name = 'A-Paper';

        expect(new Set(faultsOf(books))).toEqual(new Set([faults.sameAddress]));
    });

    it('raises two chapters of one book whose names meet at one fragment', () => {
        const books = whole();
        books[2].chapters = ['Table Of Contents'];

        expect(faultsOf(books)).toEqual([faults.sameAddress, faults.sameAddress]);
    });

    it('raises a chapter titled with its own book\'s name, because the cover already answers to it', () => {
        const books = whole();
        books[2].chapters = ['Some Projects'];

        expect(faultsOf(books)).toEqual([faults.sameAddress, faults.sameAddress]);
    });

    // The address of a cover is the address of its book and has no fragment, so the page gives the title of the
    // cover the id that its shown words produce. Sprint 111, U17. A conversation has the key `claude--<title>--<id>`
    // and shows its title, and a chapter of it with that title as its name would have the same id on the same page.
    it('raises a cover shown in the words a chapter of its book is called, since both wear one id on its page', () => {
        const books = whole();
        books[2].shown = 'The Projects';
        books[2].chapters = ['The Projects'];

        expect(faultsOf(books)).toEqual([faults.sameAddress, faults.sameAddress]);
    });

    it('lets a cover be shown in words apart from its name, when no chapter of its book is called them', () => {
        const books = whole();
        books[2].shown = 'The Projects';
        books[2].chapters = ['A Plan'];

        expect(faultsOf(books)).toEqual([]);
    });

    it('raises a cover shown in words that leave no id', () => {
        const books = whole();
        books[2].shown = '🎉';

        expect(faultsOf(books)).toEqual([faults.noAddress]);
    });

    it('raises a name that leaves no address', () => {
        const books = whole();
        books[2].chapters = ['???'];

        expect(faultsOf(books)).toEqual([faults.noAddress]);
    });

    it('raises a book that would stand where the binder writes', () => {
        const books = whole();
        books[2].name = 'Assets';

        expect(faultsOf(books)).toContain(faults.reservedAddress);
    });

    it('reads no resource, so one holding a title and a mention names nothing and raises nothing', () => {
        const books = whole();
        books[2].shared = ['<Title>[[ A Shared Title ]]</Title>', '<Paragraph><Mention>[[[ A Shared Spot ]]]</Mention> stands here.</Paragraph>'];

        expect(faultsOf(books)).toEqual([]);
    });
});

describe('names', () => {
    it('raises two books answering to one name', () => {
        const books = whole();
        books[2].name = 'A Paper';

        expect(new Set(faultsOf(books))).toEqual(new Set([faults.duplicateTitle]));
    });

    // A file has one title. The second title form of a cover is its About and names its own book. A second
    // title form that names another book is a second title.
    it('raises a cover whose second title form names another book', () => {
        const books = whole();
        books[2].retitled = '[[ A Paper ]]';

        expect(faultsOf(books)).toEqual([faults.titledTwice]);
    });

    // One book represents a subject. Two covers that state that their books are about one name are two books,
    // and a reference can resolve to only one.
    it('raises two covers saying their books are about one name', () => {
        const books = whole();
        books[2].retitled = '[[ A Subject ]]';
        books[4].retitled = '[[ A Subject ]]';

        expect(faultsOf(books)).toEqual([faults.titledTwice, faults.titledTwice]);
    });

    it('raises a form the notation does not have', () => {
        const books = whole();
        books[4].author = '*[[ A Persona ]]**';

        expect(faultsOf(books)).toEqual([faults.malformed]);
    });
});

// The catalogue of the library is required. Doug, 2026-10-02, when he initialized his library: "I want you to
// make sure that the compiler enforces that we need to have a library catalogue." The top book is filed
// under its subject, which is itself. A book that is filed under no book is not a library: it is a book
// that is not filed.
describe('the library catalogue', () => {
    it('raises a top filed under nothing, since the library\'s own catalogue stands under itself', () => {
        const books = whole();
        books[0].catalogue = undefined;

        const said = wellformed(structure(built(books)));
        expect(said.map(fault => fault.fault)).toEqual([faults.noLibrary]);
        expect(said[0].says).toContain('does not catalogue itself');
    });

    it('raises a book filed under nothing beside the library, as a second root', () => {
        const books = whole();
        books[2].catalogue = undefined;
        books[0].holds = ['[[ A Log ]]**', '[[ A Paper ]]**'];

        expect(faultsOf(books)).toEqual([faults.twoLibraries, faults.twoLibraries]);
    });
});

// A literal names a file beside its chapter, and a literal names every file beside a chapter. Sprint 92, on
// Doug's decision: "the compiler can now enforce that all resources are used… every resource file
// (except this, which is optional) must be specified."
describe('the files beside a chapter', () => {
    it('holds together when a chapter inserts the file beside it, and when it inserts its own source', () => {
        const books = whole();
        books[2].chapters = ['A Chapter'];
        books[2].resource = 'code.ts';
        books[2].inserts = ['![[ code.ts ]]', '![[ this ]]'];

        expect(faultsOf(books)).toEqual([]);
    });

    // Doug, 2026-10-15: "We absolutely need to support tsx as a resource type, and any other extension
    // too." A file of an unknown type is valid when a chapter inserts it. A stray backup file is reported as unused.
    it('holds together a file of any type the chapter inserts, and raises a stray one it does not', () => {
        const inserted = whole();
        inserted[2].chapters = ['A Chapter'];
        inserted[2].resource = 'artifact.jsx';
        inserted[2].inserts = ['![[ artifact.jsx ]]'];
        const stray = whole();
        stray[2].chapters = ['A Chapter'];
        stray[2].resource = 'tsx.bak';

        expect(faultsOf(inserted)).toEqual([]);
        expect(faultsOf(stray)).toEqual([faults.unusedFile]);
    });

    it('raises a file beside a chapter that nothing in the chapter inserts', () => {
        const books = whole();
        books[2].chapters = ['A Chapter'];
        books[2].resource = 'code.ts';

        expect(faultsOf(books)).toEqual([faults.unusedFile]);
    });

    it('raises a literal naming a file the chapter does not have', () => {
        const books = whole();
        books[2].chapters = ['A Chapter'];
        books[2].inserts = ['![[ missing.ts ]]'];

        expect(faultsOf(books)).toEqual([faults.unknownFile]);
    });

    it('raises a literal with a words half, one reaching across chapters, and one in a string, each by name', () => {
        const books = whole();
        books[2].chapters = ['A Chapter'];
        books[2].resource = 'code.ts';
        books[2].inserts = ['![[ words ]]( code.ts )', '![[ ./other.code.ts ]]', "{'![[ code.ts ]]'}"];

        expect(faultsOf(books)).toEqual([faults.malformed, faults.malformed, faults.malformed, faults.unusedFile]);
    });

    it('reads no resource, so a literal in one inserts nothing and raises nothing', () => {
        const books = whole();
        books[2].shared = ['<Paragraph>![[ this ]]</Paragraph>'];

        expect(faultsOf(books)).toEqual([]);
    });
});

// An index is the part of a table of contents that lists the files beside each chapter. Doug, 2027-01-01, on this
// check: "We want it enforcing what is in the book". An entry for a file that does not exist is refused in every
// library. A file that the index leaves out is refused in a library that has set `index`, because a library may
// have no index at all.
describe('the index of a table of contents', () => {
    const having = (index: string[]): Made[] => {
        const books = whole();
        books[2].chapters = ['The Work', 'The Plan'];
        books[2].resource = 'code.ts';
        books[2].inserts = ['![[ code.ts ]]'];
        books[2].index = index;

        return books;
    };

    it('holds together when it lists every file beside a chapter', () => {
        expect(faultsOf(having(['$[[ code.ts ]]( ./The Work )']), { index: true })).toEqual([]);
        expect(faultsOf(having(['$[[ code.ts ]]( ./The Work )']))).toEqual([]);
    });

    it('raises an entry for a file that its chapter does not have, in every library, naming the file and the chapter', () => {
        const books = having(['$[[ code.ts ]]( ./The Work )', '$[[ regions.json ]]( ./The Work )']);

        expect(faultsOf(books)).toEqual([faults.unknownFile]);
        const said = wellformed(structure(built(books)), { index: true });
        expect(said.map(fault => fault.fault)).toEqual([faults.unknownFile]);
        expect(said[0].says).toContain('"regions.json" beside "The Work"');
        expect(said[0].file).toMatch(/\.table\.tsx$/u);
    });

    it('raises a file that it leaves out, in a library that has an index, with the entry to write', () => {
        const said = wellformed(structure(built(having([]))), { index: true });

        expect(said.map(fault => fault.fault)).toEqual([faults.fileNotListed]);
        expect(said[0].says).toContain('9-chapter.code.ts');
        expect(said[0].says).toContain('$[[ code.ts ]]( ./The Work )');
        expect(said[0].file).toMatch(/\.table\.tsx$/u);
    });

    it('asks nothing of a library that has no index', () => {
        expect(faultsOf(having([]))).toEqual([]);
        expect(faultsOf(having([]), { index: false })).toEqual([]);
    });

    it('raises a file listed under another chapter twice, as an entry for no file and as a file left out', () => {
        expect(faultsOf(having(['$[[ code.ts ]]( ./The Plan )']), { index: true })).toEqual([faults.unknownFile, faults.fileNotListed]);
    });

    it('reads the table of the book and no other, so an entry in another book lists nothing', () => {
        const books = having([]);
        books[4].index = ['$[[ code.ts ]]( Some Projects / The Work )'];

        expect(faultsOf(books, { index: true })).toEqual([faults.fileNotListed]);
    });

    it('asks for a file beside a dot-chapter as well', () => {
        const books = whole();
        books[2].shared = ['<Paragraph>What it says.</Paragraph>'];
        expect(faultsOf(books, { index: true })).toEqual([faults.fileNotListed]);

        books[2].index = ['$[[ tsx.tsx ]]( ./Synopsis )'];
        expect(faultsOf(books, { index: true })).toEqual([]);
    });

    it('checks no entry that names a class, since a class is not a file', () => {
        expect(faultsOf(having(['$[[ code.ts ]]( ./The Work )', '$[[ Sheet ]]( ./The Work )']), { index: true })).toEqual([]);
    });

    // A title may look like a file, because a library imports the titles of conversations. `.Doug` is how the
    // catalogue of the public library shows the title of a book.
    it('reads a link that shows the title of its chapter as a link, whatever the title looks like', () => {
        const books = having(['$[[ code.ts ]]( ./The Work )', '$[[ Node.js ]]( ./Node..js )', '$[[ .Doug ]]( ./The Plan )']);
        books[2].chapters = ['The Work', 'The Plan', 'Node..js'];

        expect(faultsOf(books, { index: true })).toEqual([]);
    });
});

// This case caught a real regression. When the structure changed to reading elements, four of the
// cases above passed wrongly: the structure found no books, and every check passed with no input.
describe('a library the compiler could not read', () => {
    it('is a fault and never a pass', () => {
        expect(faultsOf([])).toEqual([faults.noLibrary]);
    });
});
