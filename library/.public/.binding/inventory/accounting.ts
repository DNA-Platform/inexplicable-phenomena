import type { Configuration } from '../configuration/configuration';
import { isTests } from './filenames';
import type { Diagnostic, Library } from './library';

// Every file in a library is accounted for, and this file decides it. A file in a book that is not
// the book file, a chapter, or a file beside a chapter is a file that no part of the library uses.
// Such a file stops the build, and the binder does not skip it. A library is semantic, so it has to
// compile.
//
// `.pubconfig` lists the files that a library has but does not build. An exemption can be wrong in
// more than one way, so each way is refused with its own fault name, and the author knows which
// correction to make.
//
// This file returns diagnostics and does not throw them. They have the one format of the compiler:
// the file, the fault, and the problem in the terms of the library. The phase therefore reports them
// as every phase does. Doug, 2026-09-28: "Make sure to have the binder/compiler deliver errors in a
// consistent way. It should be like a tool that compiles the code by binding the books of the
// library and, really, binding the whole library together."
export const faults = {
    excused: 'EXCUSED-INSIDE-A-BOOK',
    stale: 'STALE-EXEMPTION',
    unaccounted: 'UNACCOUNTED',
    clashing: 'CLASHING-IDENTIFIER',
    runnerless: 'NO-RUNNER',
};

export const misaccounted = (found: Library, chosen: Configuration): Diagnostic[] => {
    const wrong: Diagnostic[] = [];
    const unaccounted = found.books.flatMap(book => book.unaccounted.map(file => `${book.folder}/${file}`));
    const exempted = chosen.inventory.exclude.filter(one => one.includes('/'));

    // A library may not exempt files of its own books. `exclude` is for files that are in a library
    // but are not part of it: a checkout, an install, a folder of working notes. A path inside a book
    // is code that the library ships and that no chapter documents, and an exemption for it lets a
    // book stay wrong while the check passes. Measured 2026-09-16: seven components were in a book
    // and belonged to no chapter, the rule below named all seven, and they were written into
    // `exclude`. The build then passed for a day with a book that had no reference manual.
    const books = new Set(found.books.map(book => book.folder));
    for (const one of exempted.filter(path => books.has(path.slice(0, path.lastIndexOf('/')))))
        wrong.push({ fault: faults.excused, at: '.pubconfig', file: one, says: `inventory.exclude excuses a file standing inside a book — a library may keep a folder outside its build, but not a file its own book holds; give it a chapter, or take it out of the book` });
    if (wrong.length) return wrong;

    // An exemption that names no file is also refused, so that the list cannot accumulate entries
    // for files that no longer exist. A NAME in `exclude` prunes the walk and is handled there. Only
    // a PATH is checked here, because a folder that the walk did not enter leaves no record to check.
    for (const one of exempted.filter(path => !unaccounted.includes(path)))
        wrong.push({ fault: faults.stale, at: '.pubconfig', file: one, says: `inventory.exclude stands a path outside the build that the library does not hold` });
    if (wrong.length) return wrong;

    for (const one of unaccounted.filter(path => !exempted.includes(path)))
        wrong.push({ fault: faults.unaccounted, at: one.slice(0, one.lastIndexOf('/')), file: one, says: `neither a book, a chapter, nor a file accompanying one — give it a chapter, move it into a .book, or name it in .pubconfig inventory.exclude` });

    // Two files may not be beside one writing with the same identifier and type. Doug, 2026-09-28:
    // "the compiler would error on chapter-name.id.tsx, chapter-name-id.tsx, because ids must be
    // unique per type." The inventory lists these files in `clashing`. This loop refuses each file,
    // and the message names the conflict.
    for (const book of found.books)
        for (const one of book.clashing)
            wrong.push({ fault: faults.clashing, at: book.folder, file: `${book.folder}/${one.file}`, says: `accompanies ${one.writing} as "${one.identifier}" of type ${one.type}, which another file already does — identifiers are unique per type, so give one of them another identifier` });

    for (const book of found.books)
        for (const one of [...book.resources.values()].flat().filter(isTests))
            if (!(one.type in chosen.testing.runners))
                wrong.push({ fault: faults.runnerless, at: book.folder, file: `${book.folder}/${one.file}`, says: `its name ends in tests, so the binder runs it, and nothing says what runs a ${one.type}: name that in .pubconfig testing.runners` });

    return wrong;
};
