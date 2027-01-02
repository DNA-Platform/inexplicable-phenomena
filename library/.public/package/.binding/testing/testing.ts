import { basename, join } from 'node:path';
import type { Configuration } from '../configuration/configuration';
import { handedPlaces, heard, lastLine } from '../children';
import { isTests, isUnitTests } from '../inventory/filenames';
import type { Book, Diagnostic, Library } from '../inventory/library';
import { graph } from '../manifest/graph';
import { fixed } from '../specification/specifying';

export type Suite = { folder: string; file: string; runner: string; isUnit: boolean };
export type Answer = { suite: Suite; kept: boolean; out: string };
export type Verdict = { tested: Suite[]; unchanged: Suite[]; answers: Answer[]; failures: Diagnostic[] };

type Assessment = { suite: Suite; digest: string; isUnchanged: boolean };

export const suitesOf = (book: Book, chosen: Configuration): Suite[] =>
    [...book.resources.values()].flat().filter(isTests)
        .map(resource => ({ folder: book.folder, file: join(book.path, resource.file), runner: chosen.testing.runners[resource.type], isUnit: isUnitTests(resource) }));

const run = async (binding: string, suites: Suite[]): Promise<Answer[]> => {
    const { [handedPlaces]: _, ...environment } = process.env;
    const { status, out } = await heard(process.execPath, ['--import', 'tsx', join(binding, 'testing', 'test.ts'), JSON.stringify(suites)], binding, { ...environment, NODE_ENV: 'development' });
    if (status !== 0) throw new Error(`the library could not be served to its tests (exit ${status ?? 'signal'})`);

    return JSON.parse(lastLine(out)) as Answer[];
};

// The files of tests of the books, each with the digest of its inputs: the file with everything that it
// imports, the whole of its book, the packages and the binder. The other files of tests of the book count by
// their names only, because no file of tests reads another. So a change to one file of tests makes only that
// file run again, and any other change to the book makes all of them run again.
const assess = (binding: string, books: Book[], chosen: Configuration, binder: string): Assessment[] => {
    const inputs = [...fixed(binding), binder];
    const passed = new Map(graph.read(binding).books.map(entry => [entry.folder, entry.passed]));
    return books.flatMap(book => {
        const suites = suitesOf(book, chosen);
        if (suites.length === 0) return [];
        const shared = graph.digest(book, inputs, suites.map(suite => suite.file));
        return suites.map(suite => {
            const digest = graph.fileDigest(suite.file, [shared]);
            return { suite, digest, isUnchanged: passed.get(book.folder)?.[basename(suite.file)] === digest };
        });
    });
};

// The books with a file of tests that has not passed since one of its inputs changed.
export const untested = (binding: string, found: Library, chosen: Configuration, binder: string): string[] =>
    [...new Set(assess(binding, found.books, chosen, binder).filter(one => !one.isUnchanged).map(one => one.suite.folder))];

// With `unit`, only the files of unit tests are run, and the record of every other file stays as it was.
export const testing = async (binding: string, found: Library, folders: string[], fresh: boolean, chosen: Configuration, binder: string, unit = false): Promise<Verdict> => {
    const asked = new Set(folders);
    const all = assess(binding, found.books.filter(book => asked.has(book.folder)), chosen, binder);
    const assessed = all.filter(one => !unit || one.suite.isUnit);
    const stale = assessed.filter(one => fresh || !one.isUnchanged);
    const answers = stale.length > 0 ? await run(binding, stale.map(one => one.suite)) : [];

    const broken = answers.filter(answer => !answer.kept);
    const refused = new Set(broken.map(answer => answer.suite.file));
    const before = new Map(graph.read(binding).books.map(entry => [entry.folder, entry.passed]));
    const passed = new Map<string, Record<string, string>>(all.map(one => [one.suite.folder, {}]));
    for (const { suite } of all.filter(one => !assessed.includes(one))) {
        const digest = before.get(suite.folder)?.[basename(suite.file)];
        if (digest !== undefined) Object.assign(passed.get(suite.folder) ?? {}, { [basename(suite.file)]: digest });
    }
    for (const { suite, digest } of assessed)
        if (!refused.has(suite.file)) Object.assign(passed.get(suite.folder) ?? {}, { [basename(suite.file)]: digest });
    graph.write(binding, { books: graph.read(binding).books.map(entry => ({ ...entry, passed: passed.get(entry.folder) ?? entry.passed })) });

    return {
        tested: stale.map(one => one.suite),
        unchanged: assessed.filter(one => !stale.includes(one)).map(one => one.suite),
        answers,
        failures: broken.map(answer => ({ fault: 'BROKEN-PROMISE', at: answer.suite.folder, file: answer.suite.file, says: lastLine(answer.out) || `${answer.suite.runner} failed and said nothing` })),
    };
};
