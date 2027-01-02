import { readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { bound, pulled } from './galleys';
import { manifest } from '../manifest/manifest';

const words = ['configure', 'inventory', 'catalogue', 'assemble', 'resolve', 'specify', 'test'];

describe('a book that carries its tests', () => {
    const galley = pulled();
    afterAll(() => { galley.remove(); });

    const bind = (said = words): string => {
        try {
            return bound(galley, said);
        } catch (error) {
            const { stdout, stderr } = error as { stdout?: string; stderr?: string };
            return `${stdout ?? ''}\n${stderr ?? ''}`;
        }
    };
    const chapter = join(galley.library, 'paper', '1-the-argument.tsx');
    const tests = join(galley.library, 'paper', '1-the-argument~tests.mjs');
    const settings = join(galley.binding, '.pubconfig');
    const promise = (path: string): string => `const answer = await fetch(new URL('${path}', process.env.BINDING_ADDRESS));
const words = await answer.text();
const kept = answer.ok && words.includes('What was found, written as the persona writes');
console.log(kept ? 'PASS the evidence is served' : 'MISS the evidence is served');
console.log(kept ? '1 of 1 promises kept' : '0 of 1 promises kept');
process.exitCode = kept ? 0 : 1;
`;

    it('is tested against the library as it stands, and not again until it changes', () => {
        const text = readFileSync(chapter, 'utf8');
        const named = text.replace('import { Bold,', 'import { Append, Bold,').replace('        <Catchword />', '        <Append identifier="tests" type=".mjs">![[ tests.mjs ]]</Append>\n        <Catchword />');
        expect(named).not.toBe(text);
        writeFileSync(chapter, named);
        writeFileSync(tests, promise(`/@fs/${galley.library.replaceAll('\\', '/')}/paper/2-the-evidence.tsx`));
        expect(bind()).toMatch(/^test +1 test file run · 0 unchanged · paper: 1 of 1 promises kept/mu);
        expect(bind()).toMatch(/^test +0 test files run · 1 unchanged \(/mu);
    });

    it('is not tested by a bind that is not asked to test, and is named in the record until its tests pass', () => {
        writeFileSync(tests, `${readFileSync(tests, 'utf8')}// changed\n`);
        const plain = bind([]);
        expect(plain).not.toMatch(/^test /mu);
        expect(plain).toMatch(/^not tested: paper · the deployment refuses this site/mu);
        expect(manifest.read(galley.binding).untested).toEqual(['paper']);
        const asked = bind(['tested']);
        expect(asked).toMatch(/^test +1 test file run · 0 unchanged · paper: 1 of 1 promises kept/mu);
        expect(asked).not.toMatch(/^not tested/mu);
        expect(manifest.read(galley.binding).untested).toEqual([]);
    });

    it('runs again only the file of tests that changed or missed a promise, and every file when the book changes', () => {
        const text = readFileSync(chapter, 'utf8');
        const second = tests.replace('~tests', '~second-tests');
        const kept = readFileSync(tests, 'utf8');
        const both = /^test +2 test files run · 0 unchanged/mu;
        const onlyOne = /^test +1 test file run · 1 unchanged/mu;

        writeFileSync(second, promise('nowhere.tsx'));
        writeFileSync(chapter, text.replace('        <Catchword />', '        <Append identifier="second-tests" type=".mjs">![[ second-tests.mjs ]]</Append>\n        <Catchword />'));
        expect(bind()).toMatch(/1-the-argument~second-tests\.mjs\(1,1\): error BROKEN-PROMISE/u);
        expect(manifest.read(galley.binding).untested).toEqual(['paper']);

        writeFileSync(second, kept);
        expect(bind()).toMatch(onlyOne);
        expect(manifest.read(galley.binding).untested).toEqual([]);

        writeFileSync(tests, `${kept}// changed again\n`);
        expect(bind([])).toMatch(/^not tested: paper/mu);
        expect(bind()).toMatch(onlyOne);

        writeFileSync(chapter, readFileSync(chapter, 'utf8').replace('        <Catchword />', '        {/* changed */}\n        <Catchword />'));
        expect(bind()).toMatch(both);

        rmSync(second);
        writeFileSync(chapter, text);
        expect(bind()).toMatch(/^test +1 test file run · 0 unchanged/mu);
    });

    it('refuses the bind when a promise is broken, says everything the tests said, and tests it again until it is kept', () => {
        writeFileSync(tests, promise('nowhere.tsx'));
        for (const output of [bind(), bind()]) {
            expect(output).toMatch(/^test +FAILED/mu);
            expect(output).toMatch(/^MISS the evidence is served/mu);
            expect(output).toMatch(/1-the-argument~tests\.mjs\(1,1\): error BROKEN-PROMISE: paper — 0 of 1 promises kept/u);
            expect(output).toMatch(/the library breaks its promises: 1 file of tests in paper/u);
        }
    });

    it('is refused at the inventory when nothing says what runs its type, and run by what .pubconfig says', () => {
        const other = tests.replace(/\.mjs$/u, '.cjs');
        renameSync(tests, other);
        writeFileSync(other, "console.log('run by what .pubconfig says');\n");
        writeFileSync(chapter, readFileSync(chapter, 'utf8').replace('type=".mjs">![[ tests.mjs ]]', 'type=".cjs">![[ tests.cjs ]]'));
        const refused = bind();
        expect(refused).toMatch(/^inventory +FAILED/mu);
        expect(refused).toMatch(/error NO-RUNNER: paper/u);
        writeFileSync(settings, JSON.stringify({ ...JSON.parse(readFileSync(settings, 'utf8')), testing: { runners: { '.cjs': 'node' } } }, null, 2));
        expect(bind()).toMatch(/^test +1 test file run · 0 unchanged · paper: run by what \.pubconfig says/mu);
        writeFileSync(settings, JSON.stringify({ ...JSON.parse(readFileSync(settings, 'utf8')), testing: { runners: { '.cjs': 'no-such-program' } } }, null, 2));
        writeFileSync(other, "console.log('changed');\n");
        expect(bind()).toMatch(/no-such-program could not be started/u);
    });
});
