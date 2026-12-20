import { existsSync, rmSync, rmdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fold } from '../inventory/library';
import type { Manifest } from './manifest';

// AND THE FOLDER IT STOOD IN. A page is written under its address, so a book that changed name
// leaves the folder of its old one behind, and an empty folder in a published face is an address
// that answers nothing. The walk upward stops at the first folder still holding something.
const emptied = (root: string, path: string): void => {
    for (let at = dirname(join(root, path)); at !== root && at.startsWith(root); at = dirname(at))
        try { rmdirSync(at); } catch { return; }
};

// ONLY WHAT STOOD AND IS NO LONGER WRITTEN, compared as the disk compares: a book renamed only in case is the
// same folder, and the file the bind just wrote under the new spelling is the one the old record names.
const removed = (root: string, before: string[], after: string[], spared: (path: string) => boolean = () => false): string[] => {
    const kept = new Set(after.map(fold));
    const gone = [...new Set(before)].filter(path => !kept.has(fold(path)) && !spared(path) && existsSync(join(root, path)));
    for (const path of gone) rmSync(join(root, path), { force: true });
    for (const path of gone) emptied(root, path);

    return gone;
};

// WHAT THE BINDER WRITES FOR ITSELF is recorded from the host, since it stands in the binding, and
// WHAT IT WRITES FOR A READER from the face. The two are one folder until `.pubconfig` names a
// compilation folder, and each is removed from where it was recorded.
export const removal = (host: string, face: string, previous: Manifest, current: Manifest): string[] => [
    ...removed(host, [...previous.assembled, ...previous.written], [...current.assembled, ...current.written]),
    ...removed(face, read(previous), read(current)),
];

// WHAT A READER WAS GIVEN: the pages, the bundle, and what was placed beside them, with the sheets the pages
// link, which a record written before `placed` named only on its pages.
// AND THE APP'S OWN PAGE, which the bundle writes at the top of the face, and which a library with no root keeps
// as its landing page.
const read = (one: Manifest): string[] => [...new Set([...one.rendered, ...one.bundled, ...one.placed, ...Object.values(one.pages).map(page => page.sheet), ...(one.app === undefined ? [] : ['index.html'])])];

// AND THE WHOLE SITE A BIND LEFT IN A FACE IT NO LONGER WRITES TO, removed from where it was written before the
// library is walked, since a face that moved out of a host leaves that host walked and its pages read as the
// library's. Only what the record names is touched.
// A FILE A BOOK NOW HOLDS IS SPARED, though the record names it: a book moved into the face it left keeps its
// pictures, whose copies stood at the same paths.
export const departed = (face: string, previous: Manifest, spared: (path: string) => boolean): string[] => removed(face, read(previous), [], spared);
