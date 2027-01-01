import { readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Book, Library } from '../inventory/library';
import { dotChapters, type Accompanying } from '../inventory/filenames';
import { annotating, type Reading, type Said } from './annotations';
import { source, type Source } from './source';
import { itself, key, last, literal, separator, tidy, titled, type End, type Literal, type Name, type Relation } from './language';

// The library, compiled into a structure that the compiler can check.
//
// `catalogue/structure.ts` is a proxy name. Doug has not approved it.
//
// Every annotation is one end of an edge, and both spellings normalise to the same edge. An edge
// with two ends is complete, an edge with one end is a claim that no other file confirms, and two
// edges of a tree relation from one spot are a contradiction. The id of a spot is its location and
// never its name, so every check compares ids, and no code after the parse compares strings. The
// names are a multimap on purpose, so that a collision is reported and not hidden. Every file is
// read once and cached. Six passes follow, and they cannot be merged.

export type SpotId = string;
export type Where = { file: string; line: number };
export type { Relation };

// An anchor is a spot too. `[[[ X ]]]` ("this is named X, here") names the writing that contains it,
// within its book, and a reference resolves to it in the same way as to a chapter. `anchor` is a
// proxy name that Doug has not approved. The notation calls the form a mention.
export type Spot = { id: SpotId; at: string; file: string; kind: 'book' | 'chapter' | 'anchor'; book: SpotId };
export type Half = { by: SpotId; end: End; at: Where };
export type Edge = { relation: Relation; from: SpotId; to: SpotId; ends: Half[] };
// The words in which a name is displayed, from which a writing makes its id. A title whose address is
// the address of its book (the title of a cover or of a synopsis) names no fragment, so its id is the
// slug of the words that it shows.
export type Naming = { spot: SpotId; at: Where; words: string };
export type Listing = { of: SpotId; kind: 'chapter' | 'book'; canonical: boolean; at: Where };
// An entry of an index: a file, by identifier and type, and the chapter that the entry refers to. `Indexed`
// is a proxy name.
export type Indexed = { by: SpotId; of: SpotId; identifier: string; type: string; at: Where };

// Every place in which the library names an entity that must exist: a reference, `$[[ X ]]`, in any
// file, or an edge whose other end is not in the library. Since Sprint 82 the compiler reads nothing
// from an element. Doug: "You don't need the compiler to check for anything. You can't! They might
// subclass them. That's why they are in special files."
export type Mention = { by: SpotId; book: SpotId; name: Name; said: string; at: Where };

export type Structure = {
    spots: Map<SpotId, Spot>;
    names: Map<string, Naming[]>;
    named: Map<SpotId, string>;
    of(said: string): SpotId | undefined;
    // Resolves a name from the book that contains it. All code uses this resolver and no other. It
    // implements the scoping rule and the one exception: a cover is a chapter too, and its title is
    // the name of the book, so a table that names its own cover resolves to the book.
    reaches(held: Name, book: SpotId): SpotId | undefined;
    spells(held: Name, book: SpotId): string;
    edges: Map<string, Edge>;
    authorOf: Map<SpotId, SpotId>;
    subjectOf: Map<SpotId, SpotId>;
    topicsOf: Map<SpotId, Set<SpotId>>;
    lists: Map<SpotId, Map<SpotId, Listing>>;
    // Every entry of the index in the table of each book, so that `wellformed` can check the entries against
    // the files beside the chapters.
    indexed: Indexed[];
    // The colouring: the origin and the set of books that may author. Doug: "it referentially colors
    // the tree in an interesting way, including the tree that contains the authors."
    origin?: SpotId;
    authors: Set<SpotId>;
    mentions: Mention[];
    headings: { book: SpotId; by: SpotId; file: string; line: number; words: string }[];
    refused: { by: SpotId; said: string; at: Where; why?: string }[];
    untitled: { at: string; file: string }[];
    // The books that have an About, and the About of each. A cover may have a second title form, its
    // About, which is the name of the subject that its book represents. Another book may be filed under
    // the book by that name. `about` is a proxy name.
    about: Map<SpotId, string>;
    // Every title form that names an entity other than the writing of its file. `titledTwice` is a proxy name.
    titledTwice: { by: SpotId; said: string; at: Where }[];
    // Every spot that a reference in the library resolves to, so that `wellformed` can refuse a name that no reference uses.
    referred: Set<SpotId>;
    // Every literal that a chapter contains, with the files beside that chapter, so that `wellformed`
    // can check each against the other. Sprint 92.
    inserting: { by: SpotId; file: string; path: string; accompanying: Accompanying[]; imports: string[]; literals: { name: Literal; said: string; line: number }[] }[];
};

const edgeKey = (relation: Relation, from: SpotId, to: SpotId): string => `${relation}:${from}:${to}`;

// The spot that the `<Title>` of a file names. The title of a cover names the book, and the title of
// every other file names the file itself. The library already follows this convention. Because of
// it, a table of contents can be a chapter with its own name and also the file that contains the
// answering forms of its book.
const titles = (book: Book, file: string): SpotId => (file === '.cover.tsx' ? book.folder : `${book.folder}/${file}`);

// The spot that the annotations of a file describe, which is a separate rule. The annotations in a
// dot-chapter or in `.book.tsx` describe the book, and the annotations in a numbered chapter
// describe the chapter. Found while building the fixture: when only the cover described the book,
// the answering half that a catalogue wrote in its table was attributed to the table as a writing,
// and every edge in the library had only one end.
const speaks = (book: Book, file: string): SpotId =>
    dotChapters.includes(file) || file === '.book.tsx' ? book.folder : `${book.folder}/${file}`;

// The name that a title form gives: the name of its book in a cover, and the name of a chapter of its
// book in any other file, by the one rule of [the notation](./language.ts). A name that states
// another book returns nothing, because a file titles only its own writing.
const titleOf = (name: Name, cover: boolean): string => {
    const named = titled(name, cover);

    return named.of === 'book' ? named.book : 'within' in named ? named.chapter : '';
};

// The compiler reads a chapter or the file of the book itself. It never reads a resource, which is a
// file beside a chapter that has the name of the chapter. Doug, 2026-10-14: "No resource file should
// be interpreted. Why would it be? All we do is show the code." and "You read chapters for
// references. That's it." From 2026-09-20 until that date the compiler read a resource for its
// references, so that a reference in code that a book imported counted (B33). After the literal was
// added, every resource went through the TSX parser whatever its type, so a stray quote in a
// knowledge file opened a string and `[[t₁]]` in a logic document was read as a title (Sprint 109).
type Held = { book: Book; file: string; path: string; reading: Reading; imports: string[]; headings: Heading[] };

// The words of a heading, as the render converts them to a slug for the id of the heading: the prose runs of
// one Heading element, joined. A heading that contains a form is left to the passes that read forms,
// because a place is already a spot. Sprint 118, D5.
export type Heading = { words: string; line: number };

// A heading is checked only when the package renders it: the heading, the section that contains it, every
// element above them and every element beside the heading in its section must be a name imported from the
// package. In the package, a Section contains its headings and a Heading has its id. A component of a
// library renders as it chooses: the Opaque of the address book removes the id from every heading of its
// section except the first, and the conversation applies it to each message, so those headings have no
// id. A heading inside or beside a component of a library is left to the proof, which reads the rendered
// page. The first full bind of Sprint 118 refused 32 conversations that had bound without errors.
// Sprint 118, U4.
const thePackage = '@dna-platform/public';
const drawnByThePackage = (read: Source, heading: number): boolean => {
    const owned = (name: string): boolean => read.imported.get(name) === thePackage;
    const held = read.elements.get(heading);
    const section = held?.parent === undefined ? undefined : read.elements.get(held.parent);
    if (held === undefined || section === undefined || section.name !== 'Section') return false;
    if (!owned(held.name) || !section.children.every(owned)) return false;
    for (let at: number | undefined = held.parent; at !== undefined; at = read.elements.get(at)?.parent)
        if (!owned(read.elements.get(at)?.name ?? '')) return false;
    return true;
};
const headingsOf = (read: Source): Heading[] => {
    const grouped = new Map<number, { words: string[]; at: number }>();
    for (const run of read.runs) {
        if (run.kind !== 'prose' || run.element !== 'Heading' || run.within === undefined) continue;
        const held = grouped.get(run.within) ?? { words: [], at: run.from };
        held.words.push(run.text);
        grouped.set(run.within, held);
    }
    return [...grouped.entries()]
        .filter(([at]) => drawnByThePackage(read, at))
        .map(([, one]) => ({ words: one.words.join(' ').replace(/\s+/gu, ' ').trim(), line: read.line(one.at) }))
        .filter(one => one.words !== '' && !one.words.includes('[['));
};

// The reading of each file from the previous call, stored until the file changes.
//
// The TypeScript parse is almost the whole cost. Measured on Doug's library 2026-09-19: 51 files,
// 270 KB, 10 ms to read them from the disk, 2 ms to scan for sigils and 73 ms to parse. At a
// thousand books the parse takes three and a half seconds, and the dev server needs it again every
// time a cover is saved.
//
// So the reading is cached and the later passes are not. An edit parses one file again, and the
// cache returns the other ten thousand. The passes that assemble the library still run in full,
// because a name written in the last file can change the meaning of the first file, and that part
// must not be cached.
//
// The cache key is the state of the file and not the time of the check: the modified time and the
// size together. A rewrite within the same millisecond almost always changes the length, and a
// `stat` of eleven thousand files takes milliseconds, against seconds of parsing.
const kept = new Map<string, { at: number; size: number; code: string; source: Source; reading: Reading; headings: Heading[] }>();

const looked = (path: string): { reading: Reading; imports: string[]; headings: Heading[] } => {
    const said = statSync(path);
    const before = kept.get(resolve(path));
    if (before !== undefined && before.at === said.mtimeMs && before.size === said.size) return { reading: before.reading, imports: before.source.imports, headings: before.headings };

    const code = readFileSync(path, 'utf8');
    const read = source(path, code);
    const held = { at: said.mtimeMs, size: said.size, code, source: read, reading: annotating(read), headings: headingsOf(read) };
    kept.set(resolve(path), held);

    return { reading: held.reading, imports: read.imports, headings: held.headings };
};

// The parsed source of a file that the transform receives: the reading of the structure when the
// structure read exactly this text, and a new reading otherwise. A file is therefore parsed once for
// each version of its text across both passes, and a reading of an older text is never used to edit
// the current text. Sprint 90.
export const sourceOf = (path: string, code: string): Source => {
    const before = kept.get(resolve(path));

    return before !== undefined && before.code === code ? before.source : source(path, code);
};

// The text of a file beside a chapter, from the cache of the structure, for a literal to insert. It
// is read from the disk only when the structure has not read it, which never happens in a bind and
// rarely happens in a dev server. Sprint 92.
export const textOf = (path: string): string => kept.get(resolve(path))?.code ?? readFileSync(path, 'utf8');

export const structure = (found: Library): Structure => {
    // ---- the one reading ----
    const read: Held[] = [];
    for (const book of found.books)
        for (const file of book.files) {
            const path = join(book.path, file);
            read.push({ book, file, path, ...looked(path) });
        }

    const spots = new Map<SpotId, Spot>();
    const names = new Map<string, Naming[]>();
    const named = new Map<SpotId, string>();
    const displayed = new Map<SpotId, string>();
    const edges = new Map<string, Edge>();
    const mentions: Mention[] = [];
    const refused: Structure['refused'] = [];
    const untitled: Structure['untitled'] = [];
    const about: Structure['about'] = new Map();
    const titledTwice: Structure['titledTwice'] = [];

    const titling = (one: Held): Said[] => one.reading.annotations.filter(said => said.form.is === 'title');
    const calls = (said: string, spot: SpotId, at: Where, words: string): void => {
        names.set(said, [...(names.get(said) ?? []), { spot, at, words }]);
        named.set(spot, last(said));
        displayed.set(spot, words);
    };

    // ---- the books, named by their covers ----
    //
    // This pass runs first, because the name of a chapter is scoped by the name of its book and cannot
    // be formed before the book has a name. The name of a book is the title form in its cover, in
    // whatever element contains the form. The second title form of the cover is stored for the pass
    // below, because the names that it may use depend on the title of every book.
    const abouts: { book: SpotId; said: string; written: string; at: Where }[] = [];
    for (const one of read) {
        if (one.file !== '.cover.tsx') continue;
        const [title, ...others] = titling(one);
        const said = title === undefined ? '' : titleOf(title.name, true);
        if (said === '') { untitled.push({ at: one.book.folder, file: one.path }); continue; }
        spots.set(one.book.folder, { id: one.book.folder, at: one.book.folder, file: one.path, kind: 'book', book: one.book.folder });
        calls(said, one.book.folder, { file: one.path, line: title.line }, title.words);
        for (const other of others)
            abouts.push({ book: one.book.folder, said: titleOf(other.name, true), written: other.said, at: { file: one.path, line: other.line } });
    }

    // ---- what each book is about ----
    //
    // The second title form of a cover is its About: the name of the subject that its book represents.
    // The About is the title of the book itself or a name that no book has. Doug, 2026-09-27: "YES a
    // book that represents a subject is not necessarily named a subject. The Encyclopedia of Math might
    // represent the subject of Math!" So `**[[ Math ]]` files a book under that encyclopedia, and
    // `*[[ Math ]]` refers to that encyclopedia by the name of its subject. A second form that names
    // another book is reported as a second title, and so is a name that two covers give as their About.
    // The name of a subject resolves to the book and to no part of it: the key of a chapter uses only
    // the title of its book, so one chapter has one key.
    const subjects = new Map<string, SpotId>();
    for (const one of abouts) {
        const titled = names.get(one.said)?.some(naming => naming.spot !== one.book) ?? false;
        const represented = abouts.some(other => other !== one && other.book !== one.book && other.said === one.said);
        const already = about.get(one.book);
        if (titled || represented || (already !== undefined && already !== one.said)) { titledTwice.push({ by: one.book, said: one.written, at: one.at }); continue; }
        about.set(one.book, one.said);
        if (one.said !== named.get(one.book)) subjects.set(one.said, one.book);
    }

    // ---- the chapters, named within their books ----
    for (const one of read) {
        if (one.file === '.cover.tsx' || one.file === '.book.tsx') continue;
        const within = named.get(one.book.folder);
        if (within === undefined) continue;
        const [title, ...others] = titling(one);
        const said = title === undefined ? '' : titleOf(title.name, false);
        if (said === '') { untitled.push({ at: one.book.folder, file: one.path }); continue; }
        // A chapter whose title is the name of its book is an ordinary chapter, and its address is the
        // address of the cover, which `wellformed` reports. This loop used to skip it without a report,
        // and a skipped chapter is not listed, not resolved and not checked.
        const id = titles(one.book, one.file);
        spots.set(id, { id, at: one.book.folder, file: one.path, kind: 'chapter', book: one.book.folder });
        calls(`${within}${separator}${said}`, id, { file: one.path, line: title.line }, title.words);
        for (const other of others)
            if (titleOf(other.name, false) !== said)
                titledTwice.push({ by: id, said: other.said, at: { file: one.path, line: other.line } });
    }

    // ---- the anchors, named within their books ----
    //
    // `[[[ X ]]]` allocates an address at its position, so it is a spot of its book with its own name.
    // A reference `$[[ ./X ]]` resolves to it in the same way as to a chapter, and `wellformed` refuses
    // a name that two spots of one book have.
    for (const one of read) {
        const within = named.get(one.book.folder);
        if (within === undefined) continue;
        const by = speaks(one.book, one.file);
        for (const said of one.reading.annotations) {
            if (said.form.is !== 'mention' || said.name.of !== 'book' || said.name.book === '') continue;
            const id = `${by}#${said.name.book}`;
            spots.set(id, { id, at: one.book.folder, file: one.path, kind: 'anchor', book: one.book.folder });
            calls(`${within}${separator}${said.name.book}`, id, { file: one.path, line: said.line }, said.words);
        }
    }

    const of = (said: string): SpotId | undefined => {
        const held = names.get(tidy(said));

        return held !== undefined ? (held.length === 1 ? held[0].spot : undefined) : subjects.get(tidy(said));
    };

    const spells = (held: Name, book: SpotId): string => key(held, named.get(book));
    const reaches = (held: Name, book: SpotId): SpotId | undefined =>
        (itself(held, named.get(book)) ? book : of(spells(held, book)));

    // ---- the edges, each normalised from the end that declared it ----
    //
    // An edge runs from the agent to the object: from an author to the writing, and from a catalogue to
    // the book that it catalogues. The end that a writing occupies therefore decides whether its id is
    // the `from` or the `to` of the edge.
    // ---- the literals, stored with the files beside each chapter ----
    //
    // A literal inserts a file of the chapter that contains it. A resource is never read, so a literal
    // inside a resource inserts nothing.
    const inserting: Structure['inserting'] = [];
    for (const one of read)
        inserting.push({ by: speaks(one.book, one.file), file: one.file, path: one.path, accompanying: one.book.resources.get(one.file) ?? [], imports: one.imports, literals: one.reading.literals.map(said => ({ name: said.name, said: said.said, line: said.line })) });

    for (const one of read) {
        const by = speaks(one.book, one.file);
        for (const said of one.reading.refused) refused.push({ by, said: said.said, at: { file: one.path, line: said.line }, why: said.why });
        for (const said of one.reading.references) mentions.push({ by, book: one.book.folder, name: said.name, said: said.said, at: { file: one.path, line: said.line } });
        for (const said of one.reading.annotations) {
            if (said.form.is !== 'edge') continue;
            const other = reaches(said.name, one.book.folder);
            if (other === undefined) {
                mentions.push({ by, book: one.book.folder, name: said.name, said: said.said, at: { file: one.path, line: said.line } });
                continue;
            }
            const from = said.form.end === 'source' ? by : other;
            const to = said.form.end === 'source' ? other : by;
            const at = edgeKey(said.form.relation, from, to);
            const held = edges.get(at) ?? { relation: said.form.relation, from, to, ends: [] };
            held.ends.push({ by, end: said.form.end, at: { file: one.path, line: said.line } });
            edges.set(at, held);
        }
    }

    // ---- the spots that a reference in the library resolves to ----
    //
    // Doug, 2026-09-20: "it should also refuse when nothing references a mention in the whole
    // library. It is unnecessary in that case and we want a compact library." The structure records
    // the spots that a reference resolves to, and `wellformed` reports a name that no reference uses.
    const referred = new Set<SpotId>();
    for (const one of mentions) {
        const spot = reaches(one.name, one.book);
        if (spot !== undefined) referred.add(spot);
    }

    // ---- the relations, each with the type that its check needs ----
    //
    // An author and a canonical catalogue are functions: a spot has one of each. A topic is a relation
    // that a spot may have many times and that may form a cycle. The different types prevent a cycle
    // check from running on the relation in which cycles are valid.
    const authorOf = new Map<SpotId, SpotId>();
    const subjectOf = new Map<SpotId, SpotId>();
    const topicsOf = new Map<SpotId, Set<SpotId>>();
    for (const edge of edges.values()) {
        if (edge.relation === 'author') authorOf.set(edge.to, edge.from);
        if (edge.relation === 'subject') subjectOf.set(edge.to, edge.from);
        if (edge.relation === 'topic') topicsOf.set(edge.to, (topicsOf.get(edge.to) ?? new Set()).add(edge.from));
    }

    // ---- the table of contents, which contains the answering forms of a book ----
    //
    // A table lists the entities that it refers to and answers for. The list is read from the notation
    // in `.table.tsx` and from no element. A reference lists a chapter of the same book,
    // `$[[ ./The Shelves ]]`, and an answering form lists a book that the table catalogues,
    // `[[ The Log ]]**`, which is canonical when the form is a subject form. Doug, 2026-09-19: "the
    // table needs links to its chapters and the books that those chapters are synopses of." The list is
    // read for each table, because the row that an element rendered belongs to the runtime and the
    // compiler reads no tag.
    const lists = new Map<SpotId, Map<SpotId, Listing>>();
    for (const one of read) {
        if (one.file !== '.table.tsx') continue;
        const listings = new Map<SpotId, Listing>();
        for (const referring of one.reading.references) {
            const spot = reaches(referring.name, one.book.folder);
            if (spot === undefined || spot === one.book.folder) continue;
            if (spots.get(spot)?.kind === 'chapter' && spots.get(spot)?.book === one.book.folder)
                listings.set(spot, { of: spot, kind: 'chapter', canonical: false, at: { file: one.path, line: referring.line } });
        }
        for (const said of one.reading.annotations) {
            if (said.form.is !== 'edge' || said.form.end !== 'source') continue;
            const spot = reaches(said.name, one.book.folder);
            if (spot === undefined || spot === one.book.folder) continue;
            listings.set(spot, {
                of: spot,
                kind: 'book',
                canonical: said.form.relation === 'subject',
                at: { file: one.path, line: said.line },
            });
        }
        lists.set(one.book.folder, listings);
    }

    // ---- the index, which lists the files beside each chapter ----
    //
    // An entry shows the name of a file, by identifier and type as a literal does, and refers to the chapter
    // that has the file: `$[[ code.ts ]]( ./The Sheet )`. The compiler reads no element, so this form is the
    // entry, whatever annotation its paragraph has. A reference that shows the title of its chapter is a link
    // to the chapter and not an entry, because a title may look like a file: `Node.js`.
    const indexed: Indexed[] = [];
    for (const one of read) {
        if (one.file !== '.table.tsx') continue;
        for (const referring of one.reading.references) {
            const file = literal(referring.words);
            const spot = reaches(referring.name, one.book.folder);
            if (file?.of !== 'file' || spot === undefined) continue;
            if (spot !== one.book.folder && spots.get(spot)?.kind !== 'chapter') continue;
            if (referring.words === named.get(spot) || referring.words === displayed.get(spot)) continue;
            indexed.push({ by: one.book.folder, of: spot, identifier: file.identifier, type: file.type, at: { file: one.path, line: referring.line } });
        }
    }

    // ---- the books that may author ----
    //
    // Doug, 2026-09-25, states the whole rule: "1. A book that is by its subject — There can be
    // only one of those. 2. Any book catalogued by one that is a subject." The origin is the one book
    // whose author is its own subject, the autobiography. The other authors are the books whose subject
    // is the origin, where the subject is their single canonical catalogue and never a topic. The rule
    // is one step and not a traversal of the tree.
    const alone = [...spots.keys()].filter(id => authorOf.get(id) === id);
    const origin = alone.length === 1 ? alone[0] : undefined;
    const authors = new Set<SpotId>();
    if (origin !== undefined) {
        authors.add(origin);
        for (const [book, subject] of subjectOf)
            if (subject === origin)
                authors.add(book);
    }

    // ---- the headings, each with the id that the render makes from its words ----
    const headings: Structure['headings'] = read.flatMap(one => one.headings.map(heading => ({ book: one.book.folder, by: speaks(one.book, one.file), file: one.path, line: heading.line, words: heading.words })));

    return { spots, names, named, of, reaches, spells, edges, authorOf, subjectOf, topicsOf, lists, indexed, origin, authors, mentions, headings, refused, untitled, about, titledTwice, referred, inserting };
};
