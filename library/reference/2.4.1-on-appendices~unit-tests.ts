import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { $Append, $Chapter } from '@dna-platform/public';
import { appendixFile, appendixFiles, fileName } from './2.4.1-on-appendices~code.tsx';

const file = ($identifier: string, $type: string, chapter?: $Chapter): $Append =>
    ({ $identifier, $type, chapter }) as unknown as $Append;

const chapter = (name: string, ...files: [string, string][]): $Chapter => {
    const made = { title: { name }, annotations: { find: () => [...appends].reverse() } } as unknown as $Chapter;
    const appends = files.map(([identifier, type]) => file(identifier, type, made));
    return made;
};

const book = (chapters: $Chapter[], appendix: $Chapter[]): void => {
    const part = { annotations: { expressed: () => ({ chapters: appendix }) } };
    const made = { text: { find: () => [...chapters, ...appendix] }, table: { text: { find: () => [part] } } };
    for (const one of [...chapters, ...appendix]) Object.assign(one, { book: made });
};

const names = (files: $Append[]): string[] => files.map(one => `${one.$identifier}${one.$type}`);

const books = chapter('Books', ['regions', '.json']);
const designs = chapter('Designs');
const files = chapter('Files', ['books-design', '.html'], ['books-regions', '.json'], ['designs-regions', '.json'], ['design', '.ts'], ['model', '.json']);
book([books, designs], [files]);

describe('the name of a file in a place', () => {
    it('is the identifier of the file and its type, with nothing between them', () => {
        assert.equal(fileName(file('regions', '.json')), 'regions.json');
    });

    it('is the identifier alone for a file with no type', () => {
        assert.equal(fileName(file('regions', '')), 'regions');
    });

    it('is different for two files of one identifier', () => {
        assert.notEqual(fileName(file('code', '.tsx')), fileName(file('code', '.ts')));
    });

    it('leaves out the name of the chapter that uses the file, for a file in the Appendix', () => {
        assert.equal(fileName(file('books-design', '.html', files)), 'design.html');
    });

    it('is whole for a file in the Appendix that the book shares', () => {
        assert.equal(fileName(file('model', '.json', files)), 'model.json');
    });

    it('is whole for a file beside a chapter that is not in the Appendix', () => {
        assert.equal(fileName(file('books-design', '.html', designs)), 'books-design.html');
    });
});

describe('a file of the Appendix', () => {
    it('is found by the name that its chapter uses', () => {
        assert.equal(appendixFile(books, 'design', '.html')?.$identifier, 'books-design');
    });

    it('is the file of the chapter that asks, where two chapters have a file of one name', () => {
        assert.equal(appendixFile(books, 'regions')?.$identifier, 'books-regions');
        assert.equal(appendixFile(designs, 'regions')?.$identifier, 'designs-regions');
    });

    it('is found by every chapter where the book shares it', () => {
        assert.equal(appendixFile(books, 'model'), appendixFile(designs, 'model'));
        assert.equal(appendixFile(designs, 'model')?.$type, '.json');
    });

    it('is not found with another type', () => {
        assert.equal(appendixFile(designs, 'model', '.txt'), undefined);
    });

    it('is not found by the chapter that it is beside, which has it already', () => {
        assert.equal(appendixFile(files, 'model'), undefined);
    });

    it('is not found in a book with no Appendix, or for a chapter that is in no book', () => {
        const alone = chapter('Alone');
        assert.equal(appendixFile(alone, 'model'), undefined);
        book([alone], []);
        assert.equal(appendixFile(alone, 'model'), undefined);
    });
});

describe('the files that the Appendix holds for one chapter', () => {
    it('are those that begin with the name of the chapter, in their order', () => {
        assert.deepEqual(names(appendixFiles(books)), ['books-design.html', 'books-regions.json']);
    });

    it('are none for a chapter with no file there', () => {
        assert.deepEqual(names(appendixFiles(chapter('Manuals'))), []);
    });
});
