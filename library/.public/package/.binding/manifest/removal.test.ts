import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { manifest } from './manifest';
import { departed, removal } from './removal';

// A bind removes the files that it no longer writes from the folder to which it wrote them: its own modules
// from the host, and the pages and assets for a reader from the face. The host and the face were one folder
// until 2026-12-14, when a compilation folder allowed the face to be another folder, so one root had been
// used for both.

const made: string[] = [];
afterAll(() => { for (const one of made) rmSync(one, { recursive: true, force: true }); });

describe('removal', () => {
    it('removes the binder\'s own records from the host and a reader\'s from the face, and the folders they leave empty', () => {
        const host = mkdtempSync(join(tmpdir(), 'binder-removal-'));
        made.push(host);
        const face = join(host, '.public');
        const own = ['.binding/application/books/gone.tsx', '.binding/application/books/kept.tsx'];
        const read = ['gone/index.html', 'kept/index.html'];
        for (const [root, files] of [[host, own], [face, read]] as const)
            for (const file of files) {
                mkdirSync(join(root, file, '..'), { recursive: true });
                writeFileSync(join(root, file), '');
            }

        const previous = { ...manifest.empty(), assembled: own, rendered: read };
        const current = { ...manifest.empty(), assembled: [own[1]], rendered: [read[1]] };

        expect(removal(host, face, previous, current)).toEqual([own[0], read[0]]);
        expect(existsSync(join(host, own[0]))).toBe(false);
        expect(existsSync(join(host, own[1]))).toBe(true);
        expect(existsSync(join(face, 'gone'))).toBe(false);
        expect(existsSync(join(face, read[1]))).toBe(true);
    });

    it('removes a sheet and a placed file the source no longer gives, which it once never recorded', () => {
        const face = mkdtempSync(join(tmpdir(), 'binder-removal-'));
        made.push(face);
        const files = ['sheets/old.css', 'sheets/kept.css', 'book/old.png', 'book/kept.png'];
        for (const file of files) {
            mkdirSync(join(face, file, '..'), { recursive: true });
            writeFileSync(join(face, file), '');
        }
        const page = (sheet: string) => ({ folder: 'book', digest: '', references: '', binder: '', sheet, markup: '.pages/book.html' });
        const previous = { ...manifest.empty(), placed: ['book/old.png', 'book/kept.png'], pages: { '/book': page('sheets/old.css') } };
        const current = { ...manifest.empty(), placed: ['sheets/kept.css', 'book/kept.png'], pages: { '/book': page('sheets/kept.css') } };

        removal(face, face, previous, current);
        expect(files.map(file => existsSync(join(face, file)))).toEqual([false, true, false, true]);
    });

    it('takes the whole last site out of the face it was written to once the face has moved, and nothing beside it', () => {
        const host = mkdtempSync(join(tmpdir(), 'binder-removal-'));
        made.push(host);
        const site = ['index.html', 'book/index.html', 'assets/app.js', 'sheets/a.css', 'book/picture.png'];
        const theirs = ['.book.tsx', '1-a-chapter.tsx', '.lib/notes.md'];
        for (const file of [...site, ...theirs]) {
            mkdirSync(join(host, file, '..'), { recursive: true });
            writeFileSync(join(host, file), '');
        }
        const previous = {
            ...manifest.empty(),
            rendered: ['book/index.html', 'index.html'],
            bundled: ['assets/app.js'],
            placed: ['book/picture.png'],
            pages: { '/book': { folder: 'book', digest: '', references: '', binder: '', sheet: 'sheets/a.css', markup: '.pages/book.html' } },
        };

        expect(departed(host, previous, () => false).sort()).toEqual([...site].sort());
        expect(site.map(file => existsSync(join(host, file)))).toEqual(site.map(() => false));
        expect(['book', 'assets', 'sheets'].map(folder => existsSync(join(host, folder)))).toEqual([false, false, false]);
        expect(theirs.map(file => existsSync(join(host, file)))).toEqual(theirs.map(() => true));
    });

    it('spares a file a book now holds, though the record names it, so a book moved into the face it left keeps its pictures', () => {
        const host = mkdtempSync(join(tmpdir(), 'binder-removal-'));
        made.push(host);
        for (const file of ['manual/index.html', 'manual/6-the-mark~photograph.png']) {
            mkdirSync(join(host, file, '..'), { recursive: true });
            writeFileSync(join(host, file), '');
        }
        const previous = { ...manifest.empty(), rendered: ['manual/index.html'], placed: ['manual/6-the-mark~photograph.png'] };

        expect(departed(host, previous, path => path === 'manual/6-the-mark~photograph.png')).toEqual(['manual/index.html']);
        expect(existsSync(join(host, 'manual/6-the-mark~photograph.png'))).toBe(true);
    });

    it('takes the app\'s own page with the site, which a library with no root keeps as its landing page', () => {
        const host = mkdtempSync(join(tmpdir(), 'binder-removal-'));
        made.push(host);
        writeFileSync(join(host, 'index.html'), '');
        const previous = { ...manifest.empty(), app: { digest: '', files: [], bindings: {}, shell: '' } };

        expect(departed(host, previous, () => false)).toEqual(['index.html']);
    });

    it.runIf(process.platform === 'win32' || process.platform === 'darwin')('compares as the disk does, so a book renamed only in case keeps the copy the bind just placed', () => {
        const face = mkdtempSync(join(tmpdir(), 'binder-removal-'));
        made.push(face);
        mkdirSync(join(face, 'Manual'), { recursive: true });
        writeFileSync(join(face, 'Manual', 'x.png'), '');
        const previous = { ...manifest.empty(), placed: ['manual/x.png'] };
        const current = { ...manifest.empty(), placed: ['Manual/x.png'] };

        expect(removal(face, face, previous, current)).toEqual([]);
        expect(existsSync(join(face, 'Manual', 'x.png'))).toBe(true);
    });
});
