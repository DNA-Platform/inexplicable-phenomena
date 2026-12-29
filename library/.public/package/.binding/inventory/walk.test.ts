import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { configure } from '../configuration/configuration';
import { around } from './library';
import { reads, walk } from './walk';

// A library that compiles to another folder can have a book in the folder of its binder. Doug, 2026-12-14: "could
// .public be configured to serve from library/.public/.public as part of the config (choose compilation
// folder) so that .public can also be a book?" These promises state that the host is walked as a book when a
// compilation folder is named, that the compilation folder is never walked, and that a library that names no
// compilation folder is unchanged.

const made: string[] = [];
afterAll(() => { for (const one of made) rmSync(one, { recursive: true, force: true }); });

const library = (folder?: string): string => {
    const root = mkdtempSync(join(tmpdir(), 'binder-walk-'));
    made.push(root);
    const files = [
        '.public/.book.tsx',
        '.public/.binding/.keep',
        '.public/.public/stray/.book.tsx',
        '.public/package/.binding/.keep',
        '.public/package/inner/.book.tsx',
        'shelf/.book.tsx',
        'shelf/.public/.book.tsx',
    ];
    for (const file of files) {
        mkdirSync(join(root, file, '..'), { recursive: true });
        writeFileSync(join(root, file), '');
    }
    if (folder !== undefined) writeFileSync(join(root, '.public', '.binding', '.pubconfig'), JSON.stringify({ compilation: { folder } }));
    return root;
};

const books = (root: string): string[] => walk(root, configure(join(root, '.public', '.binding'))).books.map(book => book.folder);

describe('the geometry', () => {
    it('puts the face where the binding stands until a compilation folder is named', () => {
        const root = library();
        const where = around(join(root, '.public', '.binding'));
        expect(where.face).toBe(join(root, '.public'));
        expect(where.host).toBe(join(root, '.public'));
        expect(where.library).toBe(root);
    });

    it('puts the face where the compilation folder says, and leaves the host and the library where they stand', () => {
        const root = library('.public/.public');
        const where = around(join(root, '.public', '.binding'));
        expect(where.face).toBe(join(root, '.public', '.public'));
        expect(where.host).toBe(join(root, '.public'));
        expect(where.library).toBe(root);
    });
});

describe('the walk', () => {
    it('never walks the host while the library compiles into it, nor a folder carrying its name', () => {
        expect(books(library())).toEqual(['shelf']);
    });

    it('walks the host as a book once the library compiles elsewhere, and never the folder it compiles to nor another binder', () => {
        expect(books(library('.public/.public'))).toEqual(['.public', 'shelf']);
    });

    it.runIf(process.platform === 'win32' || process.platform === 'darwin')('takes a compilation folder spelled in another case for the folder it is', () => {
        expect(books(library('.public/.PUBLIC'))).toEqual(['.public', 'shelf']);
    });
});

describe('what a watcher answers for', () => {
    it('is what the walk reads once the host is a book: its chapters and notes, and never the face, the binding or another binder', () => {
        const root = library('.public/.public');
        const read = reads(root, configure(join(root, '.public', '.binding')));
        expect(read(join(root, 'shelf', '1-chapter.tsx'))).toBe(true);
        expect(read(join(root, '.public', '1-chapter.tsx'))).toBe(true);
        expect(read(join(root, '.public', '.lib', 'notes.md'))).toBe(true);
        expect(read(join(root, '.public', '.public', 'index.html'))).toBe(false);
        expect(read(join(root, '.public', '.binding', 'application', 'books.ts'))).toBe(false);
        expect(read(join(root, '.public', 'package', 'dist', 'public.js'))).toBe(false);
        expect(read(join(root, 'shelf', '.public', 'index.ts'))).toBe(false);
        expect(read(join(root, '..', 'elsewhere.ts'))).toBe(false);
    });

    it('is a binding arriving in a folder or leaving it, which turns that folder into a host or back, and never what is inside a binding', () => {
        const root = library('.public/.public');
        const read = reads(root, configure(join(root, '.public', '.binding')));
        expect(read(join(root, 'shelf', 'inner', '.binding'))).toBe(true);
        expect(read(join(root, '.public', 'package', '.binding'))).toBe(true);
        expect(read(join(root, 'shelf', 'inner', '.binding', 'binding.ts'))).toBe(false);
        expect(read(join(root, '.public', '.binding', 'application', 'books.ts'))).toBe(false);
    });

    it.runIf(process.platform === 'win32' || process.platform === 'darwin')('is a binding arriving however its name is cased, since the disk folds case', () => {
        const root = library('.public/.public');
        const read = reads(root, configure(join(root, '.public', '.binding')));
        expect(read(join(root, 'shelf', 'inner', '.Binding'))).toBe(true);
        expect(read(join(root, 'shelf', 'inner', '.BINDING', 'binding.ts'))).toBe(false);
    });

    it('is nothing under the host while the library compiles into it', () => {
        const root = library();
        const read = reads(root, configure(join(root, '.public', '.binding')));
        expect(read(join(root, '.public', '1-chapter.tsx'))).toBe(false);
        expect(read(join(root, 'shelf', '1-chapter.tsx'))).toBe(true);
    });
});
