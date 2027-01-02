import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { books, chaptersIn, exists, fileAt, filesBeside, library, root, tag } from './2.4.10-on-indexes~contents.mjs';
import { readDeclarations } from './2.4.10-on-indexes~declarations.mjs';
import { readAssurances } from './2.4.11-on-assurances~reading.mjs';

type Named = { name: string; file: string };
type Contents = { file: string; names: Named[]; resources: Named[] };
type Declared = { kind: string; name: string };
type Cataloged = { name: string; folder: string };

const hasHeading = (file: string, heading: string): boolean => {
    const find = (node: { getText: () => string; forEachChild: (visit: (child: never) => boolean | undefined) => boolean | undefined }): boolean | undefined =>
        tag(node) === 'Heading' && node.getText().replace(/<[^>]+>|\[\[\[|\]\]\]/gu, '').trim() === heading ? true : node.forEachChild(find);
    return find(root(file)) === true;
};
const isSpecified = (path = '', folder: string): boolean => {
    const [book, chapter, ...headings] = path.split(' / ');
    const file = chapter === undefined ? undefined : fileAt(`${book} / ${chapter}`, folder);
    return file !== undefined && headings.every(heading => hasHeading(file, heading));
};
const AsyncFunction = (async (): Promise<void> => undefined).constructor as FunctionConstructor;
const isCode = (file: string): boolean => /~(?:code|theme)\.tsx$/u.test(file);
const classesIn = (chapter: string): string[] => filesBeside(chapter).filter(isCode).flatMap((file: string): Declared[] => readDeclarations(file))
    .filter(({ kind, name }: Declared) => kind === 'class' && !name.endsWith('Specification')).map(({ name }: Declared) => name.replace(/^\$/u, ''));

export const checkContents = (address: string): void => {
    const folder = dirname(fileURLToPath(address));
    const book = books().find((found: Cataloged) => found.folder === folder);

    describe(`the Table of Contents of ${book?.name ?? folder}`, () => {
        const chapters: Contents[] = book === undefined ? [] : chaptersIn(book);

        it('has chapters', () => {
            assert.notEqual(chapters.length, 0);
        });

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

        it('has assurances with steps and an expected result, and with a page and code that can be read where there is a check', () => {
            const files = chapters.flatMap(({ resources }) => resources.filter(({ name }) => name === 'assurances.md'));
            for (const { file } of files) for (const { name, steps, expected, pages, check } of readAssurances(file)) {
                assert.ok(steps.length > 0 && expected !== undefined, `${basename(file)}: ${name}`);
                if (check !== undefined) assert.doesNotThrow(() => new AsyncFunction(check), `${basename(file)}: ${name}`);
                if (check !== undefined) assert.ok(pages.length > 0, `${basename(file)}: ${name}`);
            }
        });

        it('has assurances only of what a chapter specifies, each with the chapter and its heading', () => {
            const files = chapters.flatMap(({ resources }) => resources.filter(({ name }) => name === 'assurances.md'));
            const missing = files.flatMap(({ file }) => readAssurances(file).filter(({ specification }) => !isSpecified(specification, folder))
                .map(({ name, specification }) => `${basename(file)}: ${name}: ${specification}`));
            assert.deepEqual(missing, []);
        });

        it('has tests that refer only to code that exists', () => {
            const { stdout } = spawnSync(process.execPath, [join(library, 'reference', '2.4.10-on-indexes~lookup.mjs'), book?.name ?? '', 'tests'], { encoding: 'utf8' });
            assert.match(stdout, /\S/u);
            assert.deepEqual(stdout.split('\n').filter(line => line.includes('nothing in the library is named')), []);
        });
    });
};
