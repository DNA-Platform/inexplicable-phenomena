import { window } from '../rendering/dom';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ReactElement } from 'react';
import type { ViteDevServer } from 'vite';
import { $ } from '@dna-platform/chemistry';
import { Book as publicBook, Specification } from '@dna-platform/public';
import { configure } from '../configuration/configuration';
import { walk } from '../inventory/walk';
import { around, type Book } from '../inventory/library';

export type Answer = { folder: string; walked: number; failures: string[] };

void window;

// Counts the writings that were specified, each once, in the `check` of the specification. `check`
// is the one place in which every rule set runs, and it is not a chemical, so no code bypasses it.
// The count that a person reads is the number of distinct writings. `since` returns the count for
// one book, and `check` is patched only once.
const counting = (): { since: () => number } => {
    const seen = new WeakSet<object>();
    let reached = 0;
    let last = 0;
    const check = Specification.prototype.check;
    Specification.prototype.check = function (this: Specification<object>, writing: object, code?: string) {
        if (!seen.has(writing)) { seen.add(writing); reached += 1; }

        return check.call(this, writing, code);
    };

    return { since: () => { const answer = reached - last; last = reached; return answer; } };
};

// The file to which a failure is assigned: the chapter file that the code of the failure names. The
// code of a failure starts at the book, as in `TheLibrary / Chapter 2 / Section 1: …`. The number
// of a chapter is its position in the contents of the book, which are its chapters in the order of
// its files, because the book module calls them in that order. A failure of the book itself is
// assigned to its `.book.tsx`.
const placed = (failure: string, book: Book): string => {
    const index = /^[^/:]+ \/ \S+ (\d+)/u.exec(failure)?.[1];
    const file = index === undefined ? undefined : book.files[Number(index)];

    return `${file ?? '.book.tsx'} › ${failure}`;
};

// Every book of the batch is specified in one process. Starting vite and a DOM takes three seconds
// before any book is read, and the first book also pays for loading the package. Each later book
// costs a fraction of that: measured 2026-09-15 on the wiki at 6.7s, then 1.5s, then 0.5s, against
// 3.1s of startup for each book when each had its own process. This pass renders nothing, so no
// theme is read and no book affects another. A pass that RENDERS keeps one process for each page,
// which is the only reason for the isolation.
//
// A book is created from its function and then specified. `book()` returns the book class with its
// chapters, `$` creates the writing, and `specify()` returns every failure under it. Doug: "We need
// the .public tests running that can call specify on the test library."
export const specify = async (server: ViteDevServer, folders: string[]): Promise<Answer[]> => {
    const { binding, library } = around(resolve(dirname(fileURLToPath(import.meta.url)), '..'));
    const found = walk(library, configure(binding));
    // The books are loaded through the one index that the assembly wrote, which the prerender and the
    // browser also use. The index is keyed by folder, because a name comes from the source, and the
    // catalogue has the names.
    const { books: open } = (await server.ssrLoadModule(join(binding, 'application', 'books.ts'))) as { books: Record<string, () => Promise<{ book: () => ReactElement }>> };
    const count = counting();
    const answers: Answer[] = [];

    const at = new Map(found.books.map(book => [book.folder, book]));
    for (const folder of folders) {
        const book = at.get(folder);
        if (book === undefined) throw new Error(`${folder} is not a book in ${library}`);
        const { book: written } = await open[folder]();
        const built = $(written(), publicBook);
        const failures = built.specify().map(failure => placed(failure, book));
        answers.push({ folder, walked: count.since(), failures });
    }

    return answers;
};
