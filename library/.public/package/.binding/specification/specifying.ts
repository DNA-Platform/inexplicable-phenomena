import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import type { Configuration } from '../configuration/configuration';
import type { Book, Diagnostic, Library } from '../inventory/library';
import { graph, type Entry, type Graph } from '../manifest/graph';
import type { Answer } from './specify';
import { atOnce, lastLine, opened } from '../children';

export type Verdict = { held: Graph; loaded: string[]; unchanged: string[]; failures: Diagnostic[]; walked: number; children: number; atOnce: number; peak: number };

// The result of one child: an answer for each book of its batch, and its peak resident set in megabytes.
type Heard = { answers: Answer[]; peak: number };

// Reads a batch in a child. A child that found failures exits with a failure status and still prints
// its result. A child that exited before it printed a result is the fault that this function reports.
const read = async (binding: string, entry: string, batch: Book[]): Promise<Heard> => {
    const { status, out } = await opened(binding, [entry, ...batch.map(book => book.folder)], { NODE_ENV: 'development' });
    const said = lastLine(out);
    if (status !== 0 && said === '')
        throw new Error(`reading ${batch.map(book => book.folder).join(', ')} failed before it could answer (exit ${status ?? 'signal'})`);

    return JSON.parse(said) as Heard;
};

// The fixed inputs of the binding as bytes: the two packages that every book depends on, read from the
// paths to which this binding resolves them. A published version bump, or an edit in a checkout to
// which a binding is linked, changes them, and every book is then read again.
export const fixed = (binding: string): string[] => {
    const asked = createRequire(join(binding, 'package.json'));

    return ['@dna-platform/public', '@dna-platform/chemistry'].map(name => {
        try {
            return createHash('sha256').update(readFileSync(asked.resolve(name))).digest('hex').slice(0, 16);
        } catch {
            return name;
        }
    });
};

const batched = (books: Book[], size: number): Book[][] => {
    const answer: Book[][] = [];
    for (let at = 0; at < books.length; at += size) answer.push(books.slice(at, at + size));

    return answer;
};

// A stale book is read, and the record of an unchanged book is reused. The decision is made here,
// before any process starts, so the cost of a build depends only on the changes, whatever the size
// of the library.
export const specifying = async (binding: string, found: Library, folders: string[], previous: Graph, chosen: Configuration): Promise<Verdict> => {
    // Every lookup uses a map or a set. With a thousand books, a list searched inside a loop is a million
    // comparisons, and a base read inside a loop is a million file reads.
    const entry = join(binding, 'specification', 'specify.mjs');
    const known = new Map(previous.books.map(one => [one.folder, one]));
    // Since Sprint 117 the digest of a book includes its own imports, so no code of the library is a fixed input.
    const inputs = fixed(binding);
    const asked = new Set(folders);
    const wanted = found.books.filter(book => asked.has(book.folder));
    const digests = new Map(wanted.map(book => [book.folder, graph.digest(book, inputs)]));
    const unchanged = wanted.filter(book => known.get(book.folder)?.digest === digests.get(book.folder));
    const kept = new Set(unchanged.map(book => book.folder));
    const stale = wanted.filter(book => !kept.has(book.folder));

    const batches = batched(stale, chosen.specification.batch);
    const heard = await atOnce(batches, chosen.specification.parallel, batch => read(binding, entry, batch));
    const answers = heard.flatMap(one => one.answers);

    // A book out of scope keeps its previous record, and a book that failed keeps no record, so that the
    // next build reads it again and does not resolve against a record that was never valid.
    const asking = new Set(wanted.map(book => book.folder));
    const standing = new Set(found.books.map(book => book.folder));
    const books: Entry[] = previous.books.filter(one => !asking.has(one.folder) && standing.has(one.folder));
    for (const one of unchanged) books.push(known.get(one.folder) as Entry);

    const at = new Map(found.books.map(book => [book.folder, book]));
    const failures: Diagnostic[] = [];
    for (const answer of answers) {
        const book = at.get(answer.folder);
        for (const said of answer.failures) {
            const [file, ...rest] = said.split(' › ');
            failures.push({ at: answer.folder, file: join(book?.path ?? found.root, file), says: rest.join(' › ') });
        }
        if (answer.failures.length === 0)
            books.push({ folder: answer.folder, digest: digests.get(answer.folder) ?? '', walked: answer.walked, passed: known.get(answer.folder)?.passed });
    }

    return {
        held: { books },
        loaded: stale.map(book => book.folder),
        unchanged: unchanged.map(book => book.folder),
        failures,
        walked: answers.reduce((total, one) => total + one.walked, 0),
        children: batches.length,
        atOnce: Math.min(chosen.specification.parallel, batches.length),
        peak: Math.max(0, ...heard.map(one => one.peak)),
    };
};
