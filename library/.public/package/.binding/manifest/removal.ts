import { existsSync, rmSync, rmdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fold } from '../inventory/library';
import type { Manifest } from './manifest';

// Removes the folder that contained a removed file. A page is written under its address, so a book
// whose name changed leaves the folder of its old name, and an empty folder in a published face is an
// address with no page. The loop goes up the parents and stops at the first folder that is not empty.
const emptied = (root: string, path: string): void => {
    for (let at = dirname(join(root, path)); at !== root && at.startsWith(root); at = dirname(at))
        try { rmdirSync(at); } catch { return; }
};

// Returns only the files that existed before and are no longer written, compared as the disk compares paths:
// a book renamed only in case is the same folder, and the file that the bind wrote under the new spelling
// is the file that the old record names.
const removed = (root: string, before: string[], after: string[], spared: (path: string) => boolean = () => false): string[] => {
    const kept = new Set(after.map(fold));
    const gone = [...new Set(before)].filter(path => !kept.has(fold(path)) && !spared(path) && existsSync(join(root, path)));
    for (const path of gone) rmSync(join(root, path), { force: true });
    for (const path of gone) emptied(root, path);

    return gone;
};

// The files that the binder writes for itself are recorded relative to the host, because they are in
// the binding, and the files that it writes for a reader are recorded relative to the face. The host
// and the face are one folder until `.pubconfig` names a compilation folder, and each file is removed
// from the folder against which it was recorded.
export const removal = (host: string, face: string, previous: Manifest, current: Manifest): string[] => [
    ...removed(host, [...previous.assembled, ...previous.written], [...current.assembled, ...current.written]),
    ...removed(face, read(previous), read(current)),
];

// The files written for a reader: the pages, the bundle, and the files placed beside them, with the sheets that
// the pages link, which a record written before `placed` existed named only in its pages.
// The list includes the page of the app, which the bundle writes at the top of the face, and which is the
// landing page of a library with no root.
const read = (one: Manifest): string[] => [...new Set([...one.rendered, ...one.bundled, ...one.placed, ...Object.values(one.pages).map(page => page.sheet), ...(one.app === undefined ? [] : ['index.html'])])];

// The whole site that a bind wrote to a face that it no longer writes to. The site is removed from that folder
// before the library is walked, because when a face moves out of a host, the host is walked, and its old pages
// would be read as files of the library. Only the files that the record names are removed.
// A file that now belongs to a book is spared, although the record names it: a book that was moved into the
// old face keeps its pictures, whose copies were at the same paths.
export const departed = (face: string, previous: Manifest, spared: (path: string) => boolean): string[] => removed(face, read(previous), [], spared);
