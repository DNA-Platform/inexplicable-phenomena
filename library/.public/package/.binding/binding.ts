import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { apparatus, byAddress } from './inventory/filenames';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { configuration } from './vite.config';
import { configure, type Configuration } from './configuration/configuration';
import { walk } from './inventory/walk';
import { misaccounted } from './inventory/accounting';
import { around, keyOf, problem, type Library } from './inventory/library';
import { catalogue, type Catalogue } from './catalogue/catalogue';
import { holds } from './catalogue/holds';
import type { Table } from './resolution/addresses';
import { assemble } from './assembly/book';
import { books } from './assembly/books';
import { routes } from './assembly/routes';
import { stylesheets } from './assembly/stylesheets';
import { specifying } from './specification/specifying';
import { lastLine, placesOf } from './children';
import { running } from './specification/running';
import { proof } from './specification/proof';
import { graph, type Graph } from './manifest/graph';
import { keepable, rendering, type Drawing, type Drawn, type Kept } from './rendering/rendering';
import { manifest, type Manifest, type Page } from './manifest/manifest';
import { departed, removal } from './manifest/removal';
import { bundling } from './bundling/bundling';
import { testing, untested } from './testing/testing';
import type { App, Chunk, Shared } from './manifest/manifest';

// The binder is a compiler. It runs a sequence of named tasks in order. Each task reports what it
// did, and the sequence stops at the first task that fails. `tsx binding.ts` runs every task except
// `test`.
// `tsx binding.ts assemble specify` runs a subset of the tasks in this order, for debugging.
// `tsx binding.ts fresh` reuses nothing from the previous bind: it reads every book, renders every
// page and writes the records again. Until 2026-10-17 that required deleting two files by hand
// before every measurement. From a copy, run `npm run build -- fresh`, so that the sync runs first.
// `tsx binding.ts tested` also runs the tests of the books. Without that word a bind runs no test, and it
// names the books that it left untested, in its last line and in the manifest. `tsx binding.ts unit` runs
// only their unit tests. Each of the two runs only the files whose book has changed since they passed, and with
// `fresh` it runs all of them.
//
// The task `resolve` runs before the task `specify`. `catalogue/reading.ts` reads the name of every
// book from the source in a tenth of a second, so the catalogue phase has the name and the address
// of every book before any book is assembled, and `resolve` uses the table of the catalogue.
// `specify` loads books through vite, and vite cannot scan an entry before `application/routes.ts`
// exists. `resolve` writes that file, so it has to run first. In the earlier order `resolve` ran
// after `specify`, because the name of a book was the title that the loaded book returned, and
// `application/routes.ts` was a file that a previous bind had written.

type State = {
    binding: string;
    host: string;
    face: string;
    library: string;
    scope: string[];
    fresh: boolean;
    unit: boolean;
    chosen?: Configuration;
    found?: Library;
    held?: Catalogue;
    graph?: Graph;
    table?: Table;
    previous?: Manifest;
    assembled: string[];
    written: string[];
    bundled: string[];
    rendered: string[];
    placed: string[];
    departed: boolean;
    drawn: Drawn[];
    pages: Record<string, Page>;
    chunks: Record<string, Chunk>;
    shared?: Shared;
    app?: App;
};

type Task = { name: string; run: (state: State) => Promise<string> | string };

const need = <T,>(held: T | undefined, task: string): T => {
    if (held === undefined) throw new Error(`${task} needs an earlier task to have run first`);
    return held;
};

const plural = (n: number, one: string): string => `${n} ${one}${n === 1 ? '' : 's'}`;
// The text that a task reports about its child processes: their number, the number that ran at the
// same time, and the peak memory of one child.
const children = (n: number): string => `${n} ${n === 1 ? 'child' : 'children'}`;
const atOnce = (n: number): string => (n > 1 ? `, ${n} at once` : '');
const peaked = (peak: number, heaviest?: { address: string; rss: number }): string =>
    (peak > 0 ? ` · peak ${peak} MB in a child${heaviest === undefined ? '' : `, ${heaviest.rss} MB after ${heaviest.address}`}` : '');

export const tasks: Task[] = [
    { name: 'configure', run: state => { state.chosen = configure(state.binding); return `${plural(Object.keys(state.chosen).length, 'section')} read from .pubconfig`; } },
    { name: 'inventory', run: state => {
        const chosen = need(state.chosen, 'inventory');
        const walked = walk(state.library, chosen);
        const left = departure(state, walked);
        state.found = left === undefined || left === 0 ? walked : walk(state.library, chosen);
        if (state.found.books.length === 0) throw new Error(`${state.library} holds no book — a folder carrying a .book.tsx`);
        const wrong = misaccounted(state.found, chosen);
        if (wrong.length) {
            for (const one of wrong) console.error(problem(one));
            throw new Error(`${plural(wrong.length, 'file')} not accounted for`);
        }

        return `${plural(state.found.books.length, 'book')}: ${state.found.books.map(book => book.folder).join(', ')}${left === undefined ? '' : ` · the last site, ${plural(left, 'file')}, removed from ${left === 0 ? 'a face that held none of it' : 'the face it was written to'}`}`;
    } },
    // The task `catalogue` validates the library against its specification before any part of it is
    // built. Doug, 2026-09-18: "I want compiled validation on library integrity." The validation is a
    // phase of the bind. It runs after the inventory and before the assembly, so that an invalid
    // library fails before the bind pays for a bundle.
    //
    // The dev server runs the same code. The plugin `binding:holds` calls `holds` on every transform
    // of a dot-chapter, and the plugin `references` resolves the prose of every file in the bundle in
    // the same way as in the dev server. Doug: "We should get errors in the non-incremental part of
    // the compiler which should use machinery for the incremental one, in production."
    //
    // `holds` contains both the rules and the order in which they are checked, so this task and the
    // plugin `binding:holds` cannot differ about what a valid library is.
    { name: 'catalogue', run: state => {
        const found = need(state.found, 'catalogue');
        state.held = catalogue(found, need(state.chosen, 'catalogue'));
        const wrong = holds(found, state.held);
        if (wrong.length) {
            for (const one of wrong) console.error(problem(one));
            throw new Error(`the library does not hold together — ${plural(wrong.length, 'fault')} in ${[...new Set(wrong.map(one => one.at))].join(', ')}`);
        }
        // After the library validates and before any child process starts, write the places of the
        // catalogue to a file for the child processes. Sprint 112, D1.
        writeFileSync(placesOf(state.binding), JSON.stringify(state.held.places), 'utf8');

        return `${plural(state.held.keys().length, 'key')} · every reference resolves · every book reaches the library and the author`;
    } },
    { name: 'assemble', run: state => {
        const found = need(state.found, 'assemble');
        state.previous = state.fresh ? manifest.empty() : manifest.read(state.binding);
        state.assembled = found.books.map(book => assemble(state.host, book));
        state.written = [books(state.binding, found), stylesheets(state.binding, need(state.chosen, 'assemble'))];
        return `${plural(state.assembled.length, 'book module')}, the index, the stylesheets`;
    } },
    // The task `resolve` uses the table that the catalogue built and does not resolve the names a
    // second time from the graph.
    //
    // The failures of Sprint 77 had this cause: the compiler read the names of the books from the
    // runtime. The name of a book was the title that the loaded book returned, so `resolve` had to
    // run after `specify`. When the reference transform began to lower titles into links, every name
    // that the compiler read was `[Dougs Library](/dougs-library/)`, and `.pubconfig` could not find
    // the book that it names as the root.
    //
    // The source states the name of a book. `catalogue/reading.ts` reads it in a tenth of a second
    // without loading a book, and the catalogue phase resolves the whole table from it. `resolve`
    // copies that table and does not depend on `specify`.
    { name: 'resolve', run: state => {
        state.table = need(state.held, 'resolve').table;
        state.written.push(routes(state.binding, state.table));
        return state.table.routes.map(route => `${route.name} → ${route.address} and ${plural(route.chapters.length, 'chapter')}`).join(' · ');
    } },
    { name: 'specify', run: async state => {
        const found = need(state.found, 'specify');
        const scope = state.scope.length ? state.scope : found.books.map(book => book.folder);
        const verdict = await specifying(state.binding, found, scope, state.fresh ? graph.empty() : graph.read(state.binding), need(state.chosen, 'specify'));
        state.graph = graph.write(state.binding, verdict.held);
        // This task checks each book against its own specification and checks nothing about the library.
        //
        // `specification/library.test.ts` ran here and is retired. It tested what makes a library valid
        // on the graph that the previous build wrote, after loading every book, and it tested by type: a
        // library catalogued by a book with the type `Catalogue` and authored by a book with the type
        // `Autobiography`. Doug replaced that model on 2026-09-18: "we don't have types like autobiography
        // at this level." The phase `catalogue` now makes the same check on the source, in a hundredth of
        // a second, without loading a book. Two implementations of that check could return two different
        // results, so only one remains.
        const wrong = verdict.failures;
        if (wrong.length) {
            for (const one of wrong) console.error(problem(one));
            throw new Error(`the library does not specify — ${plural(wrong.length, 'failure')} in ${[...new Set(wrong.map(one => one.at))].join(', ')}`);
        }
        const kept = state.graph.books.reduce((total, one) => total + one.walked, 0);
        return `${plural(verdict.loaded.length, 'book')} read${verdict.children ? ` in ${children(verdict.children)}${atOnce(verdict.atOnce)}` : ''} · ${verdict.unchanged.length} unchanged · ${plural(verdict.walked, 'writing')} specified (${kept} recorded)${peaked(verdict.peak)}`;
    } },
    // The bundle is reused book by book. Sprint 112, on Doug's "We can't have an every build cost of 19 min":
    // the task builds the chunks of the stale books together and reuses the chunks of the other books. It
    // builds the shared entries and the app only when their sources changed, and it writes the shell with
    // its import map. A bind in which nothing changed builds nothing.
    { name: 'bundle', run: async state => {
        const found = need(state.found, 'bundle');
        const bundled = await bundling(state.binding, state.face, need(state.chosen, 'bundle'), found, need(state.graph, 'bundle'), need(state.previous, 'bundle'), () => configuration({ isPreview: false }));
        state.bundled = bundled.bundled;
        state.chunks = bundled.chunks;
        state.shared = bundled.shared;
        state.app = bundled.app;
        return `${plural(bundled.built.length, 'book')} built${bundled.builds > 1 ? ` in ${bundled.builds} builds` : ''} · ${bundled.keptChunks} kept · the shared ${bundled.sharedBuilt ? 'built' : 'kept'} · the app ${bundled.appBuilt ? 'built' : 'kept'} · ${plural(state.bundled.length, 'file')} under assets/`;
    } },
    // The task renders only the pages of the books that changed, and writes the other pages again
    // from the markup that the previous bind stored. Sprint 109, D11, on Doug's "If the binder doesn't
    // work on ones most recently changed, how will it ever possibly work?" A page is stale in three
    // cases: the digest of its book, which `specify` stores, differs from the digest at which the page
    // was rendered; the addresses that its book refers to changed in the catalogue, so that renaming a
    // book renders again every page that links to it; or its stored markup is missing. A reused page
    // costs one read and one write. A stale page costs a render in a child process, and the budget of
    // the rendering limits the child.
    { name: 'render', run: async state => {
        const table = need(state.table, 'render');
        const held = need(state.held, 'render');
        const found = need(state.found, 'render');
        const chosen = need(state.chosen, 'render');
        const previous = need(state.previous, 'render');
        const digests = new Map(need(state.graph, 'render').books.map(entry => [entry.folder, entry.digest]));
        const byFolder = new Map(found.books.map(book => [book.folder, book]));
        // The address of the root comes from the catalogue, which is the only source of the address of a
        // name. The route table has a path, and the catalogue has the URL at which a reader arrives.
        const root = table.root === undefined ? undefined : { name: table.root.name, address: held.where(table.root.name) ?? table.root.address };
        const references = (folder: string): string => {
            const hash = createHash('sha256');
            const leads = held.structure.mentions.filter(one => one.book === folder).map(one => {
                const key = held.structure.spells(one.name, folder);
                return `${key} → ${held.where(key) ?? ''}`;
            });
            for (const lead of [...new Set(leads)].sort()) hash.update(lead);
            return hash.digest('hex').slice(0, 16);
        };
        const sourceBytes = (folder: string): number => {
            const book = byFolder.get(folder);
            return book === undefined ? 0 : book.files.reduce((total, file) => total + statSync(join(book.path, file)).size, 0);
        };
        // The binder that rendered a page is an input to the page. A page rendered by an older `draw.ts`, an
        // older template or an older app is stale even when its book did not change, because that binder
        // produced its stored markup.
        const binder = binderDigest(state.binding, state.chosen);
        const stale: Drawing[] = [];
        const kept: Kept[] = [];
        const pages: Record<string, Page> = {};
        for (const route of table.routes) {
            const digest = digests.get(route.folder) ?? '';
            const before = previous.pages[route.address];
            const holds = before !== undefined && before.folder === route.folder && before.digest === digest
                && before.references === references(route.folder) && before.binder === binder && keepable(state.binding, state.face, before);
            if (holds) {
                kept.push({ address: route.address, kept: before });
                pages[route.address] = before;
            } else stale.push({ address: route.address, bytes: sourceBytes(route.folder) });
        }
        // One page for each book. The print of the page contains every chapter, and each chapter is a
        // fragment of the page. Sprint 95, D1.
        const rendered = await rendering(state.binding, chosen, stale, kept, root);
        for (const one of rendered.drawn) {
            const folder = table.routes.find(route => route.address === one.address)?.folder ?? '';
            pages[one.address] = { folder, digest: digests.get(folder) ?? '', references: references(folder), binder, sheet: one.sheet, markup: one.markup };
        }
        state.pages = pages;
        state.rendered = rendered.pages;
        state.drawn = rendered.drawn;
        // Copy every picture and document that accompanies a chapter into the face, beside the pages of
        // its book, at the address that its Append names, `/<folder>/<file>`. The files are copied and
        // not bundled, so the address is the address of a page and not of a dev server. Sprint 89;
        // documents since Sprint 125.
        const face = state.face;
        const placed = found.books.flatMap(book => [...book.resources.values()].flat()
            .filter(one => byAddress(one.type))
            .map(one => { mkdirSync(join(face, book.folder), { recursive: true }); copyFileSync(join(book.path, one.file), join(face, book.folder, one.file)); return `${book.folder}/${one.file}`; }));
        state.placed = [...new Set([...Object.values(pages).map(page => page.sheet), ...placed])];
        return `${plural(rendered.drawn.length, 'page')} drawn in ${children(rendered.batches)}${atOnce(rendered.atOnce)} · ${kept.length} kept · ${plural(placed.length, 'resource')} placed${peaked(rendered.peak, rendered.heaviest)}`;
    } },
    { name: 'proof', run: state => {
        // This task can run alone. `tsx binding.ts proof` reads the pages that the previous bind wrote,
        // so checking one page does not require a bundle.
        const pages = state.rendered.length ? state.rendered : manifest.read(state.binding).rendered;
        const wrong = proof(state.face, pages, need(state.chosen, 'proof').resolution.base);
        if (wrong.length) {
            // The record stores the pages that passed the proof. Sprint 118, D5, after Sprint 117 lost a render of
            // 3,204 s to three headings: every page that passed is recorded as rendered, and a page that failed is
            // not recorded, so the next bind renders only that page. The bind fails in both cases. This happens
            // only after a render in this bind, because a proof that runs alone has nothing new to record.
            if (state.rendered.length > 0 && state.previous !== undefined) {
                const refused = new Set(wrong.map(one => one.at));
                const dropped = new Set(state.drawn.filter(one => refused.has(one.page)).map(one => one.address));
                const passed = Object.fromEntries(Object.entries(state.pages).filter(([address]) => !dropped.has(address)));
                console.error(`${recorded(state, passed, state.rendered.filter(page => !refused.has(page)))} · ${plural(dropped.size, 'refused page')} left unrecorded`);
            }
            for (const one of wrong) console.error(problem(one));
            throw new Error(`the pages are not readable — ${plural(wrong.length, 'fault')} in ${[...new Set(wrong.map(one => one.at))].join(', ')}`);
        }
        return `${plural(pages.length, 'page')} read back as the browser will build them`;
    } },
    { name: 'record', run: state => recorded(state, state.pages, state.rendered) },
    { name: 'test', run: async state => {
        const found = need(state.found, 'test');
        const scope = state.scope.length ? state.scope : found.books.map(book => book.folder);
        const { tested, unchanged, answers, failures } = await testing(state.binding, found, scope, state.fresh, need(state.chosen, 'test'), binderDigest(state.binding), state.unit);
        manifest.write(state.binding, { ...manifest.read(state.binding), untested: waiting(state) });
        if (failures.length) {
            for (const answer of answers.filter(one => !one.kept)) console.error(`\n${answer.out.trim()}\n`);
            for (const failure of failures) console.error(problem(failure));
            throw new Error(`the library breaks its promises: ${plural(failures.length, 'file')} of tests in ${[...new Set(failures.map(one => one.at))].join(', ')}`);
        }
        return `${plural(tested.length, 'test file')} run · ${unchanged.length} unchanged${answers.map(answer => ` · ${answer.suite.folder}: ${lastLine(answer.out) || 'passed'}`).join('')}`;
    } },
];

// Writes the record of a bind for the given pages: it writes the manifest from the state of the bind,
// removes the files that the source no longer writes, and removes the markup of every page that the
// manifest does not name, so that `.pages/` contains exactly the pages in the manifest. A bind with
// `fresh` reuses nothing of the bind before, and it removes the files of that bind all the same. The task
// `record` calls it, and the task `proof` calls it for the pages that passed when another page failed.
const recorded = (state: State, pages: Record<string, Page>, rendered: string[]): string => {
    const previous = state.fresh ? manifest.read(state.binding) : need(state.previous, 'record');
    const current = manifest.write(state.binding, { assembled: state.assembled, written: state.written, rendered, bundled: state.bundled, placed: state.placed, pages, chunks: state.chunks, shared: state.shared, app: state.app, face: facing(state), untested: waiting(state) });
    const gone = removal(state.host, state.face, state.departed ? { ...previous, rendered: [], bundled: [], placed: [], pages: {}, app: undefined } : previous, current);
    const named = new Set(Object.values(pages).map(one => one.markup));
    const orphaned = Object.values(previous.pages).map(one => one.markup).filter(markup => !named.has(markup));
    for (const markup of orphaned) rmSync(join(state.binding, markup), { force: true });
    return `manifest written${gone.length ? ` · removed ${plural(gone.length, 'file')} the source no longer writes` : ''}`;
};

const waiting = (state: State): string[] =>
    untested(state.binding, need(state.found, 'record'), need(state.chosen, 'record'), binderDigest(state.binding));

// The path of the face as a record stores it: relative to the root of the library, separated by /.
const facing = (state: State): string => relative(state.library, state.face).split(sep).join('/');

// Checks whether the previous bind wrote to another face. If it did, the site is removed from that face
// before the walk, whatever this bind reuses, because only the binder wrote those pages and no later
// bind will name them.
const departure = (state: State, found: Library): number | undefined => {
    const previous = manifest.read(state.binding);
    const was = writtenTo(state, previous);
    if (keyOf(was) === keyOf(state.face)) return undefined;
    state.departed = true;
    const held = new Set(found.books.flatMap(book => [...apparatus, ...book.files, ...[...book.resources.values()].flat().map(one => one.file)].map(file => keyOf(join(book.path, file)))));
    return departed(was, previous, path => held.has(keyOf(join(was, path)))).length;
};

// The folder to which the site of a record was written: the face that the record names. For a record
// written before faces had names, it is the face in which its pages are found, which is the host unless
// the pages are only in the face of this bind.
const writtenTo = (state: State, previous: Manifest): string => {
    if (previous.face !== undefined) return resolve(state.library, previous.face);
    const stands = (face: string): boolean => previous.rendered.some(page => existsSync(join(face, page)));
    return stands(state.face) && !stands(state.host) ? state.face : state.host;
};

// The digest of the parts of the binder that render a page, as bytes: `draw.ts`, the template of the
// page with the call of its arrival, and the app that hydrates a page. A page reused across a change to
// any of these would be a page of an older binder, and so would a page reused across a change to the
// arrival of the library.
const binderDigest = (binding: string, chosen?: Configuration): string => {
    const hash = createHash('sha256');
    const files = ['rendering/draw.ts', 'rendering/page.ts', 'rendering/arrival.ts', 'rendering/dom.ts', 'application/main.tsx', 'application/opened.ts'];
    for (const file of files) {
        const at = join(binding, file);
        hash.update(file).update(existsSync(at) ? readFileSync(at) : 'gone');
    }
    const arrival = chosen?.rendering.arrival;
    if (arrival !== undefined) {
        const at = resolve(binding, arrival);
        hash.update('arrival').update(existsSync(at) ? readFileSync(at) : 'gone');
    }
    return hash.digest('hex').slice(0, 16);
};

export const bind = async (binding: string, only: string[] = [], scope: string[] = [], fresh = false, tested = false, unit = false): Promise<State> => {
    const { host, face, library } = around(binding);
    const state: State = { binding, host, face, library, scope, fresh, unit: unit && !tested, assembled: [], written: [], bundled: [], rendered: [], placed: [], departed: false, drawn: [], pages: {}, chunks: {} };
    const unknown = only.filter(name => !tasks.some(task => task.name === name));
    if (unknown.length) throw new Error(`no such task: ${unknown.join(', ')} — the tasks are ${tasks.map(task => task.name).join(', ')}`);
    const chosen = only.length ? tasks.filter(task => only.includes(task.name)) : tasks.filter(task => tested || unit || task.name !== 'test');
    const started = Date.now();
    for (const task of chosen) {
        const at = Date.now();
        process.stdout.write(`${task.name.padEnd(10)} `);
        try {
            const said = await task.run(state);
            console.log(`${said} (${((Date.now() - at) / 1000).toFixed(1)}s)`);
        } catch (error) {
            console.log(`FAILED (${((Date.now() - at) / 1000).toFixed(1)}s)`);
            console.error(String((error as Error).message ?? error));
            process.exitCode = 1;
            return state;
        }
    }
    console.log(`bound ${state.library} in ${((Date.now() - started) / 1000).toFixed(1)}s`);
    const left = only.length ? [] : waiting(state);
    if (left.length) console.log(`not tested: ${left.join(', ')} · the deployment refuses this site until \`npm run bind -- tested\` passes`);
    return state;
};

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const said = process.argv.slice(2);
    const names = tasks.map(task => task.name);
    // An argument is the name of a task, the folder of a book, `fresh`, `tested` or `unit`.
    const words = ['fresh', 'tested', 'unit'];
    await bind(dirname(fileURLToPath(import.meta.url)), said.filter(one => names.includes(one)), said.filter(one => !names.includes(one) && !words.includes(one)), said.includes('fresh'), said.includes('tested'), said.includes('unit'));
}
