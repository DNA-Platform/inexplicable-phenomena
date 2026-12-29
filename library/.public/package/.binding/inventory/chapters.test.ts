import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { accountOfFiles } from './chapters';
import { accompanying, isChapter } from './filenames';

// The files that accompany a chapter. Sprint 89, Doug, 2026-09-28: "Any file that has the extension-free name of
// the chapter as its prefix. The rest of the name is its filename, skipping one character as a separator,
// so it might be .ts or version1.tsx… It is empty, identify it by its extension"; "just skip a character,
// let them use what they want, and we make the dot a convention and recommendation." `accountOfFiles` reads a
// folder once and classifies every file. These promises give it a folder and check the result.
describe('the account of a book\'s files', () => {
    let folder: string;
    const files = [
        '.book.tsx', '.cover.tsx', '.synopsis.tsx', '.table.tsx',
        '5-the-plate.tsx', '5-the-plate.ts', '5-the-plate.version1.tsx', '5-the-plate-figures.tsx', '5-the-plate.png',
        '6-the-ledger.tsx', '6-the-ledger.tsx.tsx',
        '7-the-domain.tsx', '7-the-domain.id.tsx', '7-the-domain-id.tsx',
        'plate.tsx', '5-the-plate.bak', '5-the-plate.d.ts',
        'oo1-the-notes.tsx', 'o2-the-camera.tsx', 'o1-the-sheet.tsx', 'o1-the-sheet~code.tsx', '10-the-last.tsx',
    ];

    beforeAll(() => {
        folder = mkdtempSync(join(tmpdir(), 'account-'));
        for (const file of files) writeFileSync(join(folder, file), '');
    });
    afterAll(() => { rmSync(folder, { recursive: true, force: true }); });

    it('tells a chapter from a numbered file that accompanies one, whatever character separates them', () => {
        const { chapters } = accountOfFiles(folder);
        expect(chapters).toEqual(['.cover.tsx', '.synopsis.tsx', '.table.tsx', '5-the-plate.tsx', '6-the-ledger.tsx', '7-the-domain.tsx', '10-the-last.tsx', 'o1-the-sheet.tsx', 'o2-the-camera.tsx', 'oo1-the-notes.tsx']);
        expect(isChapter('5-the-plate-figures.tsx')).toBe(true);
    });

    // A chapter with the `o` prefix is bound at the end. Doug, 2026-10-06: "We are going to prefix with o,
    // like a big dot… o1, o2, o3... and even oo1 oo2 oo3... if needed." It is bound after every numbered
    // chapter, and each `oo` chapter after every `o` chapter. A file beside it accompanies it, as with any chapter.
    it('binds an o-numbered chapter after every numbered one, oo after o, and reads the file beside it', () => {
        const { chapters, resources } = accountOfFiles(folder);
        expect(chapters.indexOf('o1-the-sheet.tsx')).toBeGreaterThan(chapters.indexOf('10-the-last.tsx'));
        expect(chapters.indexOf('oo1-the-notes.tsx')).toBeGreaterThan(chapters.indexOf('o2-the-camera.tsx'));
        expect(resources.get('o1-the-sheet.tsx')?.map(one => one.identifier)).toEqual(['code']);
    });

    it('gives each accompanying file its identifier and its type: empty for the name alone, the rest after one character otherwise', () => {
        const { resources } = accountOfFiles(folder);
        expect(resources.get('5-the-plate.tsx')).toEqual([
            { file: '5-the-plate-figures.tsx', identifier: 'figures', type: '.tsx' },
            { file: '5-the-plate.bak', identifier: '', type: '.bak' },
            { file: '5-the-plate.png', identifier: '', type: '.png' },
            { file: '5-the-plate.ts', identifier: '', type: '.ts' },
            { file: '5-the-plate.version1.tsx', identifier: 'version1', type: '.tsx' },
        ]);
        expect(resources.get('6-the-ledger.tsx')).toEqual([{ file: '6-the-ledger.tsx.tsx', identifier: 'tsx', type: '.tsx' }]);
        expect(accompanying('.cover.masthead.tsx', '.cover.tsx')).toEqual({ file: '.cover.masthead.tsx', identifier: 'masthead', type: '.tsx' });
    });

    // Doug, 2026-10-15: "We absolutely need to support tsx as a resource type, and any other extension
    // too." A file named after a writing is its resource, whatever its extension. A stray file is refused
    // later, because no literal in the chapter inserts it.
    it('refuses what accompanies nothing, takes any extension beside a writing, and excuses a declaration', () => {
        const { unaccounted } = accountOfFiles(folder);
        expect(unaccounted).toEqual(['plate.tsx']);
    });

    // Doug, 2026-09-28: "the compiler would error on chapter-name.id.tsx, chapter-name-id.tsx, because ids must be
    // unique per type."
    it('names two files that accompany one writing under one identifier and type, whatever separates them', () => {
        const { clashing } = accountOfFiles(folder);
        expect(clashing).toEqual([
            { file: '7-the-domain-id.tsx', identifier: 'id', type: '.tsx', writing: '7-the-domain.tsx' },
            { file: '7-the-domain.id.tsx', identifier: 'id', type: '.tsx', writing: '7-the-domain.tsx' },
        ]);
    });
});
