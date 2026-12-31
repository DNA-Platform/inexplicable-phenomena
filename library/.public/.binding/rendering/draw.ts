import './dom';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ViteDevServer } from 'vite';
import React from 'react';
import { Suspense, type ReactElement, type ReactNode } from 'react';
import ReactDOMServer from 'react-dom/server';
import { ServerStyleSheet } from 'styled-components';
import { $ } from '@dna-platform/chemistry';
import { Book } from '@dna-platform/public';
import { configure, type Configuration } from '../configuration/configuration';
import { around } from '../inventory/library';
import { pageOf } from '../resolution/addresses';
import { arrivalOf } from './arrival';
import { page } from './page';
import { placeOf } from './place';
import { shellOf, type Done, type Drawn, type Kept, type Order } from './rendering';

const { createElement } = React;
const { renderToPipeableStream, renderToString } = ReactDOMServer;

type Route = { name: string; address: string; chapters: { name: string; address: string }[]; load: () => Promise<{ book: () => ReactElement }> };

// A boundary that errored is not a page. `renderToString` takes no `onError`, so when a book throws,
// the Suspense boundary above it catches the error and writes this marker into the markup. The result
// is an ordinary string that the binder would save without an error: a build that succeeds with an
// empty page. The marker is the only report from React, so this file checks for it.
const erroredBoundary = '<!--$!-->';

// The cause is found by rendering the book again through the renderer that reports its errors. A chapter
// can be in a boundary of its own, and an error caught by that boundary reaches `onError` too. This code
// runs only when the bind is already failing, so the cost of the second render does not matter.
export const causeOfTheFailure = (failing: ReactNode): Promise<string> => new Promise(resolve => {
    renderToPipeableStream(failing, {
        onError: thrown => resolve(thrown instanceof Error ? thrown.stack ?? thrown.message : String(thrown)),
        onAllReady: () => resolve('the boundary errored and the same book drawn again raised nothing'),
    });
});

const sheetOf = (face: string, css: string): string => {
    const named = `sheets/${createHash('sha256').update(css).digest('hex').slice(0, 12)}.css`;
    const at = join(face, named);
    if (!existsSync(at)) {
        mkdirSync(dirname(at), { recursive: true });
        writeFileSync(at, css, 'utf8');
    }
    return named;
};

// The path at which the markup of a page is stored, beside the binding and named by the address of the
// page, so that the next bind can write the page again without rendering the book. Sprint 109, D11.
const markupOf = (binding: string, address: string): string =>
    join(binding, '.pages', `${address.replace(/^\/|\/$/gu, '').split('/').join('__') || 'root'}.html`);

// The sheet is for the page before its script has drawn the book. The entry finds the link by this attribute and
// removes it when the app has drawn the book, because the app inserts the same rules into its own sheet.
const stylesLink = (chosen: Configuration, sheet: string): string => `<link rel="stylesheet" href="${chosen.resolution.base}${sheet}" data-prerendered />`;

// A reused page is written again onto the new shell from the markup that the previous bind stored,
// because the shell contains the file names of the bundle, and those change with every bundle. No part
// of the book is rendered. This happens here, in the child, so that the template is the same text that
// the rendered pages received.
const written = (binding: string, face: string, built: string, chosen: Configuration, one: Kept): string => {
    const markup = readFileSync(join(binding, one.kept.markup), 'utf8');
    const at = placeOf(face, { address: one.address });
    mkdirSync(dirname(at), { recursive: true });
    writeFileSync(at, page(built, markup, stylesLink(chosen, one.kept.sheet), chosen.rendering.title, arrivalOf(binding, chosen)), 'utf8');

    return relative(face, at).split(sep).join('/');
};

// The page is rendered through the index that the binder wrote, with the same routes and the same
// loader that the browser of a reader runs. One page for each book, rendered whole at the address of
// the book, with its cover open and every chapter in its print. Each chapter is a fragment of the page,
// and the app of the book opens it. Sprint 95, D1.
export const draw = async (server: ViteDevServer, order: Order): Promise<Done> => {
    const { binding, face } = around(resolve(dirname(fileURLToPath(import.meta.url)), '..'));
    const chosen = configure(binding);
    const { routes } = (await server.ssrLoadModule(join(binding, 'application', 'routes.ts'))) as { routes: Route[] };
    const built = readFileSync(shellOf(binding), 'utf8');
    const drawn: Drawn[] = [];
    let heaviest: Done['heaviest'];

    for (const address of order.draw) {
        const route = routes.find(one => one.address === address);
        if (route === undefined) throw new Error(`no book stands at ${address}, so there is no page to draw there`);
        const loaded = await route.load();
        // The page is open at its address, and the book is created with that address. The function of the
        // book returns its element, the element gives its instance, and the bookmark of the instance is set
        // to the URL that the catalogue wrote into the title of that chapter, so the two match by equality
        // and no code parses the URL. This happens before the render, as in the app, so that the first paint
        // of the page has its routing.
        const book = $(loaded.book(), Book);
        book.$bookmark = pageOf(chosen.resolution.base, address);
        const Drawn = $(book);
        // Each page collects its own styles in its own sheet, so every page rendered in this one process has
        // the styles of its book and none from another book.
        const sheet = new ServerStyleSheet();
        try {
            // The same boundary inside which the entry hydrates, so that the markers match.
            const markup = renderToString(sheet.collectStyles(createElement(Suspense, { fallback: null }, createElement(Drawn))));
            if (markup.includes(erroredBoundary)) throw new Error(`${route.name} does not draw — ${await causeOfTheFailure(createElement(Drawn))}`);
            const at = placeOf(face, { address });
            mkdirSync(dirname(at), { recursive: true });
            // The sheet is a file named by its content. It is written once and linked from every page that collected the
            // same styles, so the pages of a book share one file that the browser caches, and a page has no inline
            // styles. Sprint 95, U8. The inline tag was only the default of styled-components on the server.
            const sheetName = sheetOf(face, sheet.instance.toString());
            writeFileSync(at, page(built, markup, stylesLink(chosen, sheetName), chosen.rendering.title, arrivalOf(binding, chosen)), 'utf8');
            const markupAt = markupOf(binding, address);
            mkdirSync(dirname(markupAt), { recursive: true });
            writeFileSync(markupAt, markup, 'utf8');
            drawn.push({
                address,
                page: relative(face, at).split(sep).join('/'),
                markup: relative(binding, markupAt).split(sep).join('/'),
                sheet: sheetName,
            });
            // The memory of this child after the page, so that the render can name the page after which it used the most.
            const rss = Math.round(process.memoryUsage().rss / 1048576);
            if (heaviest === undefined || rss > heaviest.rss) heaviest = { address, rss };
        } finally {
            sheet.seal();
        }
    }
    const kept = order.keep.map(one => written(binding, face, built, chosen, one));

    return { drawn, kept, heaviest };
};
