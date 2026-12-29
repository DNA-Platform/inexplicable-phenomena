import { existsSync, readdirSync, realpathSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { configure, type Configuration } from '../configuration/configuration';
import type { Accompanying, Clashing } from './filenames';

// The layout of the folders: a library contains books; the host of the library contains the binding;
// the binding compiles the library into its face; the files that the binder generates for itself are
// written into the binding and never into the library. The layout is defined once here, in both
// directions, so that no other file computes a parent folder by hand.
//
// The host is found and not named. A library gives the host any name that sorts it where the owner of
// the library wants it: `.public`, or `...public` to sort above books whose names start with dots. The
// only property that identifies a host is that it contains the binding. `.public` is the name given to
// the host of a library that has none yet, and this file is the only place that has the name.
//
// The face is the host until `.pubconfig` names a compilation folder, on Doug's "so that .public can
// also be a book", 2026-12-14. After that, the host is a folder of the library like any other.
export const isHost = (folder: string): boolean => existsSync(join(folder, '.binding'));
export const hostOf = (library: string): string =>
    join(library, readdirSync(library, { withFileTypes: true })
        .find(entry => entry.isDirectory() && isHost(join(library, entry.name)))?.name ?? '.public');
export const bindingOf = (library: string): string => join(hostOf(library), '.binding');
export const faceOf = (library: string, host: string, chosen: Configuration): string =>
    chosen.compilation.folder === undefined ? host : resolve(library, chosen.compilation.folder);
export const around = (binding: string): { binding: string; host: string; face: string; library: string } => {
    const host = resolve(binding, '..');
    const library = resolve(host, '..');
    const face = faceOf(library, host, configure(binding));
    if (keyOf(face) === keyOf(binding) || keyOf(face).startsWith(`${keyOf(binding)}${sep}`))
        throw new Error(`.pubconfig compilation: ${face} is the binding itself, by another spelling, and a bind would write over the binder`);
    return { binding, host, face, library };
};

// A path as the disk resolves it. Windows and macOS ignore case, and Windows also accepts a short name, so
// two spellings can name one folder. A key is the path that the disk returns, in lower case where the disk
// ignores case, and two paths are one folder when their keys are equal. Found in review on 2026-12-14: a
// face spelled in another case was treated as a moved face, and the live site was removed from the folder
// in which it had been written.
const folds = process.platform === 'win32' || process.platform === 'darwin';
export const fold = (path: string): string => (folds ? path.toLowerCase() : path);
export const keyOf = (path: string): string => {
    const at = resolve(path);
    return fold(existsSync(at) ? realpathSync.native(at) : at);
};

export type Book = {
    folder: string;
    path: string;
    files: string[];
    // The files beside each chapter, and the files that are beside no chapter. Both come from the one
    // read of the folder that also ordered the chapters, so the binder does not read the directory of
    // a book a second time.
    resources: Map<string, Accompanying[]>;
    unaccounted: string[];
    clashing: Clashing[];
    module: string;
};

export type Library = {
    root: string;
    books: Book[];
};

export type Diagnostic = {
    at: string;
    file: string;
    says: string;
    // The fault, named in the terms of the library. Doug, 2026-09-18: "you have to map them to
    // errors in the semantics of the actual framework — duplicate title, missing this, no catalogue
    // for this." A person who debugs a cover works with a book and not with a graph, and a fault named
    // `half-claim` or `unwhole edge` describes the data structure of the compiler and not their
    // library.
    //
    // The fault is in the position of the error code of a compiler, so the problem matcher of an editor
    // reads it, and a person who scans a list of failures sees the kind of fault before the sentence.
    fault?: string;
};

// A failure in the format of a compiler error, `file(line,col): error TAG: message`, which the problem
// matcher of an editor reads. An invalid book is therefore marked in the editor under its file, as a
// type error is.
export const problem = (one: Diagnostic): string => `${one.file}(1,1): error ${one.fault ?? 'SPEC'}: ${one.at} — ${one.says}`;
