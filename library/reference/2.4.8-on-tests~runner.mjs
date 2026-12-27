import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { photos } from './2.4.8-on-tests~reader.mjs';

const library = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const binding = join(library, '.public', '.binding');
const compiled = join(library, '.public', '.public');
const skipped = new Set(['node_modules', '.git', '.binding', 'package', '.lib']);
const runners = { '.mjs': [], '.ts': ['--import', 'tsx'] };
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

let kept = 0;
let made = 0;
const broken = [];
for (const file of chosen) {
    const type = file.slice(file.lastIndexOf('.'));
    const ran = spawnSync(process.execPath, [...runners[type], file], { cwd: binding, encoding: 'utf8', timeout: 600000 });
    const lines = `${ran.stdout ?? ''}${ran.stderr ?? ''}`.split('\n');
    const { passed, missed } = counted(lines);
    const threw = lines.some(line => /^Node\.js v\d/u.test(line.trim()));
    const unfinished = ran.status !== 0 && (missed.length === 0 || threw);
    kept += passed;
    made += passed + missed.length;
    console.log(`${missed.length === 0 && !unfinished ? 'kept' : 'BROKEN'}  ${named(file)}: ${passed} of ${passed + missed.length}${unfinished ? ', and it did not finish' : ''}`);
    for (const line of missed) console.log(`    ${line.trim()}`);
    for (const line of lines.filter(line => line.startsWith('KEPT BY EYE'))) console.log(`    ${line}`);
    if (unfinished) console.log(lines.filter(line => line.trim() !== '').slice(-8).map(line => `    ${line}`).join('\n'));
    if (missed.length > 0 || unfinished) broken.push(named(file));
}
console.log(`\nPhotographs in ${photos}`);
console.log(`${kept} of ${made} kept in ${chosen.length} files of tests${broken.length === 0 ? '' : `; broken: ${broken.join(', ')}`}`);
process.exitCode = broken.length === 0 ? 0 : 1;
