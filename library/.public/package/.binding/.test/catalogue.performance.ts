import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { configure } from '../configuration/configuration';
import { walk } from '../inventory/walk';
import { byAddress } from '../inventory/filenames';
import { notation } from '../catalogue/language';
import { source } from '../catalogue/source';
import { structure } from '../catalogue/structure';
import { wellformed } from '../catalogue/wellformed';
import { catalogue } from '../catalogue/catalogue';
import { holds } from '../catalogue/holds';
import { duplicated, pulled } from './galleys';

// The scaling of the catalogue, measured with real books and reported as numbers.
//
// Doug, 2026-09-19: "If it is a performance test, that is different and good, but don't confuse
// unit / regression / performance." This test therefore asserts only what must be TRUE: a library of
// N copies is still well-formed, and every reference in it still resolves. It PRINTS the cost, cold
// and then warm, because a threshold written into a test is a number that a person chose once on one
// machine. The numbers are the result, and a person compares them with the previous run.
//
// The test is at the level of the catalogue. The catalogue reads files and builds the structure and
// never renders a page, so a thousand books take seconds here, and the cost of the render has its own
// test.
const scale = Number(process.env.SCALE ?? 200);
const galley = pulled();
afterAll(() => { galley.remove(); });

// The parser is counted and timed. Sprint 90: a file is parsed once for each version of it, which is
// every file for a cold structure and no file for a warm one. The count is taken at the export of
// the module, with a mock, and not from a counter inside the module.
vi.mock('../catalogue/source', async importOriginal => {
    const actual = await importOriginal<typeof import('../catalogue/source')>();

    return { ...actual, source: vi.fn(actual.source) };
});
const parses = (): number => vi.mocked(source).mock.calls.length;

const timed = <T,>(said: string, run: () => T): T => {
    const at = performance.now();
    const made = run();
    console.log(`   ${said.padEnd(48)} ${(performance.now() - at).toFixed(0).padStart(6)}ms`);

    return made;
};

describe(`the catalogue over ${6 + scale} real books`, () => {
    it('is still a library, and every reference in it still resolves', () => {
        duplicated(galley, { of: 'paper', name: 'A Paper', subject: 'library' }, scale);
        const chosen = configure(galley.binding);

        for (const pass of ['cold', 'warm']) {
            console.log(`\n${pass}`);
            const found = timed('walk', () => walk(galley.library, chosen));
            // The parser compared with the regex that it replaced, on the same files in the same run. Doug,
            // 2026-09-28: "We'll need to performance test the typescript parser." The numbers are the
            // result, and Reading TSX with the Compiler API has the first of them.
            // The files are every file that the structure reads: the chapters, and the text files beside them.
            const files = found.books.flatMap(book => [
                ...book.files,
                ...[...book.resources.values()].flat().filter(one => !byAddress(one.type)).map(one => one.file),
            ].map(file => join(book.path, file)));
            const codes = files.map(path => readFileSync(path, 'utf8'));
            timed(`parse (${files.length} files)`, () => codes.forEach((code, i) => source(files[i], code)));
            timed('regex over raw source', () => codes.forEach(code => { const re = new RegExp(notation.source, 'gu'); while (re.exec(code) !== null) { /* found */ } }));
            vi.mocked(source).mockClear();
            const made = timed(`structure (${found.books.length} books)`, () => structure(found));
            console.log(`   ${'parses in the structure'.padEnd(48)} ${String(parses()).padStart(6)}`);
            expect(parses()).toBe(pass === 'cold' ? files.length : 0);
            const wrong = timed(`wellformed (${made.spots.size} spots, ${made.mentions.length} mentions)`, () => wellformed(made));
            const card = timed('catalogue (structure + addresses)', () => catalogue(found, chosen));
            const unresolved = timed(`holds (${card.keys().length} keys)`, () => holds(found, card));

            expect(wrong).toEqual([]);
            expect(unresolved).toEqual([]);
            expect(found.books).toHaveLength(6 + scale);
        }
    });
});
