// The runner: every file of tests in the library, each run in a process of its own, with one line of result for
// each file.
//
//     node library/.public/.binding/scripts/runner.mjs
//     node library/.public/.binding/scripts/runner.mjs on-wireframes promises
//
// A file of tests is a file beside a chapter, with a name that ends in tests.mjs or tests.ts. With no word the
// runner runs them all. With words it runs the files whose path contains one of the words. The unit tests run
// first. A browser test opens the library at the address of the workbench, or at BINDING_ADDRESS when that is set,
// so open the workbench before a browser test runs. While the workbench is open, a browser test uses its browser too,
// in a session of its own with empty storage, and starts none. A test that needs a screen of another scale starts a
// browser, because the scale of a browser is set when it starts. The runner prints the folder of the photographs, and it exits
// with 1 when a file is broken. The runner ends a file that runs for 20 minutes. For a file that threw, it prints the
// message of the error and then the last lines of the output.

import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { openWorkbench } from './open.mjs';

const library = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const binding = join(library, '.public', '.binding');
const compiled = join(library, '.public', '.public');
const skipped = new Set(['node_modules', '.git', '.binding', 'package', '.lib']);
const runners = { '.mjs': [], '.ts': ['--import', 'tsx'] };
const limit = 20 * 60 * 1000;
const isMessage = line => /^(?:Uncaught )?[\w.]*Error(?: \[\w+\])?: /u.test(line.trim());
const isTests = name => /~(?:[^~]*[^\p{L}\p{N}])?tests\.(?:mjs|ts)$/u.test(name);

const found = [];
const walk = folder => {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
        const at = join(folder, entry.name);
        if (entry.isDirectory()) {
            if (!skipped.has(entry.name) && at !== compiled) walk(at);
        } else if (isTests(entry.name) && existsSync(join(folder, `${entry.name.slice(0, entry.name.indexOf('~'))}.tsx`))) found.push(at);
    }
};
walk(library);

const asked = process.argv.slice(2);
const named = file => relative(library, file).split(sep).join('/');
const chosen = found
    .filter(file => asked.length === 0 || asked.some(one => named(file).includes(one)))
    .sort((one, other) => Number(other.endsWith('unit-tests.ts')) - Number(one.endsWith('unit-tests.ts')) || named(one).localeCompare(named(other)));

const counted = lines => {
    const browser = { passed: lines.filter(line => line.startsWith('PASS')).length, missed: lines.filter(line => line.startsWith('MISS')) };
    const pass = lines.map(line => /^(?:#|ℹ) pass (\d+)/u.exec(line)).find(Boolean);
    const fail = lines.map(line => /^(?:#|ℹ) fail (\d+)/u.exec(line)).find(Boolean);
    if (pass === undefined) return browser;
    const missed = lines.filter(line => /^\s*(?:not ok \d+ - |✖ )/u.test(line));
    return { passed: Number(pass[1]), missed: Number(fail?.[1] ?? 0) === 0 ? [] : missed };
};

const browser = process.env.BINDING_BROWSER ?? (await openWorkbench(library))?.browser;
const env = browser === undefined ? process.env : { ...process.env, BINDING_BROWSER: browser };

let kept = 0;
let made = 0;
const broken = [];
for (const file of chosen) {
    const type = file.slice(file.lastIndexOf('.'));
    const ran = spawnSync(process.execPath, [...runners[type], file], { cwd: binding, encoding: 'utf8', timeout: limit, env });
    const lines = `${ran.stdout ?? ''}${ran.stderr ?? ''}`.split('\n');
    const { passed, missed } = counted(lines);
    const threw = lines.some(line => /^Node\.js v\d/u.test(line.trim()));
    const ended = ran.error?.code === 'ETIMEDOUT';
    const unfinished = ended || (ran.status !== 0 && (missed.length === 0 || threw));
    kept += passed;
    made += passed + missed.length;
    console.log(`${missed.length === 0 && !unfinished ? 'kept' : 'BROKEN'}  ${named(file)}: ${passed} of ${passed + missed.length}${ended ? `, and the runner ended it at ${limit / 60000} minutes` : unfinished ? ', and it did not finish' : ''}`);
    for (const line of missed) console.log(`    ${line.trim()}`);
    for (const line of lines.filter(line => line.startsWith('KEPT BY EYE'))) console.log(`    ${line}`);
    if (unfinished) {
        const last = lines.filter(line => line.trim() !== '').slice(-8);
        const message = lines.find(isMessage);
        console.log([...(message === undefined || last.includes(message) ? [] : [message]), ...last].map(line => `    ${line}`).join('\n'));
    }
    if (missed.length > 0 || unfinished) broken.push(named(file));
}
console.log(`\nPhotographs in ${join(tmpdir(), 'the-library-tests')}`);
console.log(`${kept} of ${made} kept in ${chosen.length} files of tests${broken.length === 0 ? '' : `; broken: ${broken.join(', ')}`}`);
process.exitCode = broken.length === 0 ? 0 : 1;
