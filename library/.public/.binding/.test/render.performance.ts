import { afterAll, describe, expect, it } from 'vitest';
import { bound, duplicated, pulled } from './galleys';

// The cost of a bind, phase by phase, for a library of N real books. The cost of the render matters
// most, because the render is one Node process for each page and was measured at 3.1s for each page,
// in series, before the children ran at the same time.
//
// The numbers are the result. No test here asserts a duration, because a threshold is a number that a
// person chose once on one machine. The test asserts that the bind finishes and reports every phase.
// Run it with SCALE=<n> to set the size. The default is small enough for a quick run.
const scale = Number(process.env.SCALE ?? 20);
// The expected number of books is 6 for the test library plus the copies, and the expected number of pages is one for each book and one for the root.
const books = 6 + scale;
const pages = books + 1;
const galley = pulled();
afterAll(() => { galley.remove(); });

describe(`a bind of ${books} real books`, () => {
    it('finishes, and says what each phase cost', () => {
        duplicated(galley, { of: 'paper', name: 'A Paper', subject: 'library' }, scale);
        const at = performance.now();
        const said = bound(galley);
        const whole = performance.now() - at;

        const phases = [...said.matchAll(/^(\w+)\s+.*\((\d+\.\d)s\)$/gmu)].map(one => ({ phase: one[1], seconds: Number(one[2]) }));
        console.log(`\n${books} books, ${whole > 1000 ? `${(whole / 1000).toFixed(1)}s` : `${whole.toFixed(0)}ms`} in all`);
        for (const one of phases) console.log(`   ${one.phase.padEnd(12)} ${one.seconds.toFixed(1).padStart(6)}s`);
        const render = phases.find(one => one.phase === 'render');
        if (render !== undefined) console.log(`   ${'per page'.padEnd(12)} ${(render.seconds / pages).toFixed(2).padStart(6)}s   (${pages} pages, one server)`);
        expect(said).toMatch(new RegExp(`^resolve .*${books} books|^inventory +${books} books`, 'mu'));

        expect(said).toMatch(/^bound /mu);
        expect(phases.map(one => one.phase)).toContain('render');
    });
});
