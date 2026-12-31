// The mover: the files of a chapter renamed, and every file of the library that names them rewritten.
//
//     node library/.public/.binding/scripts/mover.mjs library/reference 3.4-on-interactives=3.3-on-interactives --dry
//
// It takes the folder of a book and one or more pairs, from=to. A pair names one file, or it names a chapter
// without .tsx, and then the chapter moves with every file beside it. The mover rewrites each import in the .tsx,
// .ts and .mjs files of the library, and each link in its .md files, that leads to a moved file. With --dry it
// prints what it would do and changes nothing, so run it with --dry first. It does not read the binder. Two
// scripts of this folder, runner.mjs and recapture.mjs, import the reader of the tests from the Reference Manual:
// when the chapter On Tests moves, change those two imports by hand.

import { existsSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';

const written = ['.tsx', '.ts', '.mjs', '.md'];
const skipped = ['node_modules', '.git', '.binding', 'package', 'assets', 'sheets'];

const [folderArgument, ...words] = process.argv.slice(2);
const dry = words.includes('--dry');
const pairs = words.filter(word => word !== '--dry').map(word => word.split('='));
if (folderArgument === undefined || pairs.length === 0 || pairs.some(pair => pair.length !== 2))
    fail('usage: node mover.mjs <book folder> <from>=<to> ... [--dry]');
const folder = resolve(folderArgument);
const moves = planned();
const moved = new Map(moves.map(([from, to]) => [join(folder, from), join(folder, to)]));
const rewrites = rewritten(libraryOf(folder));
report();
if (!dry) apply();

function planned() {
    const names = readdirSync(folder);
    const moves = [];
    for (const [from, to] of pairs) {
        if (names.includes(from)) {
            moves.push([from, to]);
            continue;
        }
        if (!names.includes(`${from}.tsx`)) fail(`no chapter ${from}.tsx in ${folder}`);
        for (const name of names)
            if (name === `${from}.tsx` || name.startsWith(`${from}~`))
                moves.push([name, `${to}${name.slice(from.length)}`]);
    }
    const sources = new Set(moves.map(([from]) => from));
    const targets = moves.map(([, to]) => to);
    if (new Set(targets).size !== targets.length) fail('two files would move to one name');
    for (const target of targets)
        if (names.includes(target) && !sources.has(target)) fail(`${target} already stands in ${folder}`);
    return moves;
}

function libraryOf(start) {
    let at = start;
    while (!existsSync(join(at, '.public', '.binding'))) {
        const up = dirname(at);
        if (up === at) fail(`no library above ${start}`);
        at = up;
    }
    return at;
}

function rewritten(library) {
    const changes = [];
    for (const file of filesUnder(library)) {
        const text = readFileSync(file, 'utf8');
        const next = file.endsWith('.md') ? linksMoved(file, text) : importsMoved(file, text);
        if (next !== text) changes.push([file, next]);
    }
    return changes;
}

function filesUnder(at) {
    const files = [];
    for (const entry of readdirSync(at, { withFileTypes: true })) {
        const path = join(at, entry.name);
        if (entry.isDirectory()) {
            if (!skipped.includes(entry.name)) files.push(...filesUnder(path));
        } else if (written.some(type => entry.name.endsWith(type))) files.push(path);
    }
    return files;
}

function importsMoved(file, text) {
    return text.replace(/(\bfrom\s*|\bimport\s*\(?\s*)(['"])([^'"]+)\2/gu, (whole, before, quote, specifier) => {
        const target = moved.get(resolve(dirname(file), specifier));
        return target === undefined ? whole : `${before}${quote}${specifierOf(file, target, true)}${quote}`;
    });
}

function linksMoved(file, text) {
    return text.replace(/\]\(([^)\s#]+)(#[^)\s]*)?\)/gu, (whole, path, fragment = '') => {
        if (/^[a-z]+:/u.test(path)) return whole;
        const target = moved.get(resolve(dirname(file), path));
        return target === undefined ? whole : `](${specifierOf(file, target, path.startsWith('./'))}${fragment})`;
    });
}

function specifierOf(file, target, dotted) {
    const path = relative(dirname(file), target).split(sep).join('/');
    return dotted && !path.startsWith('.') ? `./${path}` : path;
}

function report() {
    console.log(`${dry ? 'would move' : 'moved'} ${moves.length} files in ${relative(process.cwd(), folder) || '.'}`);
    for (const [from, to] of moves) console.log(`  ${from} -> ${to}`);
    console.log(`${dry ? 'would rewrite' : 'rewrote'} ${rewrites.length} files that name them`);
    for (const [file] of rewrites) console.log(`  ${relative(process.cwd(), file)}`);
}

function apply() {
    for (const [file, text] of rewrites) writeFileSync(file, text);
    for (const [from] of moves) renameSync(join(folder, from), join(folder, `${from}.moving`));
    for (const [from, to] of moves) renameSync(join(folder, `${from}.moving`), join(folder, to));
}

function fail(message) {
    console.error(message);
    process.exit(1);
}
