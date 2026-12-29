import { join, relative } from 'node:path';
import { identifier } from '@dna-platform/public';
import type { Configuration } from '../configuration/configuration';
import type { Library } from '../inventory/library';
import { forward } from '../manifest/origin';

export type Chapter = {
    name: string;
    file: string;
    address: string;
};

export type Route = {
    name: string;
    folder: string;
    address: string;
    chapters: Chapter[];
};

export type Table = {
    routes: Route[];
    root?: Route;
};

// The URL of a page, from the base and ending in a slash, because that is the page at which a reader
// arrives: GitHub Pages redirects `/turing` to `/turing/`. The catalogue writes this URL into every
// reference, and the render sets it as the bookmark of the book for each page. The address of a
// chapter has its fragment after the address of the book, `/book#chapter`, and its URL is the page
// of the book with the fragment after the slash, `/book/#chapter`. Sprint 95, D1.
export const pageOf = (base: string, address: string): string => {
    const [path, fragment] = address.split('#');

    return `${base}${path.replace(/^\//u, '')}/${fragment === undefined ? '' : `#${fragment}`}`;
};

// The slug function is defined in the package, as `identifier.slug` in `@dna-platform/public`, and the
// compiler imports it. The function was defined here, in the compiler, from 2026-09-24 ("the compiler
// should handle all of this") until 2026-09-26, when an id became a function of the name: "Title
// should use the name to create the fragment with the Identifier utility. The url should be completely
// arbitrary." A title, a mention and a heading each create their id from their name with that
// function, so the fragment that this compiler writes into an address and the id on the page come
// from one function. The slug is the same, character for character, so no address of a library
// changed.
export const specifierOf = (binding: string, module: string): string => {
    const at = forward(relative(join(binding, 'application'), module)).replace(/\.tsx$/u, '');

    return at.startsWith('.') ? at : `./${at}`;
};

// The address of each book, and of each chapter under it. A name is written as a person writes it,
// and an address is a URL, so the slug is computed here and in no earlier phase. `.pubconfig` names
// the root book by its name.
//
// Every book has its own address, and the root book is a book like the others. `root` decides a
// different matter, which is the book to which `/` leads, and no book loses its own address for it.
// Doug, 2026-09-18: "When did you decide that the library catalogue shouldn't follow the same rule."
//
// A chapter is a fragment of its book, at `/book/#chapter`. Doug, 2026-09-30: "each book is a
// separate application basically. It amounts to a new html page. The chapters should be part of a
// single page app right? Only books need their own pages. It's a bug if not… Chapters and mentions
// are more like bookmarks within the book that one can link to." The render writes one page for each
// book, with every chapter in its print for a crawler, and the app of the book opens the chapter
// that the fragment names. Until Sprint 95 a chapter was a route of its book at `/book/chapter/`, a
// separate page that contained the whole book. The cover has no fragment: it is the chapter whose
// title is the name of the book, and its address is the address of the book.
export type Named = { folder: string; name: string; chapters: { file: string; name: string }[] };

export const resolution = (found: Library, named: Named[], chosen: Configuration): Table => {
    const wanted = chosen.inventory.root ?? (named.length === 1 ? named[0].name : 'index');
    const standing = new Set(found.books.map(book => book.folder));
    const routes = named.filter(one => standing.has(one.folder)).map(one => {
        const address = `/${identifier.slug(one.name)}`;

        return { name: one.name, folder: one.folder, address, chapters: one.chapters.map(chapter => ({ ...chapter, address: `${address}#${identifier.slug(chapter.name)}` })) };
    });
    const root = routes.find(route => route.name === wanted);
    if (chosen.inventory.root !== undefined && root === undefined)
        throw new Error(`.pubconfig names "${chosen.inventory.root}" as the root, and no book is named that — the books are ${routes.map(route => route.name).join(', ')}`);

    return { routes, root };
};
