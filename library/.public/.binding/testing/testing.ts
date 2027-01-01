import { join } from 'node:path';
import type { Configuration } from '../configuration/configuration';
import { handedPlaces, heard, lastLine } from '../children';
import { isTests } from '../inventory/filenames';
import type { Book, Diagnostic, Library } from '../inventory/library';
import { graph } from '../manifest/graph';
import { fixed } from '../specification/specifying';

export type Suite = { folder: string; file: string; runner: string };
export type Answer = { suite: Suite; kept: boolean; out: string };
export type Verdict = { tested: string[]; unchanged: string[]; answers: Answer[]; failures: Diagnostic[] };

export const suitesOf = (book: Book, chosen: Configuration): Suite[] =>
    [...book.resources.values()].flat().filter(isTests)
        .map(resource => ({ folder: book.folder, file: join(book.path, resource.file), runner: chosen.testing.runners[resource.type] }));

const run = async (binding: string, suites: Suite[]): Promise<Answer[]> => {
    const { [handedPlaces]: _, ...environment } = process.env;
    const { status, out } = await heard(process.execPath, ['--import', 'tsx', join(binding, 'testing', 'test.ts'), JSON.stringify(suites)], binding, { ...environment, NODE_ENV: 'development' });
    if (status !== 0) throw new Error(`the library could not be served to its tests (exit ${status ?? 'signal'})`);

    return JSON.parse(lastLine(out)) as Answer[];
};

// The books whose tests have not passed since the book or the binder changed. The record of a book has the
// digest at which its tests last passed.
export const untested = (binding: string, found: Library, chosen: Configuration, binder: string): string[] => {
    const inputs = [...fixed(binding), binder];
    const passed = new Map(graph.read(binding).books.map(entry => [entry.folder, entry.tested]));
    return found.books.filter(book => suitesOf(book, chosen).length > 0 && passed.get(book.folder) !== graph.digest(book, inputs)).map(book => book.folder);
};

export const testing = async (binding: string, found: Library, folders: string[], fresh: boolean, chosen: Configuration, binder: string): Promise<Verdict> => {
    const asked = new Set(folders);
    const books = found.books.filter(book => asked.has(book.folder) && suitesOf(book, chosen).length > 0);
    const inputs = [...fixed(binding), binder];
    const digests = new Map(books.map(book => [book.folder, graph.digest(book, inputs)]));
    const entries = graph.read(binding).books;
    const unchanged = new Set(entries.filter(entry => !fresh && digests.has(entry.folder) && entry.tested === digests.get(entry.folder)).map(entry => entry.folder));
    const stale = books.filter(book => !unchanged.has(book.folder));
    const answers = stale.length > 0 ? await run(binding, stale.flatMap(book => suitesOf(book, chosen))) : [];

    const broken = answers.filter(answer => !answer.kept);
    const refused = new Set(broken.map(answer => answer.suite.folder));
    const tested = new Set(stale.map(book => book.folder));
    graph.write(binding, { books: entries.map(entry => (tested.has(entry.folder) ? { ...entry, tested: refused.has(entry.folder) ? undefined : digests.get(entry.folder) } : entry)) });

    return {
        tested: [...tested],
        unchanged: [...unchanged],
        answers,
        failures: broken.map(answer => ({ fault: 'BROKEN-PROMISE', at: answer.suite.folder, file: answer.suite.file, says: lastLine(answer.out) || `${answer.suite.runner} failed and said nothing` })),
    };
};
