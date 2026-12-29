import { join } from 'node:path';
import { startVitest } from 'vitest/node';
import type { Diagnostic, Library } from '../inventory/library';

// The book that a test is about, which the test sets in its metadata and vitest returns. The field is
// declared here, where it is read, so that a test that sets it is typechecked and no code parses a message.
declare module 'vitest' {
    interface TaskMeta {
        book?: string;
    }
}

type Result = { name: string; failed: boolean; says: string; at: string | undefined; file: string | undefined };

// The test framework checks a library, and the specification of a writing does not. A writing
// specifies ITSELF with the mechanism of the framework, and each book still runs it. A rule that
// applies ACROSS books is a claim about the output of the compiler, which is the purpose of a test
// framework. vitest is already a dependency of every binding, and it returns each test by name with
// its state, its message and its file, so no code here encodes a failure in a string and parses it
// again. A library adds a rule by adding a test.
const walked = (task: { type: string; name: string; tasks?: unknown[]; result?: { state?: string; errors?: { message?: string }[] }; meta?: { book?: string }; file?: { filepath?: string } }, named: string[] = []): Result[] => {
    if (task.type === 'test')
        return [{
            name: [...named, task.name].join(' › '),
            failed: task.result?.state === 'fail',
            says: task.result?.errors?.[0]?.message ?? 'failed',
            at: task.meta?.book,
            file: task.file?.filepath,
        }];

    return (task.tasks ?? []).flatMap(one => walked(one as never, task.type === 'suite' ? [...named, task.name] : named));
};

// The file to which a failure is assigned: the first file of the book that the test names, which is
// the cover when the book has one, and otherwise the file of the test. A test names its book in its
// metadata, which vitest returns here. The book is never parsed from a message.
const placed = (found: Library, one: Result): Diagnostic => {
    const book = found.books.find(held => held.folder === one.at);
    if (book !== undefined) return { at: one.at as string, file: join(book.path, book.files[0] ?? '.book.tsx'), says: `${one.name} — ${one.says}` };

    return { at: one.at ?? 'the library', file: one.file ?? join(found.root, '.book.tsx'), says: `${one.name} — ${one.says}` };
};

export const running = async (binding: string, found: Library, only: string): Promise<Diagnostic[]> => {
    const vitest = await startVitest('test', [only], { root: binding, watch: false, silent: true, reporters: [{}] });
    try {
        const results = vitest.state.getFiles().flatMap(one => walked(one as never));
        if (results.length === 0) throw new Error(`${only} ran no test — the library is checked by what stands there`);

        return results.filter(one => one.failed).map(one => placed(found, one));
    } finally {
        await vitest.close();
    }
};
