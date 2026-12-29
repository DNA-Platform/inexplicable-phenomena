import { readFileSync } from 'node:fs';
import type { Plugin } from 'vite';
import type { Configuration } from '../configuration/configuration';
import { around, type Library } from './library';
import { reads, walk } from './walk';
import { catalogue, directory, type Catalogue, type Directory, type Places } from '../catalogue/catalogue';

// The current state of the library, for a compiler that keeps running while a person writes. There is
// one inventory, and every plugin reads it. The inventory is taken at the first request, reused while
// no file changes, and taken again when the watcher reports that a file was added, removed or changed.
// The new inventory is a NEW object, so code that has a map built from the inventory can compare
// identity.
//
// `inventory/retaken.ts` is a proxy name. Doug has not approved it.
export type Inventory = {
    library(): Library;
    catalogue(): Catalogue;
    // The directory of places, which is all that a reference and a route need. The catalogue computes
    // it in this inventory, and the inventory below receives it from the parent.
    directory(): Directory;
    again(): void;
};

export const retaking = (binding: string, chosen: Configuration): Inventory => {
    const root = around(binding).library;
    let found: Library | undefined;
    let held: Catalogue | undefined;

    const library = (): Library => (found ??= walk(root, chosen));
    const catalogued = (): Catalogue => (held ??= catalogue(library(), chosen));

    return {
        library,
        catalogue: catalogued,
        directory: catalogued,
        again: (): void => { found = undefined; held = undefined; },
    };
};

// The inventory of a child of a bind. It reads the places from the file that its parent wrote and
// never reads the whole library again. Sprint 112, D1. It has no catalogue: the parent validates the
// library in its catalogue phase before any child starts, so a child is configured without the
// plugin that validates the library, and a request for a catalogue from this inventory throws an
// error that names the mistake. No file changes while a child runs, so the inventory is never
// taken again. `handed` is a proxy name.
export const handed = (binding: string, chosen: Configuration, file: string): Inventory => {
    const root = around(binding).library;
    let found: Library | undefined;
    let read: Directory | undefined;

    return {
        library: (): Library => (found ??= walk(root, chosen)),
        catalogue: (): Catalogue => { throw new Error('a child of a bind holds no catalogue: its parent held the library and handed it where everything stands'); },
        directory: (): Directory => (read ??= directory(JSON.parse(readFileSync(file, 'utf8')) as Places)),
        again: (): void => {},
    };
};

// The watcher that keeps the inventory current. Vite watches its root, and the root is the binding.
// The library is above the binding, and a watcher that is not extended does not see a new chapter,
// so the library is added to the watcher. The watcher reacts only to the paths that the walk reads:
// pages and modules are written to the face and the binding, and a watcher that took the inventory
// again for every written file would never stop.
export const retakes = (binding: string, chosen: Configuration, held: Inventory): Plugin => {
    const { library } = around(binding);
    const read = reads(library, chosen);

    return {
        name: 'binding:inventory',
        enforce: 'pre',
        configureServer(server) {
            server.watcher.add(library);
            for (const event of ['add', 'unlink', 'change', 'addDir', 'unlinkDir'] as const)
                server.watcher.on(event, (path: string) => {
                    if (!read(path)) return;
                    held.again();
                });
        },
    };
};
