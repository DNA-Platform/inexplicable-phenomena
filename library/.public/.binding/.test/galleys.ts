import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { configure, type Configuration } from '../configuration/configuration';
import { walk } from '../inventory/walk';
import type { Library } from '../inventory/library';
import { catalogue, type Catalogue } from '../catalogue/catalogue';

// The test library, and the way in which a test gets a copy that it can bind.
//
// Doug, 2026-09-19: "we need it to be a part of .binder, well groomed, and use for test purposes at
// all levels." The books beside this file ARE the library. There are seven books. Among them, one is
// filed under its own subject, one is its own author, one is a persona that Libby catalogues, and one
// is a paper with every kind of reference. A test that only READS a library reads the books in this
// folder, with `walk(fixture, configured())`. A test that BINDS a library needs the layout of a real
// library: books, a face, and the binder inside the face. `pulled` creates that layout as a GALLEY,
// named after the proof that a printer makes for correction before a book is bound: these books, with
// the source of this binder beside them, in a separate folder under `.test/.galleys/`.
//
// A galley is under the binder and not in the temp folder of the machine, because of the location of
// the packages. This binder installs no packages of its own: `vite`, `tsx` and the framework resolve
// through the parent folders UP to the `node_modules` of the repository, and a copy in the temp
// folder has no such parent. Measured 2026-09-19: "Cannot find package 'vite'", from a binder that
// was byte-identical to this one. A galley under `.test` has the same parent folders as this file.
//
// No part of the test library is synthetic. The books are real files that a reader could open, and a
// galley is bound by the same binder, from the same source, that binds every other library.
export const fixture = resolve(dirname(fileURLToPath(import.meta.url)));
export const home = resolve(fixture, '..');
export const galleys = join(fixture, '.galleys');

// The configuration of the test library, which is the same wherever the suite runs. It names the root
// and the title of the test library and never those of the host binder. The first time the suite ran
// inside the copy of the binder of a library, `configure(home)` read the `.pubconfig` of that library,
// which named a root that the test library does not have, and every unit suite failed at import. The
// settings are written once here and used by the unit suites and by the `.pubconfig` of a galley below.
const settings = { root: 'The Library', title: 'The Test Library' };

// One exclusion: a galley is not a book of the test library, and a walk of `.test` that entered a
// galley would find the books of the test library twice.
export const configured = (): Configuration => {
    const chosen = configure(fixture);

    return {
        ...chosen,
        inventory: { ...chosen.inventory, root: settings.root, exclude: [...chosen.inventory.exclude, '.galleys'] },
        rendering: { ...chosen.rendering, title: settings.title },
    };
};

// Reads the test library in its own folder. A unit suite starts from this.
export const read = (): { chosen: Configuration; found: Library; card: Catalogue } => {
    const chosen = configured();
    const found = walk(fixture, chosen);

    return { chosen, found, card: catalogue(found, chosen) };
};

export type Galley = { root: string; library: string; face: string; binding: string; remove(): void };

// Checks whether a path is source of the binder, and not output of a bind or an install of a package
// manager. `.test` itself is never source, so that a galley does not contain a galley.
const source = (from: string): boolean =>
    !/[\\/](node_modules|\.test|application[\\/]books)([\\/]|$)|[\\/]\.(graph|manifest)\.json$|[\\/]\.shell\.html$|[\\/]application[\\/](books|routes|stylesheets)\.ts$/u.test(from);

// The source is copied file by file, because the galley is inside the binder that it copies, and `cpSync`
// refuses a folder whose destination is under its source before it calls the filter. A walk that never
// enters `.test` cannot copy the galley into itself.
const copied = (from: string, into: string): void => {
    mkdirSync(into, { recursive: true });
    for (const entry of readdirSync(from, { withFileTypes: true })) {
        const at = join(from, entry.name);
        if (!source(at)) continue;
        if (entry.isDirectory()) copied(at, join(into, entry.name));
        else cpSync(at, join(into, entry.name));
    }
};

export const pulled = (): Galley => {
    mkdirSync(galleys, { recursive: true });
    const root = mkdtempSync(join(galleys, 'library-'));
    const library = join(root, 'library');
    const face = join(library, '.public');
    const binding = join(face, '.binding');

    for (const entry of readdirSync(fixture, { withFileTypes: true }))
        if (entry.isDirectory() && entry.name !== '.galleys') cpSync(join(fixture, entry.name), join(library, entry.name), { recursive: true });
    copied(home, binding);
    // The test library names its arrival file, as a library does: the file beside this suite is copied beside the
    // binding of the galley and named in its configuration, so every page that a galley binds has the call.
    cpSync(join(fixture, 'arrival.js'), join(face, 'arrival.js'));
    writeFileSync(join(binding, '.pubconfig'), `${JSON.stringify({ inventory: { root: settings.root }, rendering: { title: settings.title, arrival: '../arrival.js' } }, null, 2)}\n`);

    return { root, library, face, binding, remove: (): void => rmSync(root, { recursive: true, force: true }) };
};

// Binds a galley: runs the whole binder on it, with any arguments of the binder, including `fresh`,
// and returns the output of the bind.
//
// The bind runs without the `NODE_ENV` of the test runner. Vitest sets it to `test`. A bind sets the
// mode of each phase itself, and the children of the prerender require `production`.
export const bound = (galley: Galley, words: string[] = []): string => {
    const { NODE_ENV: _, ...environment } = process.env;

    return execFileSync('npx', ['tsx', 'binding.ts', ...words], { cwd: galley.binding, encoding: 'utf8', shell: true, stdio: ['ignore', 'pipe', 'pipe'], env: environment });
};

// The same library at a larger size: one of its books is copied N times with N names, and each copy is
// listed in the place that the specification requires. Doug: "we need scale." A duplicated book keeps its
// chapters, its references and its structure, so a measurement with a thousand copies measures the
// compiler with a thousand real books and not with a thousand stubs.
export type Copies = { of: string; name: string; subject: string };

export const duplicated = (galley: Galley, copies: Copies, count: number): string[] => {
    const named: string[] = [];
    const at = (folder: string): string => join(galley.library, folder);
    // The row is found by the half that names the book, `[[ name ]]**`, because Sprint 88 added words other
    // than the name to the other half of every row. Measured 2026-09-28: an exact match of the whole row had
    // not matched since that sprint, and the performance project had been failing without anyone running it.
    const listing = (table: string, name: string, rows: string[]): void => {
        const lines = readFileSync(table, 'utf8').split('\n');
        const at = lines.findIndex(line => line.includes(`[[ ${name} ]]**`));
        if (at === -1) throw new Error(`${table} does not list ${name}, so there is nowhere to list its copies after`);
        lines.splice(at + 1, 0, ...rows);
        writeFileSync(table, lines.join('\n'));
    };

    // A row of a catalogue has the answering form for a book, which `catalogue/wellformed.ts` requires for
    // every catalogued book, and refers to the synopsis of the book, as the rows of the test library do.
    const row = (name: string): string => `            <Paragraph><Word><Content>[[ ${name} ]]**</Content></Word> <Word><Content>$[[ ${name} / Synopsis ]]</Content></Word></Paragraph>`;
    const rows: string[] = [];
    for (let k = 1; k <= count; k++) {
        const name = `${copies.name} ${k}`;
        const folder = `${copies.of}-${k}`;
        cpSync(at(copies.of), at(folder), { recursive: true });
        for (const file of ['.cover.tsx', '.synopsis.tsx', '.table.tsx'])
            writeFileSync(join(at(folder), file), readFileSync(join(at(folder), file), 'utf8').split(copies.name).join(name));
        // A copy allocates no mentions. The headings of the original are mentions because another book refers to
        // them. No book refers to the headings of a copy, and a mention with no reference is refused, so the
        // chapters of a copy keep the headings as plain words. Measured 2026-09-28: 400 UNREFERENCED-MENTION for
        // 200 copies.
        for (const file of readdirSync(at(folder)).filter(one => /^\d/u.test(one) && one.endsWith('.tsx')))
            writeFileSync(join(at(folder), file), readFileSync(join(at(folder), file), 'utf8').replace(/\[\[\[\s*([^\]\n]*?)\s*\]\]\]/gu, '$1'));
        rows.push(row(name));
        named.push(name);
    }
    listing(join(at(copies.subject), '.table.tsx'), copies.name, rows);

    return named;
};
