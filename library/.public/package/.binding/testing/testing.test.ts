import { describe, expect, it } from 'vitest';
import { read } from '../.test/galleys';
import { misaccounted } from '../inventory/accounting';
import { accompanying, isTests, isUnitTests } from '../inventory/filenames';
import type { Book } from '../inventory/library';
import { testing } from './configuration';
import { suitesOf } from './testing';

const chapter = '1-the-argument.tsx';
const isRun = (file: string): boolean => isTests(accompanying(file, chapter));

describe('a file of tests', () => {
    it('is a resource whose name ends in tests, whatever separates it and whatever its type', () => {
        for (const file of ['1-the-argument~tests.mjs', '1-the-argument.tests.ts', '1-the-argument~navigator-tests.mjs', '1-the-argument~the navigator tests.py'])
            expect(isRun(file), file).toBe(true);
    });

    it('is not one whose name only holds the word, or a word that ends in it', () => {
        for (const file of ['1-the-argument~tests-reader.mjs', '1-the-argument~contests.mjs', '1-the-argument~test.mjs', '1-the-argument.mjs'])
            expect(isRun(file), file).toBe(false);
        expect(isTests(accompanying('2-on-tests.mjs', '2-on-tests.tsx'))).toBe(false);
    });

    it('is one of unit tests when its name ends in unit tests, and needs no site', () => {
        const { chosen, found } = read();
        const paper = found.books.find(book => book.folder === 'paper') as Book;
        const files = ['1-the-argument~unit-tests.ts', '1-the-argument~browser-tests.mjs', '1-the-argument~community-tests.mjs'];
        expect(files.map(file => isUnitTests(accompanying(file, chapter)))).toEqual([true, false, false]);
        const holding: Book = { ...paper, resources: new Map([[chapter, files.map(file => accompanying(file, chapter))]]) };
        expect(suitesOf(holding, chosen).map(suite => suite.isUnit)).toEqual([true, false, false]);
    });

    it('is run by what .pubconfig says runs its type, and refused when nothing does', () => {
        const { chosen, found } = read();
        const paper = found.books.find(book => book.folder === 'paper') as Book;
        const holding = (file: string): Book => ({ ...paper, resources: new Map([[chapter, [accompanying(file, chapter)]]]) });
        expect(suitesOf(holding('1-the-argument~tests.mjs'), chosen).map(suite => suite.runner)).toEqual(['node']);
        expect(misaccounted({ ...found, books: [holding('1-the-argument~tests.mjs')] }, chosen)).toEqual([]);
        expect(misaccounted({ ...found, books: [holding('1-the-argument~tests.py')] }, chosen).map(one => [one.fault, one.file])).toEqual([['NO-RUNNER', 'paper/1-the-argument~tests.py']]);
        const said = { ...chosen, testing: { runners: { '.py': 'python' } } };
        expect(misaccounted({ ...found, books: [holding('1-the-argument~tests.py')] }, said)).toEqual([]);
        expect(suitesOf(holding('1-the-argument~tests.py'), said).map(suite => suite.runner)).toEqual(['python']);
    });
});

describe('what runs the tests', () => {
    it('is a command for each type of file', () => {
        expect(testing.check(testing.defaults)).toBeUndefined();
        expect(testing.check({ runners: { '.py': 'python -I' } })).toBeUndefined();
        expect(testing.check({ runners: {} })).toBeUndefined();
    });

    it('is refused when it names no type or no command', () => {
        for (const runners of [{ mjs: 'node' }, { '.test.mjs': 'node' }, { '.mjs': '' }, { '.mjs': 1 }, ['node'], 'node', null])
            expect(testing.check({ runners: runners as never }), JSON.stringify(runners)).toBeDefined();
    });
});
