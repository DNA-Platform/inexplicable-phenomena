import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { $Append, $Chapter } from '@dna-platform/public';
import { appendixFile, fileName } from './2.4.1-on-appendices~code.tsx';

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

const books = chapter('Books', ['regions', '.json']);
const designs = chapter('Designs');
const files = chapter('Files', ['design', '.ts'], ['model', '.json']);
book([books, designs], [files]);

describe('the name of a file in a place', () => {
    it('is the identifier of the file and its type, with nothing between them [see: fileName]', () => {
        assert.equal(fileName(file('regions', '.json')), 'regions.json');
    });

    it('is the identifier alone for a file with no type [see: fileName]', () => {
        assert.equal(fileName(file('regions', '')), 'regions');
    });

    it('is different for two files of one identifier [see: fileName]', () => {
        assert.notEqual(fileName(file('code', '.tsx')), fileName(file('code', '.ts')));
    });
});

describe('a file of the Appendix', () => {
    it('is found by every chapter of the book [see: appendixFile, appendixOf]', () => {
        assert.equal(appendixFile(books, 'model'), appendixFile(designs, 'model'));
        assert.equal(appendixFile(designs, 'model')?.$type, '.json');
    });

    it('is found by its name alone [see: appendixFile:file.$identifier]', () => {
        assert.equal(appendixFile(books, 'design')?.$type, '.ts');
    });

    it('is not a file that is beside another chapter [see: appendixOf]', () => {
        assert.equal(appendixFile(designs, 'regions'), undefined);
    });

    it('is not found with another type [see: appendixFile:file.$type]', () => {
        assert.equal(appendixFile(designs, 'model', '.txt'), undefined);
    });

    it('is not found by the chapter that it is beside, which has it already [see: appendixFile:other !== chapter]', () => {
        assert.equal(appendixFile(files, 'model'), undefined);
    });

    it('is not found in a book with no Appendix, or for a chapter that is in no book [see: appendixFile:chapter?.book, appendixOf]', () => {
        const alone = chapter('Alone');
        assert.equal(appendixFile(alone, 'model'), undefined);
        book([alone], []);
        assert.equal(appendixFile(alone, 'model'), undefined);
    });
});
