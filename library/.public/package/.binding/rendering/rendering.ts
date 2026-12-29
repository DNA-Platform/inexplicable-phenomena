import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Configuration } from '../configuration/configuration';
import type { Page } from '../manifest/manifest';
import { around } from '../inventory/library';
import { atOnce, lastLine, opened } from '../children';

// A template is an input and a page is an output, and they were the same file. The bundle wrote the
// shell to the index.html of the face, and the page of the root book is written there too. Every
// page rendered after the root was therefore built from the page of the root, and the injection did
// not replace its content, because the injection matches an empty `<div id="root"></div>` and none
// remained. Measured 2026-09-15: five books, four identical pages, none with its own book. The shell
// is now a separate file beside the binding, and every child reads it. Since 2026-10-19 the bundle
// writes it there, with the import map before the script of the app, and reuses it when no part of
// the app changed.
export const shellOf = (binding: string): string => join(binding, '.shell.html');

// The page at `/`, which is not a book. The address of every book comes from its own name, including
// the root book, so no book is at `/` because a configuration file names it, and `/` remains the
// address at which a reader arrives. Doug, 2026-09-18: "We can have the default point there", and
// then "that better work right in all cases".
//
// Because it has to work in all cases, the page at `/` is a redirect and not a copy. Writing the
// page of the root book here too would give one book two addresses, which is the collision that a
// catalogue exists to prevent. A redirect has one canonical page and one link to it, and it works
// on a static host with no server: the refresh redirects a reader who has script, the canonical
// link serves a reader who does not, and the anchor serves any client that reads neither.
const landing = (address: string, title: string): string => [
    '<!doctype html>',
    '<html lang="en">',
    '  <head>',
    '    <meta charset="UTF-8" />',
    `    <meta http-equiv="refresh" content="0; url=${address}" />`,
    `    <link rel="canonical" href="${address}" />`,
    `    <title>${title}</title>`,
    '  </head>',
    `  <body><a href="${address}">${title}</a></body>`,
    '</html>',
    '',
].join('\n');

// The data that a child returns for each page that it rendered: the path of the page in the face, the
// markup of the page, stored under `.pages/`, and the sheet that the page links. The manifest stores
// these three so that the page need not be rendered again.
export type Drawn = { address: string; page: string; markup: string; sheet: string };

// A page to render, with the size in bytes of the source of its book, which the budget of a child counts.
export type Drawing = { address: string; bytes: number };

// A page to reuse: its address and the record of it from the previous bind.
export type Kept = { address: string; kept: Page };

// The work of a child, written to a file beside the binding, because a thousand reused pages do not fit
// in an argument list: the pages to render, and the pages to write again from their stored markup.
// Every order is in one file, written before any child starts, and each child receives the index of
// its own order. The children run at the same time, so a file that each child rewrote would be read
// by the wrong child.
export type Order = { draw: string[]; keep: Kept[] };
// The page after which the child used the most memory, with its resident set in megabytes at that point, so
// that the render can name that page and a person can set the budget from the measurement. Sprint 118, U5,
// on Doug's "Heuristics are bad".
export type Heaviest = { address: string; rss: number };
export type Done = { drawn: Drawn[]; kept: string[]; heaviest?: Heaviest };
// The cost: the peak resident set of the child in megabytes, which the child prints in its last line.
type Answered = Done & { peak: number };
export const orderOf = (binding: string): string => join(binding, '.render.json');

// The pages that one child renders, by the budget: pages are taken in order until the source of their
// books would exceed the budget, and a book that is larger than the budget is a batch of its own. One
// child rendered every page until 2026-10-14, when one project of twenty conversations exhausted a 4 GB
// heap. A child retains every chemical that it creates, as a specifying child does, so its memory is
// bounded by its input.
const batched = (drawings: Drawing[], budget: number): Drawing[][] => {
    const batches: Drawing[][] = [];
    let batch: Drawing[] = [];
    let spent = 0;
    for (const drawing of drawings) {
        if (batch.length > 0 && spent + drawing.bytes > budget) {
            batches.push(batch);
            batch = [];
            spent = 0;
        }
        batch.push(drawing);
        spent += drawing.bytes;
    }
    if (batch.length > 0) batches.push(batch);

    return batches;
};

// Each order runs in one child, which starts one server and transforms the module graph once. The pages
// are returned in the order of the addresses, because the manifest and the proof read this list, and a
// list that changes order produces a diff in every build. The child also writes each reused page, onto
// the new shell from the markup that the previous bind stored, so that the same template in the same
// process writes a reused page and a rendered page. When the template contained the arrival as the text
// of a function, the text depended on the transpiler: the text in the parent under tsx differed from the
// text in the child under vite, and a reused page differed from the same page rendered.
const done = async (binding: string, entry: string, index: number): Promise<Answered> => {
    // The prerender is a production artifact. The specification ran in the task `specify` and does not
    // run here, so the child renders as the browser of a reader will.
    const { status, out } = await opened(binding, [entry, orderOf(binding), String(index)], { NODE_ENV: 'production' });
    if (status !== 0) throw new Error(`rendering failed (exit ${status ?? 'signal'})`);

    return JSON.parse(lastLine(out)) as Answered;
};

// The report of the render: the pages, the pages that were rendered, the number of children that rendered
// them, the number that ran at the same time, and the peak memory of a child.
export type Rendered = { pages: string[]; drawn: Drawn[]; batches: number; atOnce: number; peak: number; heaviest?: Heaviest };

export const rendering = async (
    binding: string,
    chosen: Configuration,
    stale: Drawing[],
    kept: Kept[],
    root?: { address: string; name: string },
): Promise<Rendered> => {
    const entry = join(binding, 'rendering', 'render.mjs');
    const { face } = around(binding);

    // The reused pages go to the first child, or to a child of their own when no page is rendered.
    const batches = batched(stale, chosen.rendering.budget * 1048576);
    const orders: Order[] = batches.map((batch, index) => ({ draw: batch.map(drawing => drawing.address), keep: index === 0 ? kept : [] }));
    if (orders.length === 0 && kept.length > 0) orders.push({ draw: [], keep: kept });
    writeFileSync(orderOf(binding), JSON.stringify(orders), 'utf8');
    const answered = await atOnce(orders.map((_, index) => index), chosen.rendering.parallel, index => done(binding, entry, index));
    const drawnPages = answered.flatMap(one => one.drawn);
    const keptPages = answered.flatMap(one => one.kept);
    const pages = [...drawnPages.map(one => one.page), ...keptPages];
    if (root !== undefined) {
        const at = join(face, 'index.html');
        // The address is the address from the catalogue, written from the domain. An earlier version
        // removed the leading slash to make the address relative. A relative address on the landing page
        // is resolved against the folder from which the page is served, so `/some/where/` would send a
        // reader to `/some/where/dougs-library/`. `proof` reports it: "addresses dougs-library/, which
        // is read from whatever folder the page is served in."
        writeFileSync(at, landing(root.address, root.name), 'utf8');
        pages.push('index.html');
    }

    const heaviest = answered.map(one => one.heaviest).filter((one): one is Heaviest => one !== undefined).sort((one, two) => two.rss - one.rss)[0];

    return { pages, drawn: drawnPages, batches: batches.length, atOnce: Math.min(chosen.rendering.parallel, orders.length), peak: Math.max(0, ...answered.map(one => one.peak)), heaviest };
};

// Checks whether a reused page can still be written from its record: its markup must still exist, and
// the sheet that it links must exist in the face, which is not yet the case for a face that
// `.pubconfig` moved.
export const keepable = (binding: string, face: string, kept: Page): boolean => existsSync(join(binding, kept.markup)) && existsSync(join(face, kept.sheet));
