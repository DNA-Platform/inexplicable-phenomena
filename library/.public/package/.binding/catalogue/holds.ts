import type { Plugin } from 'vite';
import { problem, type Diagnostic, type Library } from '../inventory/library';
import { dotChapters } from '../inventory/filenames';
import type { Inventory } from '../inventory/retaken';
import type { Catalogue } from './catalogue';
import { wellformed } from './wellformed';

// Checks whether the library is valid. Both halves of the compiler call this one function.
//
// `catalogue/holds.ts` is a proxy name. Doug has not approved it.
//
// Doug, 2026-09-18: "We want compiler errors if this thing fails. I want to see them as errors
// preventing a compilation." An invalid library is not served with a printed warning. The
// compilation fails.
//
// The order of the checks is part of the rule, so the order is defined here. The shape is checked
// before the references, because otherwise a book whose subject names nothing is reported twice:
// as a library that does not close, and as a name that the catalogue cannot find. The second
// report is a symptom of the first. The order was written inside the task of the binder, and the
// plugin below needed it too. A rule that is defined in two places can differ between them.
export const holds = (found: Library, held: Catalogue): Diagnostic[] => {
    // The shape first, the addresses second. Otherwise a book whose catalogue names nothing is
    // reported twice: as an invalid library, and as a name that the catalogue cannot find. The second
    // report is a symptom of the first.
    const shape = wellformed(held.structure, held.chosen);
    if (shape.length > 0) return shape;

    // Every name that the prose uses resolves to an address. `wellformed` checks whether the library
    // is a library, and this loop checks whether every page can be built from it.
    const wrong: Diagnostic[] = [];
    for (const key of held.keys()) if (held.where(key) === undefined) wrong.push({ at: found.root, file: found.root, says: `"${key}" is in the catalogue and stands at no address` });

    return wrong;
};

// The same check while a person is typing. It runs on the inventory that `inventory/retaken.ts`
// updates, so a transform after a save pays for the update and a transform with no save before it
// pays nothing.
//
// It throws from `transform`, which stops the compilation: vite shows a thrown transform error as
// the overlay, on the dot-chapter that the author saved.
export const holding = (held: Inventory): Plugin => {
    const asked = (): Diagnostic[] => holds(held.library(), held.catalogue());

    const stops = (wrong: Diagnostic[]): void => {
        if (wrong.length === 0) return;
        throw new Error(`the library does not hold together\n${wrong.map(one => problem(one)).join('\n')}`);
    };

    return {
        name: 'binding:holds',
        enforce: 'pre',
        // Before any compilation, which covers the bundle and the first load of the dev server. A library
        // that is already invalid produces no page.
        buildStart() {
            stops(asked());
        },
        transform(code: string, id: string) {
            const file = id.split('?')[0];
            if (!dotChapters.some(chapter => file.endsWith(chapter))) return null;
            stops(asked());

            return null;
        },
    };
};
