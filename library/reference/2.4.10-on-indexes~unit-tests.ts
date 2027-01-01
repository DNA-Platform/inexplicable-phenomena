import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { basename, join } from 'node:path';
import { books, chaptersIn, exists, filesBeside, library } from './2.4.10-on-indexes~contents.mjs';
import { readDeclarations } from './2.4.10-on-indexes~declarations.mjs';

const isCode = (file: string): boolean => /~(?:code|theme)\.tsx$/u.test(file);
const classesIn = (chapter: string): string[] => filesBeside(chapter).filter(isCode).flatMap(readDeclarations)
    .filter(({ kind, name }) => kind === 'class' && !name.endsWith('Specification')).map(({ name }) => name.replace(/^\$/u, ''));
const lookup = (...words: string[]): string => spawnSync(process.execPath, [join(library, 'reference', '2.4.10-on-indexes~lookup.mjs'), ...words], { encoding: 'utf8' }).stdout;

for (const book of books())
    describe(`the Table of Contents of ${book.name}`, () => {
        const chapters = chaptersIn(book);

        it('links only to files that exist', () => {
            const files = chapters.flatMap(({ file, resources }) => [file, ...resources.map(resource => resource.file)]);
            assert.deepEqual(files.filter(file => !exists(file)), []);
        });

        it('has every file beside a chapter', () => {
            for (const { file, resources } of chapters) assert.deepEqual(resources.map(resource => resource.file).sort(), filesBeside(file).sort(), basename(file));
        });

        it('has every class that a chapter defines, and no other name', () => {
            for (const { file, names } of chapters) assert.deepEqual(names.map(({ name }) => name).sort(), classesIn(file).sort(), basename(file));
        });

        it('has each name in one chapter', () => {
            const names = chapters.flatMap(({ names }) => names.map(({ name }) => name));
            assert.deepEqual(names.filter((name, at) => names.indexOf(name) !== at), []);
        });
    });

describe('a lookup', () => {
    it('finds the file of a class from its name', () => {
        assert.match(lookup('Index'), /reference\/2\.4\.10-on-indexes~code\.tsx:\d+-\d+\nclass \$Index/u);
    });

    it('finds the same class from its path', () => {
        assert.equal(lookup('On Manuals / On Indexes / Index'), lookup('Index'));
    });

    it('prints the code of a member', () => {
        assert.match(lookup('Index.names'), /get names\(\): \$Content\[\]/u);
    });

    it('finds a file beside a chapter', () => {
        assert.match(lookup('On Indexes / code.tsx'), /reference\/2\.4\.10-on-indexes~code\.tsx\n.*class \$Index extends \$Parenthetical/u);
    });

    it('reports a name that no book has', () => {
        assert.match(lookup('Nowhere'), /nothing in the library is named Nowhere/u);
    });
});
