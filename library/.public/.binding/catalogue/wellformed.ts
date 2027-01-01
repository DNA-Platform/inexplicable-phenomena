import { basename } from 'node:path';
import type { Diagnostic } from '../inventory/library';
import { catalogue, type Catalogue } from './configuration';
import { escaped, last, separator, spelt } from './language';
import { identifier } from '@dna-platform/public';
import type { Naming, SpotId, Structure } from './structure';

// The rules for a well-formed library, checked on the compiled structure. The function returns
// faults and throws nothing. The phase that calls it decides how to report a fault.
//
// `catalogue/wellformed.ts` is a proxy name. Doug has not approved it.
//
// The core rule: one book is by its own subject, the autobiography, and there is only one such
// book. A book may author when that autobiography is its subject. The catalogue is a tree, and the
// topics are a free overlay on it. Every fault message uses the terms of the library, because the
// person who reads the message is working on a book and not on a graph.

// The faults that a library can have. The list is closed. Each fault names a condition that a
// person can state about their own library without knowing this code.
export const faults = {
    malformed: 'MALFORMED-ANNOTATION',
    noTitle: 'NO-TITLE',
    duplicateTitle: 'DUPLICATE-TITLE',
    titledTwice: 'TITLED-TWICE',
    unknownReference: 'UNKNOWN-REFERENCE',
    notListed: 'NOT-LISTED',
    chapterNotListed: 'CHAPTER-NOT-LISTED',
    fileNotListed: 'FILE-NOT-LISTED',
    notASubject: 'NOT-A-SUBJECT',
    noLibrary: 'NO-LIBRARY',
    twoLibraries: 'TWO-LIBRARIES',
    circularCatalogue: 'CIRCULAR-CATALOGUE',
    topicIsCatalogue: 'TOPIC-IS-CATALOGUE',
    notInTheTable: 'NOT-IN-THE-TABLE',
    noAuthor: 'NO-AUTHOR',
    noSelfAuthor: 'NO-SELF-AUTHOR',
    twoSelfAuthors: 'TWO-SELF-AUTHORS',
    mayNotAuthor: 'MAY-NOT-AUTHOR',
    unreferencedMention: 'UNREFERENCED-MENTION',
    sameAddress: 'SAME-ADDRESS',
    noAddress: 'NO-ADDRESS',
    reservedAddress: 'RESERVED-ADDRESS',
    // A literal names a file beside its chapter, and a literal names every file beside a chapter. Doug,
    // 2026-09-28: "the compiler can now enforce that all resources are used… every resource file
    // (except this, which is optional) must be specified." Sprint 92.
    unknownFile: 'UNKNOWN-FILE',
    unusedFile: 'UNUSED-FILE',
} as const;

// The folders to which the binder writes its own files, so no book may have that address: the folder
// of the bundle, which is the `assetsDir` of vite. A book named "Assets" would be written into it.
const reserved = new Set(['assets']);

const wrote = (structure: Structure, id: SpotId): { at: string; file: string } => {
    const spot = structure.spots.get(id);

    return { at: spot?.at ?? id, file: spot?.file ?? id };
};

// The name of a book, for use in a message. It is never used in a comparison: every comparison
// below is between ids. A book whose title has an unusual apostrophe is printed with it, and no
// check is affected.
//
// It is a lookup and not a search. An earlier version scanned every name in the library, and this
// function is called inside loops over books. That cost is small at six books and is the whole
// run time at a thousand. Measured 2026-09-18: this file went from 10 ms at 100 books to 342 ms at
// 1000, a cost 34 times higher for a library ten times larger, while the structure beside it
// remained linear.
const called = (structure: Structure, id: SpotId): string => structure.named.get(id) ?? id;

// The form that the other end of a connection must contain, written for an author to copy.
// [The notation](./language.ts) spells it, so the positions of the stars are not written in this file. A
// message that reports a missing connection without the text to write forces the author to read the
// compiler. Only a catalogue and a topic have an answering form. An author has none.
const owes = (relation: 'subject' | 'topic', name: string, facing: 'up' | 'down'): string =>
    spelt(relation, facing === 'up' ? 'target' : 'source', name);

const speaks = (relation: 'subject' | 'topic'): string =>
    relation === 'subject' ? 'catalogue' : 'topical catalogue';

export const wellformed = (structure: Structure, chosen: Catalogue = catalogue.defaults): Diagnostic[] => {
    const wrong: Diagnostic[] = [];
    const books = [...structure.spots.values()].filter(spot => spot.kind === 'book');

    // A library with no books is a fault and does not pass. Every check below iterates over books, so
    // an empty structure satisfies all of them. For that reason this file once reported WELL-FORMED for
    // a library that it had failed to read. The fixture caught it in the hour in which the reader
    // changed: four cases that must fail passed without a report. The team noticed only because those
    // cases had been written to fail first.
    if (books.length === 0)
        wrong.push({ fault: faults.noLibrary, at: '', file: '', says: 'nothing here names a book — a library is books, and a specification over none of them passes by saying nothing' });

    // ---- the text that was written and could not be read ----
    //
    // The compiler refuses each one by name and does not ignore it. A run of brackets that does not
    // balance, or a number of stars that has no form, is an attempt to write a form that the notation
    // does not have. The compiler must report it, because an annotation that does nothing looks the same
    // as an annotation that works.
    for (const one of structure.refused)
        wrong.push({ fault: faults.malformed, at: wrote(structure, one.by).at, file: one.at.file, says: `line ${one.at.line}: "${one.said}" is not written in a form the notation has — ${one.why ?? 'brackets balance and there are two of them, the stars stand on one side only, three brackets carry none, and an author is answered by nothing, so [[ X ]]* is not a form'}` });

    // ---- a literal names a file beside its chapter, and a literal names every file beside a chapter ----
    //
    // `![[ this ]]` needs no file, and no file needs a `![[ this ]]`. Every other literal names a file by
    // identifier and type, and a file that no literal names does not belong beside the chapter. Doug:
    // "the compiler can now enforce that all resources are used."
    for (const one of structure.inserting) {
        for (const held of one.literals) {
            if (held.name.of === 'this') continue;
            const { identifier: id, type } = held.name;
            if (one.accompanying.some(file => file.identifier === id && file.type === type)) continue;
            wrong.push({ fault: faults.unknownFile, at: one.by, file: one.path, says: `line ${held.line} inserts "${held.said}", and no file beside this chapter is named so — a file beside it is the chapter's name, one character, then ${held.said}` });
        }
        // A file is used when the chapter inserts it or imports it. A file beside a chapter may be a tool
        // that the chapter runs and not a text that it prints. The rendered table of Some Projects is one.
        for (const file of one.accompanying) {
            if (one.literals.some(held => held.name.of === 'file' && held.name.identifier === file.identifier && held.name.type === file.type)) continue;
            if (one.imports.some(specifier => specifier.split('/').pop() === file.file)) continue;
            wrong.push({ fault: faults.unusedFile, at: one.by, file: one.path, says: `${file.file} stands beside this chapter and nothing in it inserts or imports it — a file beside a chapter is named by ![[ ${file.identifier}${file.type} ]] or imported, or it does not belong there` });
        }
    }

    // ---- one title, one book ----
    for (const [said, held] of structure.names) {
        if (held.length < 2) continue;
        for (const naming of held)
            wrong.push({ fault: faults.duplicateTitle, at: wrote(structure, naming.spot).at, file: naming.at.file, says: `"${said}" is the title here at line ${naming.at.line}, and also in ${held.filter(other => other !== naming).map(other => `${other.at.file} line ${other.at.line}`).join(', ')} — one title, one book` });
    }

    // ---- one address names one entity ----
    //
    // A name is the text that a person writes, and an address is the text in a URL. The slug between
    // them is not one-to-one: "Doug's Library" and "Dougs Library" are two names with one address,
    // as are "The Sheet" and "the sheet", and "???" has no address. The address of a book is
    // `/slug/` in the library, and the address of a chapter is `/book/slug/` below it. The title of
    // every chapter and every mention has `#slug` as its id within its book, on one page when the
    // book renders as one page. Within a book a slug therefore names one entity, and a chapter whose
    // title is the name of its book collides with the id of the title of the cover. Doug, 2026-09-20:
    // "Use principles of urls. Do you ever get the same? Then validate that that scenario is impossible."
    const addressed = new Map<string, { said: string; naming: Naming }[]>();
    const claims = (key: string, said: string, naming: Naming): void => { addressed.set(key, [...(addressed.get(key) ?? []), { said, naming }]); };
    for (const [said, held] of structure.names)
        for (const naming of held) {
            const spot = structure.spots.get(naming.spot);
            if (spot === undefined) continue;
            const slugged = identifier.slug(last(said));
            if (slugged === '') { wrong.push({ fault: faults.noAddress, at: spot.at, file: naming.at.file, says: `"${said}" at line ${naming.at.line} leaves nothing to stand at once it is an address — a name carries a letter or a digit` }); continue; }
            if (spot.kind === 'book') {
                if (reserved.has(slugged)) wrong.push({ fault: faults.reservedAddress, at: spot.at, file: naming.at.file, says: `"${said}" would stand at /${slugged}/, where the binder writes its own files — a book stands nowhere the binder does` });
                claims(`/${slugged}/`, said, naming);
            }
            // A title whose address is the address of its book (the title of a cover, and the title of a synopsis,
            // which links to its book) names no fragment, so the page gives it the id made from its words. Every
            // other naming has the fragment made from its key. The check uses the id as rendered, so a cover that
            // is shown in the same words as the name of a chapter of its book is caught here and not by the proof
            // at the end of a bind. Sprint 111, U17.
            const worn = spot.kind === 'book' || basename(spot.file) === '.synopsis.tsx' ? identifier.slug(naming.words) : slugged;
            if (worn === '') { wrong.push({ fault: faults.noAddress, at: spot.at, file: naming.at.file, says: `"${naming.words}" at line ${naming.at.line} is shown in words that leave no id once slugged — a title whose address is its book's wears the id its words make, so they carry a letter or a digit` }); continue; }
            claims(`/${spot.book}/#${worn}`, said, naming);
        }
    // The id of a heading is the slug that the render makes from its words, on the one page of its book. A
    // heading that repeats the title of its chapter, another heading of the book or the id of a mention is
    // therefore refused here, in the first second of the catalogue, and not by the proof after the render.
    // Sprint 118, D5, at the third occurrence of Solutions 107. The slug is the same slug that the
    // addresses use.
    for (const heading of structure.headings) {
        const worn = identifier.slug(heading.words);
        if (worn === '') continue;
        claims(`/${heading.book}/#${worn}`, heading.words, { spot: heading.by, at: { file: heading.file, line: heading.line }, words: heading.words });
    }
    for (const [key, held] of addressed) {
        if (held.length < 2 || new Set(held.map(one => one.said)).size < 2) continue;
        for (const one of held)
            wrong.push({ fault: faults.sameAddress, at: wrote(structure, one.naming.spot).at, file: one.naming.at.file, says: `"${one.said}" at line ${one.naming.at.line} and ${held.filter(other => other !== one).map(other => `"${other.said}" in ${other.naming.at.file} line ${other.naming.at.line}`).join(', ')} would stand at one address — a name is a thing of its own only where its address is` });
    }

    for (const book of books)
        if (!structure.named.has(book.id))
            wrong.push({ fault: faults.noTitle, at: book.at, file: book.file, says: `${book.at} has no title — a book says what it is called with <Title> on its cover` });

    // Every chapter has a title, because a chapter with no title cannot be listed, cannot be referred
    // to and has no address. The cover is the one file that titles an entity other than itself: its
    // title names the book, and the cover is the first chapter of that book.
    for (const one of structure.untitled)
        wrong.push({ fault: faults.noTitle, at: one.at, file: one.file, says: `${one.file.split(/[\/]/).pop()} has no title — every chapter says what it is called with a title form, [[ Its Name ]]` });

    // A file titles one entity. A title form names the writing of its file. The second title form of a
    // cover is its About, the name of the subject that its book represents: the title of the book
    // itself, or a name that no other book has as its title or its About. A second title form that
    // names another book is therefore a second title.
    for (const one of structure.titledTwice)
        wrong.push({ fault: faults.titledTwice, at: wrote(structure, one.by).at, file: one.at.file, says: `line ${one.at.line} titles "${one.said}", and this file already titles "${called(structure, one.by)}" — a file titles one thing, and a cover's About names the subject its own book represents, which no other book is called or about` });

    if (wrong.length > 0) return wrong;

    // ---- every reference resolves ----
    //
    // A reference uses a name and an annotation creates a name. Creating a name cannot fail because the
    // name does not exist. A reference is therefore the one part of the notation that can be wrong by
    // absence: a `$[[ X ]]`, or an edge whose other end is not in the library. A table that lists a
    // missing chapter is this fault.
    for (const one of structure.mentions) {
        if (structure.reaches(one.name, one.book) !== undefined) continue;
        wrong.push({ fault: faults.unknownReference, at: wrote(structure, one.by).at, file: one.at.file, says: `line ${one.at.line} refers to "${structure.spells(one.name, one.book)}", and nothing in this library is called that` });
    }

    // ---- every name that an annotation creates is used ----
    //
    // Doug, 2026-09-20: "it should also refuse when nothing references a mention in the whole
    // library. It is unnecessary in that case and we want a compact library." The table of a book uses
    // the name of a chapter, and a catalogue uses the name of a book. Only a reference uses the name
    // of a mention `[[[ X ]]]`.
    for (const spot of structure.spots.values()) {
        if (spot.kind !== 'anchor' || structure.referred.has(spot.id)) continue;
        const naming = structure.names.get(`${called(structure, spot.book)}${separator}${called(structure, spot.id)}`)?.find(one => one.spot === spot.id);
        wrong.push({ fault: faults.unreferencedMention, at: spot.at, file: spot.file, says: `"${called(structure, spot.id)}" is named${naming === undefined ? '' : ` at line ${naming.at.line}`} and nothing in the library refers to it — a name nobody spends is unnecessary, and a library is compact` });
    }

    // ---- a catalogue has an answering form for every book below it ----
    //
    // The two-way rule. A book that states "I am catalogued by X" is one half of a connection, and X
    // stating "I catalogue that book" is the other half. One half alone is a claim that no other file
    // confirms. Measured before this rule existed: two books in Doug's library were reachable from no
    // page that a reader could open, and every check passed.
    //
    // A book that is its own catalogue is one exception, because both ends of that connection are the
    // same book, which makes the book the root and not a claim. An author is the other exception: the
    // notation has had no answering form for an author since 2026-09-25, so a By is the whole edge, and
    // the colouring decides which books may author.
    for (const edge of structure.edges.values()) {
        if (edge.relation === 'author' || edge.from === edge.to || edge.ends.length > 1) continue;
        const half = edge.ends[0];
        const other = half.end === 'source' ? edge.to : edge.from;
        const mine = half.end === 'source' ? edge.from : edge.to;
        const owed = owes(edge.relation, called(structure, mine), half.end === 'source' ? 'up' : 'down');
        wrong.push({
            fault: faults.notListed,
            at: wrote(structure, other).at,
            file: wrote(structure, other).file,
            says: `"${called(structure, edge.to)}" says its ${speaks(edge.relation)} is "${called(structure, edge.from)}", written in ${half.at.file} line ${half.at.line}, and "${called(structure, other)}" does not answer for it — it owes ${owed}`,
        });
    }

    // A book is filed only under a book that has an About. Doug, 2026-09-25: "Any book can be
    // About something, but that allows other books to then be able to use it as a subject catalogue."
    // A cover states the About of its book with a second title form that names the book. The catalogue
    // of the library, which catalogues itself, needs one as well.
    for (const edge of structure.edges.values()) {
        if (edge.relation !== 'subject' || structure.about.has(edge.from)) continue;
        const half = edge.ends.find(h => h.end === 'target') ?? edge.ends[0];
        wrong.push({ fault: faults.notASubject, at: wrote(structure, edge.to).at, file: half.at.file, says: `line ${half.at.line} files "${called(structure, edge.to)}" under "${called(structure, edge.from)}", which is about nothing — a book is a subject when its cover says what it is about, [[ ${called(structure, edge.from)} ]] after its title` });
    }

    // ---- the table of contents, which contains the answering forms of a book ----
    //
    // Doug, 2026-09-18: "have you validated one edge of the cataloguing graph because it is present
    // in the table of contents of the catalogues — we need that part too." The compiler had not: an
    // annotation in any dot-chapter of the book confirmed every catalogue edge, and the same line
    // written on the cover passed in the same way. The table had no role in the check.

    // A table refers to every chapter of its book, including itself. Doug, 2026-10-05: "The table
    // needs to refer to all chapters including itself. Might as well be there, though frequently it
    // will be placed in some interesting place." The table is the link aggregator: "it can present
    // them, but it could also expose them to be consumed by the rest of the system". The compiler
    // counts a link only where it is written: in the file of the table, in the notation. The rule
    // applied until 2026-09-26, when a table could be rendered from the mentions of its chapters, and
    // it was removed on that day. A rendered table now writes its links and renders them too. The cover
    // needs no entry, because its title names the book.
    for (const spot of structure.spots.values()) {
        if (spot.kind !== 'chapter' || structure.lists.get(spot.book)?.has(spot.id) === true) continue;
        const table = wrote(structure, `${spot.book}/.table.tsx`);
        wrong.push({ fault: faults.chapterNotListed, at: table.at, file: table.file, says: `"${called(structure, spot.id)}" is a chapter of "${called(structure, spot.book)}" and its table of contents does not refer to it — a table refers to every chapter of its book, itself among them, $[[ ./${called(structure, spot.id)} ]]` });
    }

    // An index lists the files beside each chapter. Doug, 2027-01-01, on this check: "We want it enforcing
    // what is in the book". An entry for a file that its chapter does not have is refused in every library.
    // A file that the index leaves out is refused when the library has set `index`, because a library may
    // have no index. An entry that is a type alone is not refused: `.Doug` has the form of a file with no
    // identifier, and it is how a catalogue shows the name of a book.
    const beside = new Map(structure.inserting.map(one => [one.path, one.accompanying]));
    const indexed = new Set<string>();
    for (const one of structure.indexed) {
        const file = `${one.identifier}${one.type}`;
        indexed.add(`${one.by} ${one.of} ${file}`);
        if (one.identifier === '' || beside.get(wrote(structure, one.of).file)?.some(held => held.identifier === one.identifier && held.type === one.type) === true) continue;
        wrong.push({ fault: faults.unknownFile, at: wrote(structure, one.by).at, file: one.at.file, says: `line ${one.at.line} lists "${file}" beside "${called(structure, one.of)}", and that chapter has no such file. The name of a file beside a chapter is the name of the chapter, one character, then ${file}` });
    }
    if (chosen.index)
        for (const spot of structure.spots.values()) {
            if (spot.kind === 'anchor') continue;
            for (const held of beside.get(spot.file) ?? []) {
                const file = `${held.identifier}${held.type}`;
                if (indexed.has(`${spot.book} ${spot.id} ${file}`)) continue;
                const table = wrote(structure, `${spot.book}/.table.tsx`);
                wrong.push({ fault: faults.fileNotListed, at: table.at, file: table.file, says: `${held.file} is a file beside "${called(structure, spot.id)}", and the index of "${called(structure, spot.book)}" does not list it. The entry to write is $[[ ${file} ]]( ./${escaped(called(structure, spot.id))} )` });
            }
        }

    // The answering half of a catalogue edge is written in the table. A statement in another file that
    // the catalogue contains a book is in the wrong place: a reader reads the table of contents, so
    // the statement has to be there. Doug, 2026-09-19: "the table needs links to its chapters and the
    // books that those chapters are synopses of." Until 2026-10-05 the compiler also required a link
    // to the synopsis of each book, as NO-SYNOPSIS. Every book has a synopsis and its own table refers
    // to it, so the link from the catalogue to the book is sufficient.
    for (const edge of structure.edges.values()) {
        if (edge.relation !== 'subject' || edge.from === edge.to) continue;
        const answering = edge.ends.find(one => one.end === 'source');
        if (answering === undefined || answering.at.file.endsWith('.table.tsx')) continue;
        wrong.push({ fault: faults.notInTheTable, at: wrote(structure, edge.from).at, file: answering.at.file, says: `"${called(structure, edge.from)}" says it catalogues "${called(structure, edge.to)}" at line ${answering.at.line}, which is not its table of contents — a catalogue answers for what it holds where a reader can see it` });
    }

    // ---- the catalogue is a tree ----
    for (const book of books) {
        // The library catalogues itself, and that book is the root and not a cycle. The case is handled
        // here as well as in the loop below, because the traversal starts with the book already visited,
        // so the self-edge of the root would be read as a cycle at the first step.
        const above = structure.subjectOf.get(book.id);
        if (above === undefined || above === book.id) continue;
        const seen = new Set<SpotId>([book.id]);
        let here = above;
        for (;;) {
            if (seen.has(here)) { wrong.push({ fault: faults.circularCatalogue, at: book.at, file: book.file, says: `walking up from "${called(structure, book.id)}" through its catalogues comes back to "${called(structure, here)}" without reaching the library — the canonical catalogue is a tree` }); break; }
            seen.add(here);
            const next = structure.subjectOf.get(here);
            // The library is its own catalogue, and the traversal stops there. A self-edge at the root is
            // the terminating case and not a cycle. Found by running this check on Doug's own library, in
            // which every book reported a circular catalogue, because the traversal reached the library,
            // found its self-edge and reported a cycle.
            if (next === undefined || next === here) break;
            here = next;
        }
    }

    // The catalogue of the library is the one book that catalogues itself: it is filed under its own
    // About. A book that is filed under no book is not the library by default. It is a book that no
    // catalogue has filed. Doug, 2026-10-02: "make sure that the compiler enforces that we need to have
    // a library catalogue."
    const library = books.filter(book => structure.subjectOf.get(book.id) === book.id);
    const unfiled = books.filter(book => structure.subjectOf.get(book.id) === undefined);
    if (library.length === 0 && books.length > 0) {
        const top = unfiled[0];
        if (top === undefined)
            wrong.push({ fault: faults.noLibrary, at: books[0].at, file: books[0].file, says: 'every book here is catalogued by another and none of them is the library — a catalogue is a tree and a tree has a root' });
        else
            wrong.push({ fault: faults.noLibrary, at: top.at, file: top.file, says: `"${called(structure, top.id)}" is catalogued by nothing and does not catalogue itself — the library's own catalogue is filed under what it is about, which is itself, ${owes('subject', structure.about.get(top.id) ?? called(structure, top.id), 'up')} on its cover` });
    }
    const roots = [...library, ...unfiled];
    if (roots.length > 1)
        for (const root of roots)
            wrong.push({ fault: faults.twoLibraries, at: root.at, file: root.file, says: `"${called(structure, root.id)}" stands at the top, ${library.includes(root) ? 'cataloguing itself' : 'catalogued by nothing'}, and so ${roots.length > 2 ? 'do' : 'does'} ${roots.filter(other => other !== root).map(other => `"${called(structure, other.id)}"`).join(', ')} — one of these is the library and the rest belong under it` });

    // ---- a topic is one of the OTHER catalogues that list a book ----
    for (const [id, topics] of structure.topicsOf)
        for (const topic of topics) {
            if (structure.subjectOf.get(id) !== topic) continue;
            const spot = wrote(structure, id);
            wrong.push({ fault: faults.topicIsCatalogue, at: spot.at, file: spot.file, says: `"${called(structure, id)}" names "${called(structure, topic)}" as a topic and as its canonical catalogue — a topic is one of the OTHER catalogues it stands in` });
        }

    // ---- authorship: the autobiography, and the books it catalogues ----
    const itself = [...structure.authorOf].filter(([of, by]) => of === by).map(([of]) => of);
    if (itself.length === 0 && books.length > 0)
        wrong.push({ fault: faults.noSelfAuthor, at: books[0].at, file: books[0].file, says: 'no book here is by its own subject — a library is grounded by one autobiography, and without it every attribution rests on nothing' });
    if (itself.length > 1)
        for (const one of itself)
            wrong.push({ fault: faults.twoSelfAuthors, at: wrote(structure, one).at, file: wrote(structure, one).file, says: `"${called(structure, one)}" is by its own subject, and so ${itself.length > 2 ? 'are' : 'is'} ${itself.filter(other => other !== one).map(other => `"${called(structure, other)}"`).join(', ')} — there can be only one of those` });

    if (structure.origin !== undefined)
        for (const book of books) {
            const author = structure.authorOf.get(book.id);
            if (author === undefined) { wrong.push({ fault: faults.noAuthor, at: book.at, file: book.file, says: `"${called(structure, book.id)}" says nowhere who wrote it — every book names its author` }); continue; }
            if (structure.authors.has(author)) continue;

            // The reason that a book may not author, stated as the rule and not as membership of a set.
            // Doug, 2026-09-25: "1. A book that is by its subject — There can be only one of those. 2. Any
            // book catalogued by one that is a subject." An author that is not the one book by its own
            // subject fails the rule at its subject, which is missing or is another book.
            const above = structure.subjectOf.get(author);
            const because = above === undefined
                ? `"${called(structure, author)}" is catalogued by nothing`
                : `"${called(structure, author)}" is catalogued by "${called(structure, above)}", which is not the one book by its own subject`;
            wrong.push({ fault: faults.mayNotAuthor, at: book.at, file: book.file, says: `"${called(structure, book.id)}" is authored by "${called(structure, author)}", which may not author: ${because}` });
        }

    return wrong;
};
