import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import type { Book, Library } from '../inventory/library';

// The record of a book that passed its specification. Loading a book is the expensive operation of
// the binder, measured 2026-09-15 at seconds for each book. A book that passed is therefore recorded
// beside the manifest with the digest of its inputs, and the next build loads the book again only
// when the digest changes. The record stores no value that a loaded book returns about itself: a
// name, a title and an author come from the source, which the catalogue reads without loading a book.
export type Entry = {
    folder: string;
    digest: string;
    walked: number;
    // The digest at which each file of tests last passed, by the name of the file.
    passed?: Record<string, string>;
};

export type Graph = { books: Entry[] };

const empty = (): Graph => ({ books: [] });

const bytes = (file: string): Buffer | string => (existsSync(file) ? readFileSync(file) : 'gone');

// The code that a book can import: a file beside a chapter whose type is code. The file is never
// parsed for the notation, because a resource is never interpreted (B39). It is hashed, because the
// file of a book imports the manual of its library, and the code of the manual is a resource of the
// chapters of the manual.
const codeTypes = ['.ts', '.tsx', '.js', '.mjs'];

const resourceFiles = (book: Book): string[] =>
    [...book.resources.values()].flat().map(resource => join(book.path, resource.file));

// The imports of a file, as Vite reads them: every source that an import or an export-from names, in
// the order of the file, except a type-only import, which the compiler erases and no page loads. Each
// file is read once and the result is cached for the bind, because a thousand books import the same
// few hundred files.
const sourcePattern = /^\s*(?:import(?!\s+type\b)|export(?!\s+type\b))\b[^'"]*?from\s*['"]([^'"]+)['"]|^\s*import\s*['"]([^'"]+)['"]/gmu;

// The stamp of a file: its path with its modification time and size. A cached result for a file is
// valid only while the stamp is the same, so a process that runs across a change reads the file again.
const stamped = (file: string): string => {
    if (!existsSync(file)) return `${file}:gone`;
    const stat = statSync(file);
    return `${file}:${stat.mtimeMs}:${stat.size}`;
};

const importsOf = new Map<string, string[]>();
export const imports = (file: string): string[] => {
    const key = stamped(file);
    const known = importsOf.get(key);
    if (known !== undefined) return known;
    const text = existsSync(file) ? readFileSync(file, 'utf8') : '';
    const found = [...text.matchAll(sourcePattern)].map(match => match[1] ?? match[2]).filter((source): source is string => source !== undefined);
    importsOf.set(key, found);
    return found;
};

// Resolves a relative source to its file: the path as written when that file exists, and otherwise
// the path with each code extension, as Vite tries them. A bare source is a package and resolves to
// no file here, because the packages are hashed with the fixed inputs.
const isFile = (at: string): boolean => existsSync(at) && statSync(at).isFile();
const resolved = (from: string, source: string): string | undefined => {
    if (!source.startsWith('.')) return undefined;
    const at = resolve(dirname(from), source);
    if (isFile(at)) return at;
    return codeTypes.map(type => at + type).find(isFile);
};

// The closure of the imports of a file, including the file itself, memoized for each file during the
// bind. Sprint 117, D1, on Doug's "You can't edit anything on the pages without a 40 minute run?": since
// Sprint 109 the digest of a book had included one hash of every code file in the library, so any change
// to a type made every book stale. The digest now includes only the files that the files of the book
// import, directly or indirectly, so a change makes stale only the books that import the changed file.
const closures = new Map<string, Set<string>>();
export const closure = (file: string): Set<string> => {
    const key = stamped(file);
    const known = closures.get(key);
    if (known !== undefined) return known;
    const reached = new Set<string>([file]);
    closures.set(key, reached);
    for (const source of imports(file)) {
        const next = resolved(file, source);
        if (next === undefined) continue;
        for (const one of closure(next)) reached.add(one);
    }
    return reached;
};

const digests = new Map<string, string>();
const digestOf = (file: string): string => {
    const key = stamped(file);
    const known = digests.get(key);
    if (known !== undefined) return known;
    const digest = createHash('sha256').update(bytes(file)).digest('hex').slice(0, 16);
    digests.set(key, digest);
    return digest;
};

const hashed = (files: Iterable<string>, fixed: string[]): string => {
    const hash = createHash('sha256');
    for (const file of [...files].sort()) hash.update(file).update(digestOf(file));
    for (const one of fixed) hash.update(one);

    return hash.digest('hex').slice(0, 16);
};

export const graph = {
    at: (binding: string): string => join(binding, '.graph.json'),
    // The empty graph, from which a bind that runs with `fresh` starts. Sprint 110.
    empty,

    read(binding: string): Graph {
        const at = graph.at(binding);
        if (!existsSync(at)) return empty();
        try {
            return { ...empty(), ...(JSON.parse(readFileSync(at, 'utf8')) as Partial<Graph>) };
        } catch {
            return empty();
        }
    },

    write(binding: string, held: Graph): Graph {
        const current: Graph = { books: [...held.books].sort((one, two) => one.folder.localeCompare(two.folder)) };
        writeFileSync(graph.at(binding), JSON.stringify(current, null, 2) + '\n', 'utf8');

        return current;
    },

    // The inputs of a book as bytes: its book file, which the inventory does not list as a chapter and
    // in which a book extends its manual; its chapters; the files beside its chapters; every file that
    // its code imports, directly or indirectly (the cover of another book, the manual of its library,
    // the imports of the manual); and the inputs that the caller names as fixed, which are the packages
    // that the book depends on. A book whose digest is unchanged is not read again. Delete
    // `.graph.json` to read every book again. A caller can name files of the book that count by their
    // names and not by their contents.
    digest(book: Book, fixed: string[], named: string[] = []): string {
        const own = [join(book.path, '.book.tsx'), ...book.files.map(name => join(book.path, name)), ...resourceFiles(book)].filter(file => !named.includes(file));
        const reached = new Set<string>(own);
        for (const file of own)
            if (codeTypes.some(type => file.endsWith(type)))
                for (const one of closure(file)) reached.add(one);

        return hashed(reached, [...fixed, ...named]);
    },

    // The inputs of one file as bytes: the file, every file that it imports, directly or indirectly, and
    // the inputs that the caller names as fixed.
    fileDigest: (file: string, fixed: string[]): string => hashed(closure(file), fixed),
};

// The number of files that the books depend on, for a caller that reports the count: the union of the
// closures of every book file, each read once, so that a bind can report the number of files in the
// code of a library. No digest uses this value since Sprint 117, because the digest of a book
// includes its own imports.
export const reach = (found: Library): number => {
    const all = new Set<string>();
    for (const book of found.books)
        for (const one of closure(join(book.path, '.book.tsx'))) all.add(one);
    return all.size;
};
