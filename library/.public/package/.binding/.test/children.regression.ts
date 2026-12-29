import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { configure } from '../configuration/configuration';
import { walk } from '../inventory/walk';
import { catalogue } from '../catalogue/catalogue';
import { placeOf } from '../rendering/place';
import { bound, pulled } from './galleys';

// Children that run at the same time render the same pages as children that run one after another. The
// .pubconfig has, for each stage, the number of its children that run at the same time, which is one unless
// the library sets more. 2026-10-16, on a machine with fourteen cores whose bind ran its nine render children
// one after another. One galley is bound twice: first with the defaults, one child after another, and then
// with three children at the same time, with every book read in its own process and every page rendered in
// its own child, after its records are deleted so that every book is read and rendered again. Each stage
// reports the number of children and the number at the same time, each reports the peak memory of a child,
// and every page is the same except for the class names that styled-components numbers in each process.
//
// Those class names depend on the batching. Every styled id on a bound page is an `sc-` id, which
// styled-components hashes from a count of the display name of the component in the process that created it,
// although the styled wrapper of chemistry sets a `chem-` id, hashed from the declarations of a class, to
// prevent exactly this. A book rendered after other books in one child therefore has other class names than
// the same book rendered alone. The sheet that has those names is named by its content, and the rules are the
// same under the other names. Observed 2026-10-16, with no warning at hydration. It is B42 in the condition
// of the binder, a defect of the substrate. The promise masks these names.
const unnumbered = (page: string): string => page.replace(/\bsc-[A-Za-z]+ [A-Za-z]+\b/gu, 'sc-… …').replace(/sheets\/[0-9a-f]{12}\.css/gu, 'sheets/….css');

describe('a bind whose children run at once', () => {
    const galley = pulled();
    afterAll(() => { galley.remove(); });
    const chosen = configure(galley.binding);
    const table = catalogue(walk(galley.library, chosen), chosen).table;
    const pageOf = (name: string): string => readFileSync(placeOf(galley.face, table.routes.find(route => route.name === name)!), 'utf8');

    it('reads and draws in children at once, says so, and the pages are the same as in turn', () => {
        const inTurn = bound(galley);
        expect(inTurn).toMatch(/^specify +\d+ books read in 1 child · 0 unchanged · .* · peak \d+ MB in a child/mu);
        expect(inTurn).toMatch(/^render +\d+ pages drawn in 1 child · 0 kept · \d+ resources? placed · peak \d+ MB in a child/mu);
        const pages = table.routes.map(route => [route.name, pageOf(route.name)] as const);

        const settings = JSON.parse(readFileSync(join(galley.binding, '.pubconfig'), 'utf8')) as Record<string, Record<string, unknown>>;
        const atOnce = { ...settings, specification: { batch: 1, parallel: 3 }, rendering: { ...settings.rendering, budget: 0.0001, parallel: 3 } };
        writeFileSync(join(galley.binding, '.pubconfig'), `${JSON.stringify(atOnce, null, 2)}\n`);
        for (const record of ['.graph.json', '.manifest.json']) rmSync(join(galley.binding, record), { force: true });
        const books = table.routes.length;
        const again = bound(galley);
        expect(again).toMatch(new RegExp(`^specify +${books} books read in ${books} children, 3 at once · 0 unchanged`, 'mu'));
        expect(again).toMatch(new RegExp(`^render +${books} pages drawn in ${books} children, 3 at once · 0 kept`, 'mu'));
        for (const [name, page] of pages) expect(unnumbered(pageOf(name)), name).toBe(unnumbered(page));
    });
});
