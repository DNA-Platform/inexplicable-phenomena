import { join, resolve, sep } from 'node:path';
import type { Plugin, ViteDevServer } from 'vite';
import type { Configuration } from '../configuration/configuration';
import type { Book, Library } from '../inventory/library';
import { around } from '../inventory/library';
import { reads } from '../inventory/walk';
import type { Inventory } from '../inventory/retaken';
import { assembled as assembledBook } from './book';
import { assembled as assembledBooks } from './books';
import { assembled as assembledRoutes } from './routes';
import { assembled as assembledSheets } from './stylesheets';

// This plugin serves the generated modules and does not write them. It generates each module at
// the request, with the same function that the batch uses, and it never reads a file that a
// previous bind wrote, so the dev server cannot serve modules of an older state of the library.
//
// `assembly/serving.ts` is a proxy name. Doug has not approved it.
//
// The ids are the paths that these modules would have on the disk, and not the `\0` ids that are
// usual for virtual modules: vite decides by the id whether to run TypeScript and JSX on a module,
// and it skips a `\0` id. The plugin requests the library at each call and does not store it,
// because a new chapter on the disk changes a module that this plugin generates.

// A served book has no directory, so its chapters are imported by absolute path and not by a path
// relative to a module that has no location.
const forward = (path: string): string => path.split(sep).join('/');

export const serving = (binding: string, chosen: Configuration, held: Inventory): Plugin => {
    const application = forward(join(binding, 'application'));
    const { library } = around(binding);
    const read = reads(library, chosen);

    // The id includes the extension, and the extension is required. Vite decides by the id whether to
    // run TypeScript on a module, so `\0binding:routes` arrived at the parser as JavaScript with an
    // `import type` in it, and the whole bind failed on a `type` keyword. With the name
    // `\0binding:routes.ts` it is transformed like any other module. A book module is `.tsx`,
    // because it is markup.
    const artifacts: Record<string, () => string> = {
        [`${application}/books.ts`]: () => assembledBooks(binding, held.library()),
        [`${application}/routes.ts`]: () => assembledRoutes(held.directory().table),
        [`${application}/stylesheets.ts`]: () => assembledSheets(chosen),
    };

    // The books by the id of the module of each. The map is rebuilt when the library is a different
    // reading and at no other time. An inventory that was taken again is a new object, so object
    // identity is the whole test. Building a map of a thousand entries on every `resolveId` would
    // repeat that cost for a library that has not changed.
    let shelf: { of: Library; books: Map<string, Book>; byModule: Map<string, string> } | undefined;
    const shelved = (): { of: Library; books: Map<string, Book>; byModule: Map<string, string> } => {
        const found = held.library();
        if (shelf?.of !== found)
            shelf = {
                of: found,
                books: new Map(found.books.map(book => [forward(resolve(book.module)), book])),
                byModule: new Map(found.books.map(book => [forward(resolve(book.module)).replace(/\.tsx$/u, ''), forward(resolve(book.module))])),
            };

        return shelf;
    };

    // Returns the generated module that a request names, for every caller and every spelling. Three
    // callers use three spellings: the entry writes `./routes`, a generated module writes
    // `./books/<one>`, and `specification/specify.ts` names `application/books.ts` by its absolute
    // path, because it loads the library through the one entry point and not through an import. All
    // three name the same set of modules.
    const ours = (source: string, importer: string | undefined): string | null => {
        const at = forward(resolve(importer === undefined ? application : `${forward(importer)}/..`, source)).replace(/\.(ts|tsx)$/u, '');

        return artifacts[`${at}.ts`] !== undefined ? `${at}.ts` : shelved().byModule.get(at) ?? null;
    };

    // The dependency scanner is the one caller for which an ordinary id is wrong.
    //
    // Vite scans the entry before it serves any module, to find the packages to pre-bundle. The
    // scanner runs on esbuild, and esbuild reads the text of a module from the disk: it calls plugins
    // for the location of a module and never for its text. A module that exists only because this
    // plugin serves it is a path that esbuild opens and does not find, and the scan fails at the first
    // one. Measured with no generated files: `ENOENT ... application\routes.ts`, a page of errors
    // and no pre-bundling. Nobody had seen the failure, because a file that a previous bind wrote
    // was always on the disk.
    //
    // Vite already has a rule for this case: the scanner skips every id that contains `\0`, the
    // conventional mark of a virtual module. The ids of this plugin do not have the mark, for the
    // reason given above: the mark would disable JSX and TypeScript. They get the mark only here,
    // where the request is "which modules does this import" and not "compile this". For a module
    // that is not on the disk, the correct result is that the scanner does not open it.
    const asked = (source: string, importer: string | undefined, scanning: boolean): string | null => {
        const id = ours(source, importer);

        return id === null || !scanning ? id : `\0${id}`;
    };

    // A new file changes a module, and vite cannot detect that alone. A chapter is not a dependency of
    // the book module that imports it until the chapter exists, so the graph that vite uses to decide
    // what to reload does not contain the new file.
    //
    // The module that changed is the module of the book that contains the new file, and in some cases
    // also the list of books and the route table. The plugin requests them by id and reloads them if
    // the browser has loaded them. A module that no client has loaded needs no reload.
    //
    // The list and the table are reloaded only when the set of books changed, and this is required
    // for correctness. Neither accepts its own hot update, because they are generated lists and not
    // components. Reloading one propagates to the entry, which has no importer, and vite reloads the
    // page. Measured 2026-09-19: adding a chapter reloaded the whole page for a list in which no
    // character had changed. A new chapter changes the module of one book. A new book changes all
    // three modules, and in that case a page reload is correct.
    //
    // The plugin calls `reloadModule` and not `invalidateModule`. `invalidateModule` marks a module
    // stale and waits for the next request, and no request comes for a generated module.
    // `reloadModule` also sends the update, which is the purpose of this hook.
    const sameBooks = (was: Library | undefined, now: Library): boolean =>
        was !== undefined && was.books.length === now.books.length && was.books.every((book, at) => book.folder === now.books[at].folder);
    const told = async (server: ViteDevServer, path: string): Promise<void> => {
        const at = forward(path);
        const was = shelf?.of;
        const mine = shelved();
        const ids: string[] = [];
        if (!sameBooks(was, mine.of)) ids.push(`${application}/books.ts`, `${application}/routes.ts`);
        for (const [id, book] of mine.books) if (at.startsWith(`${forward(book.path)}/`)) ids.push(id);
        for (const id of ids) {
            const module = server.moduleGraph.getModuleById(id);
            if (module != null) await server.reloadModule(module);
        }
    };

    return {
        name: 'binding:assembly',
        enforce: 'pre',
        configureServer(server) {
            server.watcher.add(library);
            for (const event of ['add', 'unlink', 'addDir', 'unlinkDir'] as const)
                server.watcher.on(event, (path: string) => {
                    if (!read(path)) return;
                    void told(server, path);
                });
        },
        // The options have the shape that rollup declares and one more field, and the type is written
        // out here and not asserted. `scan` is an addition of vite and is not in the type of rollup.
        // Writing the whole shape, every field that rollup declares and the one that vite adds, lets the
        // code read the flag without a cast.
        resolveId(source: string, importer: string | undefined, options: { attributes: Record<string, string>; custom?: unknown; ssr?: boolean; isEntry: boolean; scan?: boolean }) {
            return asked(source, importer, options.scan === true);
        },
        load(id: string) {
            const artifact = artifacts[id];
            if (artifact !== undefined) return artifact();
            const book = shelved().books.get(id);

            return book === undefined ? null : assembledBook(book);
        },
    };
};
