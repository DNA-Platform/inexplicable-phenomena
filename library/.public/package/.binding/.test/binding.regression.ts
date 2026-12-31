import { existsSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import puppeteer, { type Browser, type Page } from 'puppeteer';
import { preview, type PreviewServer } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { configure } from '../configuration/configuration';
import { byAddress } from '../inventory/filenames';
import { walk } from '../inventory/walk';
import { catalogue } from '../catalogue/catalogue';
import { placeOf } from '../rendering/place';
import { proof } from '../specification/proof';
import { bound, home, pulled, type Galley } from './galleys';

// The whole binder, from start to end, with a library that is known to be correct.
//
// This is the regression suite: every phase of a bind runs on the test library, and the tests read
// the output. It replaced `specification/rendering.test.ts`, which ran the same checks on the library
// that contained the binder. The folder of the binder itself is not in a library, so that suite could
// not run in the folder of the binder.
//
// The suite is slow compared with a unit test, because a bind is slow. For that reason it is a
// separate project with its own script, and `npm test` does not run it.
//
// The suite reads the output of this code. A Means renders its text in its own element inside the
// anchor that its Reference provides, and the text of its annotations is inside that element too, so
// a test matches an anchor by its address and the first words of its text, never by the words alone.
const galley = pulled();
afterAll(() => { galley.remove(); });

// The output of a bind, whether or not it finished: the phases are on one stream and the faults are on the other.
const printed = (galley: Galley): string => {
    try {
        return bound(galley);
    } catch (error) {
        const failed = error as { stdout?: string; stderr?: string };
        return `${failed.stdout ?? ''}${failed.stderr ?? ''}`;
    }
};

describe('a bind of the test library', () => {
    const chosen = configure(galley.binding);
    const found = walk(galley.library, chosen);
    const table = catalogue(found, chosen).table;
    const page = (name: string): string => readFileSync(placeOf(galley.face, table.routes.find(route => route.name === name)!), 'utf8');
    // The sheet is a file since U8 of Sprint 95, named by its content and linked from the head of the page.
    const linked = (html: string): string => html.match(/<link rel="stylesheet" href="[^"]*?(sheets\/[0-9a-f]+\.css)" data-prerendered \/>/u)?.[1] ?? '';
    const sheetOf = (html: string): string => readFileSync(join(galley.face, linked(html)), 'utf8');
    // The page of a chapter is the page of its book since U9 of Sprint 95: one page for each book, with every chapter in its print.
    const chapterPage = (book: string, chapter: string): string => {
        expect(table.routes.find(route => route.name === book)!.chapters.find(one => one.name === chapter)).toBeDefined();
        return page(book);
    };

    // Doug, 2026-09-25: "in ..public, we drop the v1 dependency in our test library this sprint."
    it('binds with this code, the package the repository links, and no other', () => {
        const at = createRequire(join(galley.binding, 'package.json')).resolve('@dna-platform/public');
        expect(realpathSync(at).startsWith(realpathSync(resolve(home, '..')))).toBe(true);
    });

    it('runs every phase, specify among them, and finishes', () => {
        const said = bound(galley);
        expect(said).toMatch(/^specify +\d+ books? read/mu);
        expect(said).toMatch(/^bound /mu);
    });

    // A literal is inserted as written. Doug, 2026-09-28: "it is the version written that is used not the
    // version modified." Every file that the manual prints in a Code figure is on the page of its chapter
    // exactly as it is on the disk, so the transform did not change the raw module from which the Append
    // was created. The test adds no marker to a file of the manual: it compares the files themselves.
    it('printed every file the manual holds exactly as written on disk', () => {
        const manual = found.books.find(book => book.folder === 'manual')!;
        const route = table.routes.find(one => one.name === 'The Library Reference Manual')!;
        const decoded = (html: string): string => html.replace(/<[^>]*>/gu, '').replace(/&(lt|gt|amp|quot|#x27|#39);/gu, (_, held: string) => ({ lt: '<', gt: '>', amp: '&', quot: '"', '#x27': "'", '#39': "'" })[held]!);
        // Every chapter is on the one page of the book since U9 of Sprint 95, so the test reads every printed file from that page.
        const blocks = [...readFileSync(placeOf(galley.face, route), 'utf8').matchAll(/<code[^>]*>([\s\S]*?)<\/code>/gu)].map(match => decoded(match[1]));
        let printed = 0;
        for (const [chapter, files] of manual.resources)
            for (const one of files.filter(file => file.type === '.tsx')) {
                const title = readFileSync(join(manual.path, chapter), 'utf8').match(/(?<!!)\[\[ (.+?) \]\]/u)![1];
                expect(route.chapters.find(each => each.name === title), `${chapter} is a chapter of the manual`).toBeDefined();
                expect(blocks, `${chapter} prints ${one.file}`).toContain(readFileSync(join(manual.path, one.file), 'utf8'));
                printed++;
            }
        expect(printed).toBeGreaterThanOrEqual(5);
    });

    // One page for each book. Sprint 95, D1, Doug: "It is one page per book for sure. Chapters and mentions are more
    // like bookmarks within the book that one can link to." There is a page at the address of every book with the
    // whole book, with the text of every chapter in its print for a crawler, and no page at the address of a chapter.
    // The slug preserves every alphabet. Doug decided this on 2026-10-13 for the names of his imported conversations,
    // two of which have Cyrillic titles. A book with a Cyrillic title has a Cyrillic address, its chapter has a
    // Cyrillic fragment, and the proof follows links to both. Sprint 109, U13.
    it('bound a book titled in Cyrillic at its own letters, its chapter a Cyrillic fragment, and the catalogue links it', () => {
        const route = table.routes.find(one => one.name === 'Записки библиотекаря')!;
        expect(route.address).toBe('/записки-библиотекаря');
        expect(route.chapters.find(one => one.name === 'О книгах')?.address).toBe('/записки-библиотекаря#о-книгах');
        const notes = page('Записки библиотекаря');
        expect(notes).toContain('id="о-книгах"');
        expect(notes).toContain('id="что-такое-книга"');
        expect(page('The Library')).toContain('href="/записки-библиотекаря/"');
    });

    it('wrote one page per book holding every chapter, a fragment the chapter\'s address, and no page for a chapter', () => {
        for (const route of table.routes) {
            const at = placeOf(galley.face, route);
            expect(existsSync(at), `${route.name} was not rendered at ${at}`).toBe(true);
            const html = readFileSync(at, 'utf8');
            expect(html, `${route.name} left #root empty`).not.toContain('<div id="root"></div>');
            expect(html, `${route.name}'s head does not carry the arrival`).toContain('(document,location.hash);</script>');
            for (const chapter of route.chapters) {
                expect(chapter.address).toBe(`${route.address}#${chapter.address.split('#')[1]}`);
                expect(html, `${chapter.name} is not in ${route.name}'s print`).toContain(`id="${chapter.address.split('#')[1]}"`);
                expect(existsSync(join(galley.face, chapter.address.split('#')[1], 'index.html')), `${chapter.name} was rendered as a page of its own`).toBe(false);
            }
        }
        // The folders of the face: a page for each book, the assets, the sheets, and for a book that has them, its pictures since Sprint 89 and its documents since Sprint 125.
        const placed = found.books.filter(book => [...book.resources.values()].flat().some(one => byAddress(one.type))).map(book => book.folder);
        expect(readdirSync(galley.face).filter(name => !name.includes('.')).sort()).toEqual([...table.routes.map(route => route.address.slice(1)), 'assets', 'sheets', ...placed].sort());
    });

    // A document is served as its own file, Sprint 125: the PDF beside the chapter of the manual is copied beside the
    // pages of the manual, as a picture is, and its bytes are in no page and in no module of the bundle, which is the
    // meaning of "never inlined" on the disk.
    it('placed the document beside the manual\'s pages at its address and put none of its bytes in the pages or the bundle', () => {
        expect(existsSync(join(galley.face, 'manual', '6-the-mark-and-the-photograph.pdf'))).toBe(true);
        const beneath = (folder: string): string[] => readdirSync(folder, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? beneath(join(folder, entry.name)) : [join(folder, entry.name)]);
        const written = [...table.routes.map(route => placeOf(galley.face, route)), ...beneath(join(galley.face, 'assets'))];
        for (const file of written) expect(readFileSync(file, 'latin1'), `${file} carries the document's bytes`).not.toContain('%PDF-');
    });

    it('wrote pages the browser will build as sent, whose every link leads to an id worn once', () => {
        const pages = table.routes.map(one => placeOf(galley.face, one).slice(galley.face.length + 1).split('\\').join('/'));
        expect(proof(galley.face, [...pages, 'index.html'], chosen.resolution.base)).toEqual([]);
    });

    it('resolved every reference to the address the page carries', () => {
        const paper = page('A Paper');
        expect(paper).toContain('href="/the-library/"');
        expect(paper).toContain('href="/a-paper/#the-evidence"');
        expect(paper).toContain('href="/some-projects/#the-work"');
        expect(paper).toMatch(/<a href="\/libby\/"[^>]*><span[^>]*>Libby/u);
    });

    it('drew a cover inside its header, its title a link to its book, and a table inside its nav', () => {
        const paper = page('A Paper');
        // The layer of a Format has its own generated class names beside pd-container since Sprint 97, because a Format is
        // the unit of styled components. A layer can be inside the layer of another Format, with the front-most layer
        // innermost, at no fixed depth.
        expect(paper).toMatch(/<header class="[^"]*\bpd-container\b[^"]*">(?:<div class="[^"]*\bpd-container\b[^"]*">)*<div[^>]*><a href="\/a-paper\/"[^>]*><div[^>]*>A Paper/u);
        expect(paper).toMatch(/<nav class="[^"]*\bpd-container\b[^"]*">/u);
    });

    it('drew the byline its book class draws from what its cover says, in the words the cover gave', () => {
        expect(page('The Library')).toMatch(/pd-label">Author<[\s\S]{0,200}?<a href="\/libby\/"[^>]*><span[^>]*>Libby[\s\S]*pd-label">Filed under<[\s\S]{0,200}?<a href="\/the-library\/"/u);
        expect(page('Some Projects')).toMatch(/pd-label">Filed under<[\s\S]{0,200}?<a href="\/the-library\/"[^>]*><span[^>]*>Libraries/u);
    });

    // The title of a synopsis links to its book. Doug, 2026-09-26: "we want the title of a synopsis chapter to go
    // to the book it is a synopsis of! Most titles are self-links."
    it('sent a reference to a chapter whose title is parenthetical to its page, where its title wears its id unseen and links to its book', () => {
        expect(page('Libby')).toMatch(/<a href="\/the-library\/#synopsis"[^>]*><span[^>]*>Synopsis/u);
        // Parenthetical removes the rendered content since S2 of Sprint 97: the element of the title keeps its id and its classes, is hidden, and is empty.
        expect(page('The Library')).toMatch(/<a href="\/the-library\/"[^>]*><(?:span|div) id="synopsis" class="[^"]*pa-parenthetical[^"]*" hidden=""><\/(?:span|div)>/u);
    });

    // R4. Doug: "just have the book expose its cover, table, synopsis... and other things use it from there."
    it('drew in the argument its book\'s title and a link to its book\'s table, read from its book alone', () => {
        expect(page('A Paper')).toMatch(/<span class="pd-word">A Paper(?:<span class="pd-annotation">[^<]*<\/span>)*<\/span>: <a href="\/a-paper\/#table-of-contents"[^>]*><span[^>]*>Table of Contents/u);
    });

    it('marked the autobiography and the biography on their covers', () => {
        // Biography and Autobiography add their own layers since Sprint 97, with the style of their title, inside the header of the cover.
        expect(page('Libby')).toMatch(/<header class="[^"]*\bpd-container\b[^"]*">(?:<div class="[^"]*\bpd-container\b[^"]*">)*<div class="(?=[^"]*\bpa-cover\b)(?=[^"]*\bpa-biography\b)(?=[^"]*\bpa-autobiography\b)[^"]*">/u);
        // The cover of the persona is inside its frame, which is the layer that its book adds to every chapter at its bind.
        expect(page('A Persona')).toMatch(/<header class="[^"]*\bpd-container\b[^"]*">(?:<div class="[^"]*\bpd-container\b[^"]*">)+<div class="(?=[^"]*\bpa-cover\b)(?=[^"]*\bpa-biography\b)(?![^"]*\bpa-autobiography\b)[^"]*">/u);
    });

    // Doug, 2026-09-26: "the annotations should frequently mark their presence with a CSS class."
    it('marked each chapter a cover, a synopsis or a table of contents with that annotation\'s class', () => {
        const paper = page('A Paper');
        // The element of a chapter is a div since Sprint 88, a block because of its level. The layer around it comes from the format.
        expect(paper).toMatch(/<header class="[^"]*\bpd-container\b[^"]*">(?:<div class="[^"]*\bpd-container\b[^"]*">)*<div class="(?=[^"]*\bpd-chapter\b)[^"]*\bpa-cover\b/u);
        expect(paper).toMatch(/<nav class="[^"]*\bpd-container\b[^"]*"><div class="[^"]*\bpa-table-of-contents\b/u);
        expect(paper.match(/class="[^"]*\bpa-synopsis\b/gu)).toHaveLength(1);
    });

    // The entries of a table are Contents. Doug: "Let's make a Content annotation, which is a type of
    // Reference"; "it's note should draw its words... put it in a span with a pa-content on there".
    it('drew a table\'s entries as the links their contents make, each name in a span wearing pa-content, in the order written', () => {
        const paper = page('A Paper');
        // The span is the styled component of Content since Sprint 97, so it has its generated class names beside pa-content.
        // The three parenthetical entries are not rendered since S2 of Sprint 97, and the compiler still counts their mentions.
        expect([...paper.matchAll(/<span class="[^"]*\bpa-content\b[^"]*">([^<]*)<\/span>/gu)].map(found => found[1]))
            .toEqual(['The Argument', 'The Evidence']);
        expect(paper).toMatch(/<a href="\/a-paper\/#the-argument"[^>]*>(?:(?!<\/a>)[\s\S])*<span class="[^"]*\bpa-content\b[^"]*">The Argument<\/span>/u);
    });

    // The catalogue is a table: its section is rendered as a grid, and its rows and cells have their own classes.
    it('drew the library\'s catalogue as a grid: the section wearing pa-table, its rows pa-row, its cells pa-col', () => {
        const library = page('The Library');
        expect(library).toMatch(/class="[^"]*\bpa-table\b/u);
        // A header row and four books since Sprint 89, including the manual, with the header made bold by the theme.
        // Six rows and twelve cells since U13 of Sprint 109 added the Cyrillic book to the catalogue.
        expect(library.match(/class="[^"]*\bpa-row\b/gu)).toHaveLength(6);
        expect(library.match(/class="[^"]*\bpa-col\b/gu)).toHaveLength(12);
        // The table is an annotation since U4 of Sprint 95. Doug: "Table should not be replacing the writing's
        // element". The element of the section has the class pa-table, the sheet of the Theme makes it a grid by
        // that class, its columns are implicit from the start classes of the cells, and no rule is created for
        // each table.
        expect(sheetOf(library)).toMatch(/\.pa-table\s*\{\s*display:\s*grid;\s*grid-auto-columns:\s*minmax\(0,\s*1fr\)/u);
        expect(sheetOf(library)).not.toMatch(/grid-template-columns:\s*repeat\(/u);
        expect(library).not.toMatch(/pa-cols-/u);
        expect(library).toMatch(/<div class="(?=[^"]*\bpd-section\b)(?=[^"]*\bpa-table\b)[^"]*"/u);
    });

    // One table is rendered from the contents of its book and is not written: the table of Some Projects, which has an entry for each chapter.
    it('drew Some Projects\' table from its contents, every chapter a link inside its nav', () => {
        const projects = page('Some Projects');
        expect(projects).toMatch(/<nav[^>]*>[\s\S]*<a href="\/some-projects\/#the-work"[^>]*>[\s\S]*The Work[\s\S]*<\/nav>/u);
        expect(projects).toMatch(/<nav[^>]*>[\s\S]*<a href="\/some-projects\/#table-of-contents"[^>]*>[\s\S]*<\/nav>/u);
        // The parenthetical entries are not rendered since S2 of Sprint 97. The one link to the book inside the nav is in
        // the catchword of the table chapter: its Previous is the synopsis, whose title links to the book, since Sprint 86.
        expect((/<nav[\s\S]*?<\/nav>/u.exec(projects)?.[0] ?? '').match(/<a href="\/some-projects\/"/gu)).toHaveLength(1);
        expect(projects).not.toMatch(/<nav[^>]*>[\s\S]*pa-content[\s\S]*<\/nav>/u);
    });

    // A chapter of a catalogue is the synopsis of another book. Here it is the synopsis of Libby, passed to the
    // Synopsis of the chapter. The Synopsis does not render the imported chapter itself, and it gives its parts to
    // the chapter of the catalogue. Until 2026-09-27 it also linked the title of the chapter to Libby (see below).
    // Doug, 2026-09-26: "the chapter is kept out of the Synopsis annotation's text, so that even in theory, it is
    // not on the page."
    it('drew in the library a chapter that is Libby\'s synopsis: Libby\'s words under its own title, which links to Libby, and no second id', () => {
        const library = page('The Library');
        expect(library).toContain('authorship in this library begins with her');
        expect(library.match(/ id="synopsis"/gu)).toHaveLength(1);
        // The title remains the title of the chapter since 2026-09-27. Doug: "the Synopsis can't use the title of the chapter."
        expect(library).toMatch(/<a href="\/the-library\/#of-libby"[^>]*><div id="of-libby"/u);
        expect(library).not.toMatch(/<a href="\/libby\/"[^>]*><div id="of-libby"/u);
        expect(library).not.toMatch(/<a href="\/libby\/"[^>]*><div id="synopsis"/u);
    });

    // A heading written as a mention is a fragment of the page of its book. Doug, 2026-09-26: "Long distance
    // urls to that which was mentioned also must work." Libby refers to the heading What is claimed in the
    // argument. The page of the paper has the id, and the heading links to itself with the same URL.
    it('addressed the argument\'s marked heading on the paper\'s page, where Libby\'s link lands and the heading links to itself', () => {
        expect(page('Libby')).toMatch(/<a href="\/a-paper\/#what-is-claimed"[^>]*><span[^>]*>What is claimed/u);
        const argument = chapterPage('A Paper', 'The Argument');
        expect(argument).toMatch(/<a href="\/a-paper\/#what-is-claimed"[^>]*>(?:(?!<\/a>)[\s\S])*id="what-is-claimed"/u);
        expect(argument.match(/ id="what-is-claimed"/gu)).toHaveLength(1);
        expect(argument).not.toContain('[[[');
    });

    // A style that one book has and the others do not is on the page of that book and on no other page. The render
    // once used one child for each page to prevent this leak. Doug, 2026-09-26: "Yes it was a style leak bug."
    it('drew the paper\'s own style on its page and on no other', () => {
        // The test reads the sheet only: since Sprint 89 the manual PRINTS the file of the faces, whose text quotes the rule of the paper.
        for (const route of table.routes)
            expect(/font-family: ?monospace/u.test(sheetOf(page(route.name))), route.name).toBe(route.name === 'A Paper');
    });

    // The theme belongs to the library and is registered on its book class (P5 of Sprint 97). The text of an
    // annotation is not rendered (S1), so no rule hides it, and no page contains pd-annotation.
    it('drew every book inside its theme, the library\'s values declared on its element and nothing of any annotation\'s writing in the page', () => {
        for (const route of table.routes) {
            const html = page(route.name);
            // A preload link can be first: React emits one before a page that contains a picture.
            expect(html, route.name).toMatch(/<div id="root">(<link [^>]*\/>)*<!--\$--><div class="[^"]*pd-container"( style="[^"]*")?>/u);
            // Some Projects registers the theme of the framework on its class (D19), which is the plain base. The sheet of every other book has the font of the library.
            if (route.name === 'Some Projects') expect(sheetOf(html), route.name).not.toContain('font-family');
            else expect(sheetOf(html), route.name).toContain('font-family:Georgia');
            expect(html, route.name).not.toContain('pd-annotation');
            expect(sheetOf(html), route.name).not.toContain('pd-annotation');
        }
    });

    // The catchword, Sprint 86: a Previous and a Next at the end of every chapter. Each is the title of the adjacent
    // chapter and links to its fragment, and at the first and last chapter it is a self-reference. Doug: "I like
    // previous of the cover is the cover and next of the last chapter is the last chapter - I prefer self-reference
    // to undefined."
    it('drew at the foot of the paper\'s chapters a catchword whose Next links the next chapter and whose Previous the one before, the ends self-references', () => {
        const argument = chapterPage('A Paper', 'The Argument');
        expect(argument).toMatch(/<a href="\/a-paper\/#the-evidence"[^>]*><span class="pd-word pd-next pa-reference">The Evidence/u);
        expect(argument).toMatch(/<a href="\/a-paper\/#table-of-contents"[^>]*><span class="pd-word pd-previous pa-reference">Table of Contents/u);
        const evidence = chapterPage('A Paper', 'The Evidence');
        expect(evidence).toMatch(/<a href="\/a-paper\/#the-evidence"[^>]*><span class="pd-word pd-next pa-reference pa-self-reference">The Evidence/u);
        expect(evidence).toMatch(/<a href="\/a-paper\/#the-argument"[^>]*><span class="pd-word pd-previous pa-reference">The Argument/u);
        expect(page('A Paper')).toMatch(/<a href="\/a-paper\/"[^>]*><span class="pd-word pd-previous pa-reference pa-self-reference">A Paper/u);
    });

    // Paginated, Sprint 86: the chapters of Some Projects are pages, each with the page class once, and the cover is
    // the open page in the print, because the one page of a book is printed at the address of the book (U9 of
    // Sprint 95). The browser test below checks that the work is open at its fragment. Every other book is
    // unchanged, except the manual (see below).
    it('marked Some Projects paginated, every chapter a page and the cover alone open in the print, and no other book', () => {
        const projects = page('Some Projects');
        expect(projects).toMatch(/class="[^"]*\bpa-paginated\b/u);
        expect(projects.match(/class="[^"]*\bpa-page\b/gu)).toHaveLength(4);
        expect(projects.match(/class="[^"]*\bpa-open\b/gu)).toHaveLength(1);
        // The classes are matched in any order: the class of an annotation is removed and added again at every define, so its position changes.
        expect(projects).toMatch(/class="(?=[^"]*\bpa-cover\b)(?=[^"]*\bpa-open\b)/u);
        // The rule that hides a page is in the component of Paginated since S4 of Sprint 97, with no !important and no layer.
        expect(sheetOf(projects)).toMatch(/\.pa-page:not\(\.pa-open\)\s*\{\s*display:\s*none;\s*\}/u);
        expect(sheetOf(projects)).not.toContain('!important');
        expect(projects).toContain('id="the-work"');
        // The test checks the classes and not the sheet: the rules of the default theme for the three classes are on every
        // page since Sprint 88. The manual is also paginated since Sprint 93, by the paging class of the explorer.
        for (const route of table.routes)
            if (route.name !== 'Some Projects' && route.name !== 'The Library Reference Manual')
                expect(page(route.name), route.name).not.toMatch(/class="[^"]*\b(?:pa-paginated|pa-page|pa-open)\b/u);
    });

    // The explorer, Sprint 93: the book of the manual has the class of the explorer, every entry of its table has a
    // branch, and the files that the chapters append are leaves under the entries, one for each file. The leaves are
    // rendered from the graph and never written into the table, which lists chapters only.
    it('marked the manual explored, a branch on every entry of its table and a leaf per appended file', () => {
        const manual = page('The Library Reference Manual');
        expect(manual).toMatch(/class="[^"]*\bpa-explorer\b/u);
        expect(manual.match(/class="[^"]*\bpa-branch\b/gu)).toHaveLength(8);
        const files = found.books.find(book => book.folder === 'manual')!.resources;
        const appended = [...files.values()].flat().filter(file => file.type === '.tsx').length;
        expect(manual.match(/class="pd-leaf[^"]*"/gu)).toHaveLength(appended);
        expect(manual).toMatch(/class="pd-leaf[^"]*" href="\/the-library-reference-manual\/#the-themes-file"/u);
        expect(page('Some Projects')).not.toMatch(/\bpa-branch\b|\bpd-leaf\b/u);
    });

    // Sprint 88: every level has its own class and renders its element; the poem of the persona is Lines; the argument
    // of the paper has a space, a break and the three basics; Libby is dark; the chapters of the persona are framed.
    // Since Sprint 97 the sheet on every page belongs to the library: the base ships no sheet, no layer, no !important
    // and no :has chain.
    it('drew every level as its element wearing its mark, and the library\'s own sheet on every page but the bare one', () => {
        for (const route of table.routes) {
            const html = page(route.name);
            expect(html, route.name).toMatch(/<div class="[^"]*\bpd-book\b/u);
            expect(html, route.name).toMatch(/<div class="[^"]*\bpd-chapter\b/u);
            expect(html, route.name).toMatch(/<div class="[^"]*\bpd-paragraph\b/u);
            expect(html, route.name).toMatch(/<div[^>]*class="[^"]*\bpd-sentence\b[^"]*\bpd-title\b/u);
            expect(html, route.name).toMatch(/<span class="[^"]*\bpd-word\b/u);
            const sheet = sheetOf(html);
            // The fields of the theme are templated into the sheet since Sprint 97, with the provision mechanism of
            // chemistry. Doug: "reactive properties and they are templated into the string". The element of the theme
            // declares no custom property.
            expect(html, route.name).not.toContain('--pd-');
            // Some Projects is the base, D19: its sheet has no rule for a level. It has only the rule of Paginated, and its kinds have no style.
            if (route.name === 'Some Projects') {
                expect(sheet, route.name).not.toMatch(/\.pd-paragraph\{/u);
            } else {
                expect(sheet, route.name).toMatch(/\.pd-paragraph\{margin-block:1\.25rem;\}/u);
            }
            expect(sheet, route.name).not.toContain('@layer');
            expect(sheet, route.name).not.toContain('!important');
            // The :has() chain of the base is removed. The explorer of the manual still positions with one :has() rule, which it defines itself (U9 of Sprint 96).
            expect(sheet, route.name).not.toMatch(/:has\(> \.pa-parenthetical\)/u);
            // The page has no inline style since U8 of Sprint 95: the sheet is a linked file.
            expect(html, route.name).not.toMatch(/<style[^>]*data-styled/u);
        }
    });

    // The sheet is a file (Sprint 95, U8, D8), named by its content. The page of a book links one file, two books with
    // different values link two files, and a page has no inline styles, so the page is smaller by the size of the sheet.
    // There is one page for each book since U9, so the one page of the manual links the sheet.
    it('wrote each book\'s sheet once as a file named by its content, linked from the book\'s page, and the page lighter for it', () => {
        const manual = table.routes.find(route => route.name === 'The Library Reference Manual')!;
        expect(linked(page(manual.name))).toMatch(/^sheets\/[0-9a-f]{12}\.css$/u);
        expect(linked(page('Libby'))).not.toBe(linked(page('The Library')));
        expect(readdirSync(join(galley.face, 'sheets')).length).toBeLessThanOrEqual(table.routes.length);
        // The sheet has only the rules of the library since Sprint 97. It has no @layer statement, because there is no base sheet to order against.
        expect(sheetOf(page('The Library'))).not.toContain('@layer');
        // The pages are smaller again since S1, because the text of the annotations is no longer in them: the paper was
        // 18,280 bytes before and 12,820 after. The manual is close to 200 KB because it prints the files of the library,
        // which grew as the manual grew.
        expect(statSync(placeOf(galley.face, manual)).size).toBeLessThan(200 * 1024);
        // The pages are larger by the arrival script since 2026-10-11: 1,817 bytes in the head of every page, so that a
        // link to a chapter shows that chapter at the first paint. Doug: "Hard to feel like the links work."
        const arrival = 1817;
        expect(page('A Paper').length).toBeLessThan(14 * 1024 + arrival);
        expect(page('The Library').length).toBeLessThan(13 * 1024 + arrival);
    });

    it('drew the persona\'s poem as three lines, each a div wearing the sentence\'s mark and its own', () => {
        const persona = chapterPage('A Persona', 'Who Writes Here');
        expect(persona.match(/<div class="[^"]*\bpd-sentence\b[^"]*\bpd-line\b[^"]*">/gu)).toHaveLength(3);
        expect(persona).toContain('A voice Libby lent out,');
    });

    it('drew in the argument a space of three, a break, and the three basics as their elements', () => {
        const argument = chapterPage('A Paper', 'The Argument');
        expect(argument).toMatch(/<span class="(?=[^"]*\bpd-space\b)(?=[^"]*\bpa-blank\b)[^"]*">   </u);
        // The element is empty, also of the text of its annotations since S1 of Sprint 97: the opening tag is followed by the closing tag.
        expect(argument).toMatch(/<div class="(?=[^"]*\bpd-break\b)(?=[^"]*\bpa-blank\b)[^"]*"><\/div>/u);
        // Each tag has its own class since Sprint 95, and the word inside it does not have that class: a basic is its tag.
        expect(argument).toMatch(/<em class="[^"]*\bpa-emphasis pd-container"><span class="pd-word">names/u);
        expect(argument).toMatch(/<b class="[^"]*\bpa-bold pd-container"><span class="pd-word">never/u);
        expect(argument).toMatch(/<u class="[^"]*\bpa-underline pd-container"><span class="pd-word">place/u);
        // Blank is only a class since S3 of Sprint 97: an element with the class renders no content, and the sheet has no rule for it.
        expect(sheetOf(argument)).not.toContain('.pa-blank');
    });

    it('drew Libby dark by its own theme in front of the library\'s, and no other book dark', () => {
        expect(sheetOf(page('Libby'))).toMatch(/color:ivory/u);
        expect(sheetOf(page('Libby'))).toMatch(/background:#1f1f24/u);
        for (const route of table.routes)
            if (route.name !== 'Libby')
                expect(sheetOf(page(route.name)), route.name).not.toContain('#1f1f24');
    });

    it('drew the frame on each of the persona\'s chapters, its border in the theme\'s ink, and Some Projects bare: the base, its chapters the framework\'s own words', () => {
        const persona = page('A Persona');
        expect(sheetOf(persona)).toMatch(/border:1px solid #23262a;padding:1\.25rem;margin-block:1\.25rem/u);
        expect(persona.match(/<div class="[^"]*\bpd-container\b[^"]*"><div class="[^"]*\bpd-chapter\b/gu)).toHaveLength(4);
        expect(sheetOf(page('Libby'))).not.toMatch(/border:1px solid [^;]*;padding:1\.25rem;margin-block:1\.25rem/u);
        // Some Projects uses only the base since Sprint 97, B2: Paginated and the Cover, Synopsis and TableOfContents of
        // the framework. It has no frame and no card, and its sheet has no rule from a Format of a library: its kinds
        // have only their classes.
        const projects = page('Some Projects');
        expect(projects).not.toContain('pa-framed');
        expect(sheetOf(projects)).not.toMatch(/\.pa-cover|\.pa-synopsis|\.pa-table-of-contents|border:/u);
        expect(sheetOf(projects)).toMatch(/\.pa-page:not\(\.pa-open\)/u);
    });
});

// The view of a reader, R25: the pages that the bind wrote, served as the preview serves them and tested in
// a real browser. The tests assert visible text and never markup. Doug: "You don't release chemistry features
// without checking that they work."
describe('the bound test library, seen in a real browser', () => {
    // One page is opened once, and the tests check only what a browser alone can show: the visible result after
    // the sheet of the theme applies, and that the page hydrates without rendering again. Doug, 2026-09-26: "You
    // are supposed to use headless chrome to see the thing. What can't be checked a faster way?" The tests above
    // read the markup from the pages, and the proof checks that a link arrives at its id.
    let server: PreviewServer | undefined;
    let browser: Browser | undefined;
    let paper: Page;
    const heard: string[] = [];
    beforeAll(async () => {
        server = await preview({ configFile: join(galley.binding, 'vite.config.ts'), preview: { port: 0 }, logLevel: 'silent' });
        browser = await puppeteer.launch({ headless: true });
        paper = await browser.newPage();
        paper.on('console', message => heard.push(message.text()));
        await paper.goto(new URL('/a-paper/', server.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
    });
    afterAll(async () => {
        await browser?.close();
        await server?.close();
    });

    it('shows the paper\'s cover in its header, and the byline its book draws, with no annotation\'s writing showing', async () => {
        // The title of the cover, then its catchword (the cover itself and the synopsis) since Sprint 86. The catchword is
        // on its own line since Sprint 88, because the catchword is a paragraph and a paragraph is a block.
        expect(await paper.$eval('header', header => header.innerText.trim())).toBe('A Paper\nA Paper · Synopsis');
        // The byline is a paragraph, and a paragraph is a div since Sprint 88.
        const byline = await paper.$eval('.pd-byline', paragraph => (paragraph as HTMLElement).innerText.replace(/\s+/gu, ' ').trim());
        expect(byline).toBe('AUTHOR A Persona FILED UNDER Libraries');
        expect(await paper.$eval('#root', root => root.innerText)).not.toContain('/a-persona/');
    });

    // A document is served at its address as a PDF, Sprint 125. The test requests it from the page, as a viewer would.
    it('serves the document beside the manual\'s chapter at its address as a PDF', async () => {
        const address = new URL('/manual/6-the-mark-and-the-photograph.pdf', server?.resolvedUrls?.local[0] ?? '').href;
        const answer = await paper.evaluate(async (asked: string) => {
            const response = await fetch(asked);
            const text = await response.text();
            return { status: response.status, type: response.headers.get('content-type'), head: text.slice(0, 5) };
        }, address);
        expect(answer).toEqual({ status: 200, type: 'application/pdf', head: '%PDF-' });
    });

    it('shows a table\'s entries and draws nothing of its parenthetical ones, which are gone from the page and not merely from the eye', async () => {
        // Parenthetical removes the rendered content since S2 of Sprint 97. The three parenthetical entries are not in the
        // page. The title of the table is a hidden, empty element inside its self-link, so that anchor has no box. One link
        // to the book is visible: the Previous of the catchword of the table chapter, which is the synopsis, since Sprint 86.
        const hidden = await paper.$$eval('nav a[href="/a-paper/"], nav a[href="/a-paper/#synopsis"], nav a[href="/a-paper/#table-of-contents"]',
            links => links.map(link => {
                link.scrollIntoView({ block: 'center' });
                const box = link.getBoundingClientRect();
                if (box.width === 0 || box.height === 0) return true;
                const painted = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
                return painted === null || !(painted === link || link.contains(painted));
            }));
        expect(hidden).toEqual([true, false]);
        expect(await paper.$$eval('nav .pa-parenthetical', entries => entries.map(entry => [entry.hasAttribute('hidden'), entry.childNodes.length]))).toEqual([[true, 0], [true, 0]]);
        const shown = await paper.$eval('nav', nav => nav.innerText);
        expect(shown).toContain('The Argument');
        expect(shown).toContain('The Evidence');
        expect(shown).not.toContain('](/');
    });

    it('hydrated the page without drawing it again', () => {
        expect(heard.filter(said => said.includes('hydration'))).toEqual([]);
    });

    // The sheet that the binder links is for the page before its script has drawn the book. The app inserts the same
    // rules into its own sheet while it draws, so a page that kept the linked sheet had every rule twice. Measured
    // 2026-12-29 on the published library: 533 rules twice on one page, and each restyle of the whole page about a
    // fifth more costly. The app removes the linked sheet after the book has drawn. The other tests of this group
    // check the look of the page after that.
    it('has each rule of the page\'s sheet once, after the app has drawn the book', async () => {
        const seen = await paper.evaluate(() => {
            const rules = (sheet: CSSStyleSheet): string[] => {
                try {
                    return [...sheet.cssRules].map(rule => rule.cssText);
                } catch {
                    return [];
                }
            };
            const sheets = [...document.styleSheets];
            const inserted = sheets.filter(sheet => sheet.ownerNode instanceof HTMLStyleElement).flatMap(rules);
            const linked = new Set(sheets.filter(sheet => sheet.ownerNode instanceof HTMLLinkElement).flatMap(rules));

            return {
                inserted: inserted.length,
                twice: inserted.filter(rule => linked.has(rule)).length,
                files: [...document.querySelectorAll('link[rel="stylesheet"]')].map(link => link.getAttribute('href') ?? ''),
            };
        });
        expect(seen.inserted).toBeGreaterThan(0);
        expect(seen.twice).toBe(0);
        expect(seen.files.filter(href => /sheets\/[0-9a-f]+\.css$/u.test(href))).toEqual([]);
    });

    // The page of a chapter opens at that chapter: the book receives the address as its bookmark and, after it
    // mounts, opens the chapter whose title has that address. Doug, 2026-09-26: "it is the place where the
    // user is (recently was) and it is a record of him being there."
    // The window is a third of the height of the paper. Measured 2026-09-27: the whole paper is 300 pixels high, with
    // the title of the evidence at 113, so a window of 300 had no room to scroll.
    // A refresh at the fragment opens the chapter again. Sprint 95, A3: a direct load, a refresh and a back.
    it('opens a chapter\'s page turned to that chapter, its title in view, and again on a refresh', async () => {
        const evidence = await browser!.newPage();
        await evidence.setViewport({ width: 800, height: 100 });
        await evidence.goto(new URL('/a-paper/#the-evidence', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        const turned = async (): Promise<void> => {
            expect(await evidence.evaluate(() => window.scrollY)).toBeGreaterThan(0);
            const top = await evidence.$eval('#the-evidence', title => title.getBoundingClientRect().top);
            expect(top).toBeGreaterThanOrEqual(0);
            expect(top).toBeLessThan(100);
        };
        await turned();
        await evidence.reload({ waitUntil: 'networkidle0' });
        await turned();
        await evidence.close();
    });

    // A Cyrillic address arrives percent-encoded, and the app and the arrival script decode it, so the book opens
    // at the chapter that the fragment names and hydrates there. Sprint 109, U13.
    it('opens a book at its Cyrillic address turned to its Cyrillic chapter, its title in view, and hydrates there', async () => {
        const notes = await browser!.newPage();
        const said: string[] = [];
        notes.on('console', message => said.push(message.text()));
        await notes.setViewport({ width: 800, height: 100 });
        await notes.goto(new URL('/записки-библиотекаря/#о-книгах', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        expect(await notes.evaluate(() => decodeURIComponent(location.hash))).toBe('#о-книгах');
        expect(await notes.evaluate(() => window.scrollY)).toBeGreaterThan(0);
        const top = await notes.$eval('#о-книгах', title => title.getBoundingClientRect().top);
        expect(top).toBeGreaterThanOrEqual(0);
        expect(top).toBeLessThan(100);
        expect(await notes.$eval('#о-книгах', title => (title as HTMLElement).innerText.trim())).toBe('О книгах');
        expect(await notes.$eval('header', header => (header as HTMLElement).innerText)).toContain('Записки библиотекаря');
        expect(said.filter(line => line.includes('hydration'))).toEqual([]);
        await notes.close();
    });

    // The router, R9. Doug, 2026-09-26: "Everything needs to go through the router." A link within the book is
    // followed without a page load: the address changes, the page is the same page, and the book opens the
    // chapter. Back follows the same route in the other direction.
    it('takes a link within the book in place: the address moves, the page is not reloaded, the book turns, and back returns', async () => {
        const paper = await browser!.newPage();
        await paper.setViewport({ width: 800, height: 100 });
        await paper.goto(new URL('/a-paper/', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        await paper.evaluate(() => { (window as unknown as { samePage: boolean }).samePage = true; });
        await paper.click('nav a[href="/a-paper/#the-evidence"]');
        await new Promise(resolve => setTimeout(resolve, 300));
        expect(await paper.evaluate(() => `${location.pathname}${location.hash}`)).toBe('/a-paper/#the-evidence');
        expect(await paper.evaluate(() => (window as unknown as { samePage?: boolean }).samePage)).toBe(true);
        expect(await paper.evaluate(() => window.scrollY)).toBeGreaterThan(0);
        await paper.goBack();
        await new Promise(resolve => setTimeout(resolve, 300));
        expect(await paper.evaluate(() => `${location.pathname}${location.hash}`)).toBe('/a-paper/');
        expect(await paper.evaluate(() => (window as unknown as { samePage?: boolean }).samePage)).toBe(true);
        await paper.close();
    });

    // A change of chapter changes one class and never renders again. Doug: "a change costs one paint; green without
    // render counts is not green." Sprint 101 found that every change of chapter in his library replaced the whole
    // book: a Format added in front through $is is a container, and a new container remounts everything under it,
    // and no test had counted. The test therefore keeps the nodes before the change and checks them after it: the
    // book, its nav and every chapter are still in the document, the catchword moved the open class from the work
    // to the table, and no other node was rendered again.
    it('turns within the book keeping every node it held: the book, the nav and each chapter stay, and the open mark alone moves', async () => {
        const projects = await browser!.newPage();
        await projects.goto(new URL('/some-projects/#the-work', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        await projects.waitForSelector('.pa-open a[href="/some-projects/#table-of-contents"]');
        await projects.evaluate(() => {
            const held = [document.querySelector('.pd-book'), document.querySelector('nav'), ...document.querySelectorAll('.pd-chapter')];
            (window as unknown as { held: (Element | null)[] }).held = held;
            (window as unknown as { openBefore: string }).openBefore = document.querySelector('.pd-chapter.pa-open .pd-title')?.id ?? '';
        });
        await projects.click('.pa-open a[href="/some-projects/#table-of-contents"]');
        await new Promise(resolve => setTimeout(resolve, 300));
        const after = await projects.evaluate(() => {
            const held = (window as unknown as { held: (Element | null)[] }).held;
            return {
                count: held.length,
                kept: held.filter(node => node !== null && document.contains(node)).length,
                openBefore: (window as unknown as { openBefore: string }).openBefore,
                openAfter: document.querySelector('.pd-chapter.pa-open .pd-title')?.id ?? '',
                chapters: document.querySelectorAll('.pd-chapter').length,
            };
        });
        expect(after.count).toBeGreaterThan(2);
        expect(after.kept, 'a node held before the turn left the document').toBe(after.count);
        expect(after.chapters).toBe(after.count - 2);
        expect(after.openBefore).toBe('the-work');
        expect(after.openAfter).toBe('table-of-contents');
        await projects.close();
    });

    // "Long distance urls to that which was mentioned also must work." The browser follows a link to another book,
    // and the router of that page opens the heading after its book has rendered.
    it('follows a long-distance link to another book\'s heading: that page loads, turned to the heading', async () => {
        const libby = await browser!.newPage();
        await libby.setViewport({ width: 800, height: 100 });
        await libby.goto(new URL('/libby/', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        await Promise.all([libby.waitForNavigation({ waitUntil: 'networkidle0' }), libby.click('a[href="/a-paper/#what-is-claimed"]')]);
        await new Promise(resolve => setTimeout(resolve, 300));
        expect(await libby.evaluate(() => `${location.pathname}${location.hash}`)).toBe('/a-paper/#what-is-claimed');
        const top = await libby.$eval('#what-is-claimed', heading => heading.getBoundingClientRect().top);
        expect(top).toBeGreaterThanOrEqual(0);
        expect(top).toBeLessThan(100);
        await libby.close();
    });

    // Paginated, in the browser. Doug: "I am happy to see scrolling and next/previous simple paginated chapters as an
    // example of what can be done in the test library." One chapter is visible at a time, and the Previous of the
    // catchword opens the previous page without a page load.
    it('shows on the work\'s page the work alone, the synopsis not displayed, and its Previous turns to the table in place', async () => {
        const projects = await browser!.newPage();
        await projects.goto(new URL('/some-projects/#the-work', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        const shown = await projects.$eval('#root', root => root.innerText);
        expect(shown).toContain('Some chapters name nothing');
        expect(shown).not.toContain('An ordinary book');
        expect(await projects.$$eval('.pa-page', pages => pages.map(page => page.getClientRects().length > 0))).toEqual([false, false, false, true]);
        await projects.evaluate(() => { (window as unknown as { samePage: boolean }).samePage = true; });
        await projects.click('.pa-open a[href="/some-projects/#table-of-contents"]');
        await new Promise(resolve => setTimeout(resolve, 300));
        expect(await projects.evaluate(() => `${location.pathname}${location.hash}`)).toBe('/some-projects/#table-of-contents');
        expect(await projects.evaluate(() => (window as unknown as { samePage?: boolean }).samePage)).toBe(true);
        const turned = await projects.$eval('#root', root => root.innerText);
        expect(turned).not.toContain('Some chapters name nothing');
        expect(turned).toContain('The Work');
        expect(await projects.$$eval('.pa-page', pages => pages.map(page => page.getClientRects().length > 0))).toEqual([false, false, true, false]);
        await projects.close();
    });

    // A Date, Sprint 95, U13: Who I Am in Libby has the date on which Libby began. A Date reads the form of the
    // compiler and renders its text in a time element that has the machine-readable date.
    it('shows the day Libby began as a time element carrying the machine date and saying the words', async () => {
        const libby = await browser!.newPage();
        await libby.goto(new URL('/libby/#who-i-am', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        expect(await libby.$eval('time.pd-date', time => [time.getAttribute('datetime'), time.innerText])).toEqual(['2026-09-30', 'the last day of September']);
        await libby.close();
    });

    // Math and an Equation, Sprint 95, U12: the evidence has a formula in a sentence and an equation on its own line.
    // KaTeX typesets both, the counter of the sheet numbers the equation, and the assembly links the stylesheet of
    // KaTeX, which the package names on the binder, in the head of the page.
    it('shows the evidence\'s formula inline and its equation displayed and numbered, with KaTeX\'s sheet linked', async () => {
        const evidence = await browser!.newPage();
        await evidence.goto(new URL('/a-paper/#the-evidence', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        expect(await evidence.$eval('.pd-math .katex', formula => getComputedStyle(formula).fontFamily)).toMatch(/KaTeX/u);
        expect(await evidence.$eval('.pd-equation .katex-display', equation => getComputedStyle(equation).display)).toBe('block');
        expect(await evidence.$eval('.pd-equation', equation => getComputedStyle(equation, '::after').content)).toMatch(/^"\(" counter\(equation\) "\)"$/u);
        expect(await evidence.evaluate(() => [...document.styleSheets].some(sheet => [...sheet.cssRules].some(rule => (rule as CSSStyleRule).selectorText?.includes('.katex'))))).toBe(true);
        expect(await evidence.evaluate(() => [...document.querySelectorAll('link[rel="stylesheet"]')].map(link => link.getAttribute('href') ?? ''))).toEqual(expect.arrayContaining([expect.stringMatching(/^\/assets\/.+\.css$/u)]));
        await evidence.close();
    });

    // A self-reference is rendered without an underline: the Next of the catchword at the end of the paper.
    it('shows the evidence\'s catchword: its Next a self-reference without an underline, its Previous a link with one', async () => {
        const evidence = await browser!.newPage();
        await evidence.goto(new URL('/a-paper/#the-evidence', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        // The anchor has the class of the Reference since U16 of Sprint 95, so the test finds a link by class name.
        expect(await evidence.$eval('a.pa-self-reference', link => getComputedStyle(link).textDecorationLine)).toBe('none');
        expect(await evidence.$eval('a.pa-reference:not(.pa-self-reference)[href="/a-paper/#the-argument"]', link => getComputedStyle(link).textDecorationLine)).toBe('underline');
        await evidence.close();
    });

    // Sprint 88, in the browser. Doug: "please use this primarily as a sprint to make the test library minimally readable."
    it('shows the poem one line under another, the space three wide, the break starting a new line, and the basics styled', async () => {
        const persona = await browser!.newPage();
        await persona.goto(new URL('/a-persona/#who-writes-here', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        const tops = await persona.$$eval('.pd-line', lines => lines.map(line => line.getBoundingClientRect().top));
        expect(tops).toHaveLength(3);
        // The lines are not numbered since U7 of Sprint 95: the counter of the code counts pd-code-line, and the Lines of a poem have only pd-line.
        expect(await persona.$$eval('.pd-line', lines => lines.map(line => getComputedStyle(line, '::before').content))).toEqual(['none', 'none', 'none']);
        expect(tops[1]).toBeGreaterThan(tops[0]);
        expect(tops[2]).toBeGreaterThan(tops[1]);
        await persona.close();
        const argument = await browser!.newPage();
        await argument.goto(new URL('/a-paper/#the-argument', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        expect(await argument.$eval('.pd-space', space => space.getBoundingClientRect().width)).toBeGreaterThan(6);
        expect(await argument.$eval('.pd-break', line => getComputedStyle(line).display)).toBe('block');
        expect(await argument.$eval('.pa-emphasis', word => getComputedStyle(word).fontStyle)).toBe('italic');
        expect(await argument.$eval('.pa-bold', word => getComputedStyle(word).fontWeight)).toBe('700');
        expect(await argument.$eval('.pa-underline', word => getComputedStyle(word).textDecorationLine)).toBe('underline');
        await argument.close();
    });

    // A List, Sprint 95, U11: the shelf in The Shelves is a paragraph of three Lines with a List annotation. The sheet
    // of the Theme renders them as unordered list items, and each has its class on the element of the line.
    it('shows the shelf as a list of three items, each a line, marked and drawn as list items', async () => {
        const shelves = await browser!.newPage();
        await shelves.goto(new URL('/the-library/#the-shelves', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        expect(await shelves.$$eval('.pa-list .pa-item', items => items.map(item => [item.classList.contains('pd-line'), getComputedStyle(item).display]))).toEqual([[true, 'list-item'], [true, 'list-item'], [true, 'list-item']]);
        expect(await shelves.$eval('.pa-list', list => list.classList.contains('pa-ordered'))).toBe(false);
        expect(await shelves.$eval('.pa-list', list => list.innerText)).toContain('Libby is the book that writes the others.');
        await shelves.close();
    });

    it('shows Libby on dark paper in ivory ink, and the paper in the library\'s ink', async () => {
        const libby = await browser!.newPage();
        await libby.goto(new URL('/libby/', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        expect(await libby.$eval('.pd-book', book => getComputedStyle(book.parentElement!).backgroundColor)).toBe('rgb(31, 31, 36)');
        expect(await libby.$eval('.pd-book', book => getComputedStyle(book).color)).toBe('rgb(255, 255, 240)');
        await libby.close();
        expect(await paper.$eval('.pd-book', book => getComputedStyle(book).color)).toBe('rgb(35, 38, 42)');
    });

    // The visual language, Sprint 88 U9. A label above the title of every chapter names the kind of the chapter. The
    // theme of the library renders the label from the classes of the kinds and omits it where the title is
    // parenthetical. The labels of the byline name the author of the book and its subject. The running head names
    // the library and then the book, and only the library on the page of the library. Doug, 2026-09-27: "I am not
    // sure what a cover is, or a table of contents, or a regular chapter, and it's not clear what will take me to
    // the subject, or who is the author. Help me know where I am."
    it('labels every chapter with what it is, the cover with who wrote it and where it stands, and the head with where the reader is', async () => {
        const libby = await browser!.newPage();
        await libby.goto(new URL('/libby/', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        const label = (selector: string): Promise<string> => libby.$eval(selector, title => getComputedStyle(title, '::before').content);
        expect(await label('.pa-cover .pd-title')).toBe('"Autobiography"');
        expect(await label('#who-i-am')).toMatch(/^"Chapter " counter\(chapter\)$/u);
        // A parenthetical title is not rendered since S2 of Sprint 97, so it has no label: the element is hidden and empty.
        expect(await libby.$eval('#synopsis', title => [getComputedStyle(title).display, title.childNodes.length])).toEqual(['none', 0]);
        // innerText, never textContent: the hidden annotations of a word (the "2" of its level, the URL of a reference) are in textContent.
        expect(await libby.$$eval('.pd-byline .pd-label', labels => labels.map(label => (label as HTMLElement).innerText))).toEqual(['AUTHOR', 'FILED UNDER']);
        expect(await libby.$eval('.pd-running-head', head => (head as HTMLElement).innerText)).toBe('THE LIBRARY / LIBBY: TABLE OF CONTENTS');
        await libby.goto(new URL('/the-library/', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        expect(await libby.$eval('.pd-running-head', head => (head as HTMLElement).innerText)).toBe('THE LIBRARY: TABLE OF CONTENTS');
        await libby.close();
    });

    // Pitched on 2026-09-27, found in the console while testing the links: on every themed page chemistry reported "$Theme
    // did not call $Format — every declared bond constructor on the chain must be called", because the bond of Theme
    // skipped the bond of Format to avoid a second provider. Passing since Sprint 97, 2026-10-02: Format creates the
    // provider in its bond for any Format that provides, and Theme declares no bond, so the chain is complete and
    // chemistry reports nothing.
    it('draws a themed page without chemistry reporting the theme\'s bond chain in the console', async () => {
        const said: string[] = [];
        const library = await browser!.newPage();
        library.on('console', (message: { text(): string }) => { said.push(message.text()); });
        await library.goto(new URL('/the-library/', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        await library.close();
        expect(said.filter(line => line.includes('did not call'))).toEqual([]);
    });

    // Pitched on 2026-09-27, found by following every link. Doug: "I clicked table of contents and of libby and I don't
    // think either went to the right place." A chapter route within the book changes the address, and the book opens
    // the chapter by scrolling the TITLE of the chapter into view. The title of the table is parenthetical, which the
    // framework hides, and a hidden element cannot be scrolled into view. The Synopsis of Of Libby linked its title to
    // the book of Libby, so the book found no chapter at the route of Of Libby and did not scroll. Both defects were
    // in Book, in .public. The promise was first written as an expected failure, to be reversed on the day on which
    // the behavior passed. It is now an ordinary test.
    it('turns to the table of contents and to Of Libby when their routes are taken within the library', async () => {
        const library = await browser!.newPage();
        await library.setViewport({ width: 900, height: 700 });
        await library.goto(new URL('/the-library/', server!.resolvedUrls?.local[0] ?? '').href, { waitUntil: 'networkidle0' });
        const turned = async (href: string, landmark: string): Promise<number> => {
            await library.evaluate((at: string) => (document.querySelector(`a[href="${at}"]`) as HTMLElement).click(), href);
            await new Promise(resolve => setTimeout(resolve, 300));
            return library.$eval(landmark, element => Math.round(element.getBoundingClientRect().top));
        };
        const table = await turned('/the-library/#table-of-contents', 'nav.pd-container');
        expect(table).toBeGreaterThanOrEqual(0);
        expect(table).toBeLessThan(120);
        // Of Libby is the last chapter, so the page ends before the top of the chapter can reach the top of the viewport:
        // the scroll stops at the end of the page with the title in view.
        const ofLibby = await turned('/the-library/#of-libby', '#of-libby');
        expect(ofLibby).toBeGreaterThanOrEqual(0);
        expect(ofLibby).toBeLessThan(await library.evaluate(() => innerHeight));
        expect(await library.evaluate(() => Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1)).toBe(true);
        await library.close();
    });
});

// A result that a hand-written page cannot imitate, R26: when one entry is removed from a table, the compiler
// reports a fault that names the chapter, in the task `catalogue`, before any page is rendered. The table
// aggregates the links, Sprint 99. Doug, 2026-10-05: "The table needs to refer to all chapters including
// itself… And it should refer to all books." There is one galley for each of the two rules, each with one
// link removed.
describe('a bind of the test library whose catalogue\'s table leaves out a chapter of its own book', () => {
    let broken: Galley;
    beforeAll(() => {
        broken = pulled();
        const table = join(broken.library, 'library', '.table.tsx');
        const written = readFileSync(table, 'utf8');
        const without = written.replace(/ *<Paragraph>\r?\n *<Content>\$\[\[ \.\/Of Libby \]\]<\/Content>\r?\n *<\/Paragraph>\r?\n/u, '');
        if (without === written) throw new Error('the library\'s table no longer writes the entry this stage takes out');
        writeFileSync(table, without);
    });
    afterAll(() => { broken.remove(); });

    it('fails at catalogue, naming the chapter and the reference the table owes', () => {
        const said = printed(broken);
        expect(said).toMatch(/^catalogue +FAILED/mu);
        expect(said).toContain('CHAPTER-NOT-LISTED');
        expect(said).toContain('"Of Libby" is a chapter of "The Library" and its table of contents does not refer to it');
        expect(said).toContain('$[[ ./Of Libby ]]');
        expect(said).not.toMatch(/^bound /mu);
    });
});

describe('a bind of the test library whose catalogue\'s table leaves out a book of its subject', () => {
    let broken: Galley;
    beforeAll(() => {
        broken = pulled();
        const table = join(broken.library, 'library', '.table.tsx');
        const written = readFileSync(table, 'utf8');
        const without = written.replace(/<Word>\s*<Content>\[\[ Libby \]\]\*\*<\/Content>\s*<\/Word> /u, '');
        if (without === written) throw new Error('the library\'s table no longer writes the answer this stage takes out');
        writeFileSync(table, without);
    });
    afterAll(() => { broken.remove(); });

    it('fails at catalogue, naming the book and the answer the table owes', () => {
        const said = printed(broken);
        expect(said).toMatch(/^catalogue +FAILED/mu);
        expect(said).toContain('NOT-LISTED');
        expect(said).toContain('"Libby" says its catalogue is "The Library"');
        expect(said).toContain('[[ Libby ]]**');
        expect(said).not.toMatch(/^bound /mu);
    });
});

// A fault that only the runtime can find, assigned to the file that caused it. The compiler reads no tag, so a
// Synopsis written on a section is a writing that fails its specification, and the task `specify` reports the
// failure on the chapter file whose number is in the code of the failure. The contents of a book are its
// chapters in the order of the files.
describe('a bind of the test library with a synopsis on a section', () => {
    let broken: Galley;
    beforeAll(() => {
        broken = pulled();
        const chapter = join(broken.library, 'paper', '1-the-argument.tsx');
        writeFileSync(chapter, readFileSync(chapter, 'utf8')
            .replace('import { ', 'import { Synopsis, ')
            .replace('            <Heading>[[[ What is claimed ]]]</Heading>', '            <Synopsis />\n            <Heading>[[[ What is claimed ]]]</Heading>'));
    });
    afterAll(() => { broken.remove(); });

    it('fails at specify, on the chapter\'s own file, saying what does not specify', () => {
        const said = printed(broken);
        expect(said).toMatch(/^specify +FAILED/mu);
        expect(said).toMatch(/1-the-argument\.tsx\(1,1\): error SPEC: paper — APaper \/ Chapter 3 \/ Section 1: a synopsis is an annotation on a chapter, and this is not one/u);
    });
});
