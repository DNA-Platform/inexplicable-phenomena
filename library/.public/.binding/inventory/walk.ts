import { readdirSync } from 'node:fs';
import { basename, isAbsolute, join, relative, resolve } from 'node:path';
import type { Configuration } from '../configuration/configuration';
import { excluded } from '../configuration/exclude';
import { isBook, book } from './books';
import { faceOf, fold, hostOf, isHost, type Book, type Library } from './library';

// The walk finds every book in the library, at every depth. It never enters three kinds of folder: a
// folder whose name is excluded, by the fixed set `never` or by an addition in `.pubconfig`; the face,
// which is the folder that a library is compiled TO and is not part of the library; and any other
// folder that contains a binding or has the NAME of the host of the library, so that a folder with
// that name can be a utility folder at any depth. The host itself is skipped while it is the face.
// After `.pubconfig` compiles the library to another folder, the host is walked like any other
// folder, and it is a book if it has a .book.tsx.
//
// A folder that is not a book is still walked. Only a folder with a .book.tsx is a book. Every other
// folder is organizational, and the walk continues below it, so a library can group its books in any
// way. The walk also continues below a BOOK, because a book inside a book is a separate book with
// its own route. The root of a library is never a book: a .book.tsx there is a base that the books
// of the library extend, and a library does not need one.
type Standing = { host: string; face: string; name: string };

const skipped = (path: string, name: string, standing: Standing): boolean => {
    const at = fold(path);
    if (at === standing.face) return true;
    if (at === standing.host) return false;
    return fold(name) === standing.name || isHost(path);
};

const beneath = (library: string, at: string, chosen: Configuration, standing: Standing, found: Book[]): void => {
    for (const entry of readdirSync(at === '' ? library : join(library, at), { withFileTypes: true }).sort((one, two) => one.name.localeCompare(two.name))) {
        if (!entry.isDirectory() || excluded(entry.name, chosen)) continue;
        const folder = at === '' ? entry.name : `${at}/${entry.name}`;
        const path = join(library, folder);
        if (skipped(path, entry.name, standing)) continue;
        if (isBook(path)) found.push(book(library, folder));
        beneath(library, folder, chosen, standing, found);
    }
};

const standingOf = (library: string, chosen: Configuration): Standing => {
    const host = hostOf(library);
    return { host: fold(resolve(host)), face: fold(resolve(faceOf(library, host, chosen))), name: fold(basename(host)) };
};

export const walk = (library: string, chosen: Configuration): Library => {
    const books: Book[] = [];
    beneath(library, '', chosen, standingOf(library, chosen), books);

    return { root: library, books };
};

// Checks whether the walk reads a path: the walk enters every folder from the library down to the path.
// The watchers call this, so they react to the files of the inventory and not to files that the binder
// writes or that belong to another binder. This matters when the host is a book with a package beside
// its chapters. A binding that is added or removed is read, although no file under it is: the change
// makes its parent folder a host that the walk skips, or a folder that the walk enters again.
export const reads = (library: string, chosen: Configuration): ((path: string) => boolean) => {
    const standing = standingOf(library, chosen);
    return (path: string): boolean => {
        const route = relative(library, path);
        if (route === '' || /^\.\.([\\/]|$)/u.test(route) || isAbsolute(route)) return false;
        const parts = route.split(/[\\/]/u);
        let at = library;
        for (const part of fold(parts[parts.length - 1]) === '.binding' ? parts.slice(0, -2) : parts) {
            at = join(at, part);
            if (excluded(part, chosen) || skipped(at, part, standing)) return false;
        }
        return true;
    };
};
