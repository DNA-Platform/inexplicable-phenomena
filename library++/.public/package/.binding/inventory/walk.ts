import { readdirSync } from 'node:fs';
import { basename, isAbsolute, join, relative, resolve } from 'node:path';
import type { Configuration } from '../configuration/configuration';
import { excluded } from '../configuration/exclude';
import { isBook, book } from './books';
import { faceOf, fold, hostOf, isHost, type Book, type Library } from './library';

// EVERY BOOK IN THE LIBRARY, AT EVERY DEPTH, AND THREE THINGS THE WALK NEVER ENTERS: a folder whose
// name is excluded, the never-set and whatever `.pubconfig` adds; the face, which is where a library
// is compiled TO rather than part of what it holds; and any other folder that holds a binding or
// carries the NAME of the library's own host, so that name is a good utility folder anywhere beneath.
// The host itself is skipped while it is the face, and walked like any other folder, a book if it
// carries one, once `.pubconfig` compiles the library elsewhere.
//
// A FOLDER NEED NOT BE A BOOK TO BE WALKED THROUGH. Only a folder carrying .book.tsx is a book;
// every other folder is organizational and the walk goes on beneath it, so books may be grouped
// however their library likes. And the walk goes on beneath a BOOK too, because a book inside a
// book is a book of its own and keeps its own route. A library's root is never a book: a .book.tsx
// standing there is a base its books are written with, and a library need not have one.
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

// WHETHER THE WALK READS WHAT STANDS AT A PATH: every folder from the library down to it is one the walk
// enters. The watchers ask this, so they answer for what the inventory holds, and for nothing the binder
// writes or another binder keeps, which matters once the host is a book with a package beside its chapters.
// A BINDING ARRIVING OR LEAVING is read, though nothing beneath it is: it turns the folder it stands in into a
// host the walk skips, or back into a folder it walks.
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
