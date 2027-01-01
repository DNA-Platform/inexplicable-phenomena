import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { configure } from '../configuration/configuration';
import { walk } from '../inventory/walk';
import { catalogue } from '../catalogue/catalogue';
import { placeOf } from '../rendering/place';
import { manifest } from '../manifest/manifest';
import { bound, pulled } from './galleys';

// A bind reuses what did not change. Sprint 109, D11, on Doug's "If the binder doesn't work on ones most
// recently changed, how will it ever possibly work?": one galley is bound four times (from an empty state, with
// no change, with one chapter edited, and with `fresh`), and the test reads the line that the render prints each
// time. A reused page is written again onto the new shell from the markup that the previous bind stored, so with
// no change every page is the same byte for byte. An edited chapter changes the digest of its book, so only the
// page of that book is rendered.
describe('a bind of the test library that keeps its pages', () => {
    const galley = pulled();
    afterAll(() => { galley.remove(); });
    const chosen = configure(galley.binding);
    const table = catalogue(walk(galley.library, chosen), chosen).table;
    const pageOf = (name: string): string => readFileSync(placeOf(galley.face, table.routes.find(route => route.name === name)!), 'utf8');

    it('draws every page the first time, in children, and none the second, keeping every page byte for byte', () => {
        const first = bound(galley);
        expect(first).toMatch(/^render +\d+ pages drawn in \d+ child(ren)? · 0 kept/mu);
        const pages = table.routes.map(route => [route.name, pageOf(route.name)] as const);
        const second = bound(galley);
        expect(second).toMatch(/^render +0 pages drawn in 0 children · \d+ kept/mu);
        for (const [name, page] of pages) expect(pageOf(name), name).toBe(page);
    });

    it('reads one book and draws one page when one chapter changed, and keeps the rest', () => {
        const chapter = join(galley.library, 'paper', '1-the-argument.tsx');
        const sentence = '<Paragraph>One more sentence, said after the first bind.</Paragraph>';
        writeFileSync(chapter, readFileSync(chapter, 'utf8').replace('    </Chapter>', `        ${sentence}\n    </Chapter>`));
        const third = bound(galley);
        expect(third).toMatch(/^specify +1 book read/mu);
        expect(third).toMatch(/^render +1 page drawn in 1 child · \d+ kept/mu);
        expect(pageOf('A Paper')).toContain('One more sentence, said after the first bind.');
    });

    // With `fresh`, the bind reuses nothing: every book is read and every page is rendered, and the edited sentence
    // is still on its page. The pages are not compared byte for byte here, because a page rendered in a child with
    // other books has the class names that styled-components numbers in each process (B42). children.regression.ts
    // has that promise.
    it('reads every book and draws every page again when told fresh', () => {
        const fourth = bound(galley, ['fresh']);
        expect(fourth).toMatch(/^specify +\d+ books read in \d+ child(ren)? · 0 unchanged/mu);
        expect(fourth).toMatch(/^render +\d+ pages drawn in \d+ child(ren)? · 0 kept/mu);
        expect(pageOf('A Paper')).toContain('One more sentence, said after the first bind.');
    });

    // A full rebuild starts from no record, so until 2027-01-02 it left every file of the bind before in the face.
    it('removes the files of the bind before when told fresh', () => {
        const before = manifest.read(galley.binding).bundled;
        const chapter = join(galley.library, 'paper', '1-the-argument.tsx');
        writeFileSync(chapter, readFileSync(chapter, 'utf8').replace('said after the first bind', 'said before the last bind'));
        bound(galley, ['fresh']);
        const after = new Set(manifest.read(galley.binding).bundled);
        const left = before.filter(file => !after.has(file));
        expect(left.length).toBeGreaterThan(0);
        expect(left.filter(file => existsSync(join(galley.face, file)))).toEqual([]);
    });
});
