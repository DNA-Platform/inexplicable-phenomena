import { readdirSync } from 'node:fs';
import { Accompanying, Clashing, accompanies, accompanying, apparatus, before, isChapter, isDeclaration, withoutFinalExtension } from './filenames';

// Classifies every file in a book, in one read of the folder. A file is the book file, a dot-chapter,
// a numbered chapter, or a file beside a chapter. Any other file is listed so that the binder can
// refuse it. The three results (chapters, resources, unaccounted) come from one read, because they
// are three views of one classification, and a second walk would cost a second read and would be a
// second place in which the rules could differ. When this was written, 465 conversations were to be
// added to the library, and this function reads a directory that the binder already read.
//
// The chapters are returned in the order of the bind: the dot-chapters of the book, by name, then
// its numbered chapters by number. The order is defined once here, so that the module that the
// assembly writes and the file to which a failure is assigned use the same list.
export const accountOfFiles = (folder: string): { chapters: string[]; resources: Map<string, Accompanying[]>; unaccounted: string[]; clashing: Clashing[] } => {
    const filesInFolder = readdirSync(folder, { withFileTypes: true }).filter(entry => entry.isFile()).map(entry => entry.name);

    // A numbered .tsx file is a chapter unless it accompanies another chapter, which is the case when
    // its base is the name of another candidate, a separator and an identifier. `5-the-plate-figures.tsx`
    // is therefore a file beside the chapter `5-the-plate.tsx`. The decision is made once, with every
    // candidate known.
    const candidates = filesInFolder.filter(isChapter);
    const chaptersOnly = candidates.filter(one =>
        !candidates.some(other => other !== one && accompanies(withoutFinalExtension(one), withoutFinalExtension(other), 1)));
    const writings = filesInFolder.filter(name => apparatus.includes(name) || chaptersOnly.includes(name));

    // The writing that a file accompanies is the writing whose name without extension is the base of the
    // file, or is the start of that base up to a separator character. When several writings match, the
    // longest name is chosen, so that a writing whose name starts with the name of another writing
    // keeps its own files.
    const accompanied = (file: string): string | undefined => {
        const base = withoutFinalExtension(file);

        return writings
            .filter(writing => accompanies(base, withoutFinalExtension(writing), file.endsWith('.tsx') ? 1 : 0))
            .sort((one, two) => two.length - one.length)[0];
    };

    const resources = new Map<string, Accompanying[]>();
    const unaccounted: string[] = [];

    for (const file of filesInFolder) {
        if (writings.includes(file) || isDeclaration(file)) continue;
        const accompanies = accompanied(file);
        if (accompanies === undefined) { unaccounted.push(file); continue; }
        resources.set(accompanies, [...(resources.get(accompanies) ?? []), accompanying(file, accompanies)]);
    }

    // Identifiers are unique for each type among the files of a writing. Doug, 2026-09-28: "the compiler would
    // error on chapter-name.id.tsx, chapter-name-id.tsx, because ids must be unique per type." Both
    // files are listed, so that the author knows which two files conflict.
    const clashing: Clashing[] = [];
    for (const [writing, files] of resources)
        for (const one of files)
            if (files.some(other => other !== one && other.identifier === one.identifier && other.type === one.type))
                clashing.push({ ...one, writing });

    const chapters = [
        ...apparatus.filter(name => name !== '.book.tsx' && filesInFolder.includes(name)),
        ...chaptersOnly.sort(before),
    ];

    return { chapters, resources, unaccounted, clashing };
};
