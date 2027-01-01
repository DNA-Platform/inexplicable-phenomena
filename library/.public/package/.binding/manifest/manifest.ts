import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The record of a rendered page, so that the next bind can reuse the page: the book of the page, the
// digest of that book when the page was rendered, the digest of the addresses that the page refers
// to, the sheet that it links, and its markup, stored beside the binding under `.pages/`. A page
// whose book and references are unchanged is not rendered again. It is written again onto the new
// shell from its stored markup. Sprint 109, D11.
export type Page = {
    folder: string;
    digest: string;
    references: string;
    binder: string;
    sheet: string;
    markup: string;
};

// The record of the bundle, stored for each book since 2026-10-19: for the chunk of a book, the entry that
// its page loads, every file that the chunk needs, and the packages that it imports by a bare name; the
// shared entries, one for each bare name, which the import map of the shell resolves; and the app, with
// the page that Vite wrote for it, into which the import map is inserted. A chunk whose book has an
// unchanged digest is not built again.
export type Chunk = {
    digest: string;
    entry: string;
    files: string[];
    bindings: Record<string, string[]>;
};

export type Shared = {
    digest: string;
    map: Record<string, string>;
    files: string[];
};

export type App = {
    digest: string;
    files: string[];
    bindings: Record<string, string[]>;
    shell: string;
};

export type Manifest = {
    assembled: string[];
    written: string[];
    rendered: string[];
    bundled: string[];
    // The files that a bind writes to the face in addition to its pages and its bundle: the sheets that
    // its pages link and the files copied beside the pages of a book. They were not recorded until
    // 2026-12-14, so they were never removed.
    placed: string[];
    // The face to which these records were written, relative to the root of the library, so that a bind
    // whose face has moved can find the previous site. A record with no face was written when the face
    // was the host.
    face?: string;
    pages: Record<string, Page>;
    chunks: Record<string, Chunk>;
    shared?: Shared;
    app?: App;
    // The books that have tests and that did not pass them as they are now. A bind runs no tests unless it
    // is asked to, so it records the books that it leaves untested, and the deployment refuses a site whose
    // record names one. Doug, 2027-01-01: "I don't believe tests need to necessarily be run on bind."
    untested?: string[];
};

const empty = (): Manifest => ({ assembled: [], written: [], rendered: [], bundled: [], placed: [], pages: {}, chunks: {} });

export const manifest = {
    at: (binding: string): string => join(binding, '.manifest.json'),
    // The empty manifest, from which a bind that runs with `fresh` starts. Sprint 110.
    empty,

    read(binding: string): Manifest {
        const at = manifest.at(binding);
        if (!existsSync(at)) return empty();
        try {
            return { ...empty(), ...(JSON.parse(readFileSync(at, 'utf8')) as Partial<Manifest>) };
        } catch {
            return empty();
        }
    },

    write(binding: string, parts: Manifest): Manifest {
        const current: Manifest = { ...parts };
        writeFileSync(manifest.at(binding), JSON.stringify(current, null, 2) + '\n', 'utf8');
        return current;
    },
};
