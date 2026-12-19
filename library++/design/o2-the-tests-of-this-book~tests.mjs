import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { photos } from './o2-the-tests-of-this-book~reader.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const prefix = 'o2-the-tests-of-this-book~';
const helpers = ['tests', 'reader'];
const only = process.argv.slice(2);
const tests = readdirSync(here)
    .filter(name => name.startsWith(prefix) && name.endsWith('.mjs'))
    .map(name => name.slice(prefix.length, -'.mjs'.length))
    .filter(name => !helpers.includes(name))
    .filter(name => only.length === 0 || only.includes(name))
    .sort((one, other) => Number(other === 'promises') - Number(one === 'promises'));

let kept = 0;
let made = 0;
const missed = [];
for (const test of tests) {
    const ran = spawnSync(process.execPath, [join(here, `${prefix}${test}.mjs`)], { encoding: 'utf8', timeout: 600000 });
    const lines = `${ran.stdout ?? ''}${ran.stderr ?? ''}`.split('\n');
    const passes = lines.filter(line => line.startsWith('PASS')).length;
    const misses = lines.filter(line => line.startsWith('MISS'));
    kept += passes;
    made += passes + misses.length;
    const failed = ran.status !== 0 && misses.length === 0;
    console.log(`${misses.length === 0 && !failed ? 'kept' : 'BROKEN'}  ${test}: ${passes} of ${passes + misses.length}${failed ? ', and it did not finish' : ''}`);
    for (const line of misses) console.log(`    ${line}`);
    for (const line of lines.filter(line => line.startsWith('KEPT BY EYE'))) console.log(`    ${line}`);
    if (failed) console.log(lines.filter(line => line.trim() !== '').slice(-6).map(line => `    ${line}`).join('\n'));
    if (misses.length > 0 || failed) missed.push(test);
}
console.log(`\nPhotographs in ${photos}`);
console.log(`${kept} of ${made} promises kept in ${tests.length} tests${missed.length === 0 ? '' : `; broken: ${missed.join(', ')}`}`);
process.exitCode = missed.length === 0 ? 0 : 1;
