import { existsSync, readdirSync, realpathSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { configure, type Configuration } from '../configuration/configuration';
import type { Accompanying, Clashing } from './filenames';

// THE GEOMETRY: a library holds books; its host holds the binding; the binding compiles the library
// into its face; what the binder generates for itself compiles inward, into the binding, never into
// the library. Said once, in both directions, so nothing else counts folders upward by hand.
//
// THE HOST IS FOUND, NOT NAMED. A library calls it whatever puts it where its keeper wants it,
// `.public`, or `...public` to sit above books that open with dots of their own, so the only thing
// that identifies one is that it holds the binding. `.public` is what a library with no host yet
// would be given, and it is the only place that name is written.
//
// THE FACE IS THE HOST until `.pubconfig` names a compilation folder, on Doug's "so that .public can
// also be a book", 2026-12-14; from then on the host is a folder of the library like any other.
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

// A PATH AS THE DISK READS IT. Windows and macOS fold case, and Windows answers to a short name too, so two
// spellings can be one folder: a key is the path the disk would give back, folded where the disk folds, and
// two paths are one folder when their keys are equal. Found by review on 2026-12-14, where a face spelled
// in another case was taken for a moved one and the live site removed from the folder it was written to.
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
    // WHAT STANDS BESIDE EACH CHAPTER, and what stands beside nothing. Both come from the single
    // reading of the folder that also ordered the chapters, so the binder never asks a book's
    // directory a second question it already has the answer to.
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
    // WHAT IS WRONG, NAMED IN THE LIBRARY'S OWN WORDS. Doug, 2026-09-18: "you have to map them to
    // errors in the semantics of the actual framework — duplicate title, missing this, no catalogue
    // for this." A reader debugging a cover is holding a book, not a graph, and a fault called
    // `half-claim` or `unwhole edge` tells them about the compiler's data structure instead of
    // about their library.
    //
    // IT STANDS WHERE A COMPILER PUTS ITS ERROR CODE, so an editor's problem matcher reads it and a
    // person scanning a list of failures sees the KIND before the sentence.
    fault?: string;
};

// FAILURES IN THE COMPILER'S OWN SHAPE — `file(line,col): error TAG: message` — which is what an
// editor's problem matcher reads, so a book that does not hold turns a line red under the file it
// came from, the way a type error does.
export const problem = (one: Diagnostic): string => `${one.file}(1,1): error ${one.fault ?? 'SPEC'}: ${one.at} — ${one.says}`;
