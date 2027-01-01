import { basename } from 'node:path';
import type { Configuration } from '../configuration/configuration';
import type { Library } from '../inventory/library';
import { identifier } from '@dna-platform/public';
import { pageOf, resolution, type Table } from '../resolution/addresses';
import { forward } from '../manifest/origin';
import { tidy } from './language';
import { structure as compiled, type Structure } from './structure';

// The catalogue of the library. It returns the URL of a key.
//
// `catalogue.ts` is a proxy name. Doug has not approved it.
//
// A key is a name and a URL is an address. This file converts a key to its URL and does nothing
// else. Doug, 2026-09-18: "they are given a url! A reference to writing. They use it to make the link".
// This file builds no link and renders nothing. It returns an address.
//
// A key that is not in the library returns nothing. There is no fallback, no nearest match and no
// lookup in the file system. This is the integrity rule, and it is the reason that
// `#${slug(name)}` has to be removed: a table that guesses returns a wrong address in a case
// where it should refuse.
//
// No book is loaded. The names come from `catalogue/structure.ts`, which reads the source of a
// book, and the addresses come from `resolution/addresses.ts`, which opens no book. Together they
// form the catalogue that a page used to query while it rendered. The catalogue is now complete
// before any page exists.

export type Catalogue = {
    readonly table: Table;
    // The one reading of the library. It is stored here so that no code reads the library a second
    // time: the validator and the catalogue use the same structure and cannot disagree.
    readonly structure: Structure;
    // The settings of the catalogue, for the check that a library switches on.
    readonly chosen: Configuration['catalogue'];
    // The places of the library, as data for a child process of a bind. See `Places` below.
    readonly places: Places;
    where(key: string): string | undefined;
    // Returns the name of the book that scopes a reference written in a file. `$[[ ./The Sheet ]]`
    // means a chapter of the book that contains the reference, and a reference cannot state that
    // scope itself.
    scope(file: string): string | undefined;
    keys(): string[];
    // The base from which every address here is written: the base of the library, starting at the domain.
    // The address of a picture is written from the same base as the address of a page and not from the
    // root. Sprint 119, B51: the public library bound under /inexplicable-phenomena/ wrote every picture at
    // the root and every page under the base.
    readonly base: string;
};

// The places of the library as data: the table of routes, the URL of each key and the place of each
// book. This is all the data that writing a reference and rendering a route require, and none of it
// requires reading the library again. Sprint 112, D1: the parent process of a bind writes it once
// and every child process reads it. Before that, each child walked and parsed the whole library,
// which cost about 2.5 s for each child at 195 books and more with every book. `Places` and
// `Directory` are proxy names.
export type Places = { table: Table; at: [string, string][]; inside: { path: string; name: string }[]; base: string };

// A Directory has the query members of the catalogue and not the structure that they were read from.
export type Directory = Pick<Catalogue, 'table' | 'where' | 'scope' | 'keys' | 'base'>;

export const directory = (places: Places): Directory => {
    const at = new Map(places.at);
    // The deepest book that contains a file, because a library nests: `semantics-of-types` is inside
    // `semantic-reference-theory`, which is inside `claude-and-our-projects`. The shallowest match
    // would return the outermost book for every chapter below it.
    const deepest = (file: string): { path: string; name: string } | undefined => {
        const held = forward(file);

        return places.inside.filter(one => held.startsWith(`${one.path}/`)).sort((one, two) => two.path.length - one.path.length)[0];
    };

    return {
        table: places.table,
        where: (key: string): string | undefined => at.get(tidy(key)),
        scope: (file: string): string | undefined => deepest(file)?.name,
        keys: (): string[] => [...at.keys()].sort(),
        base: places.base,
    };
};

export const catalogue = (found: Library, chosen: Configuration, given?: Structure): Catalogue => {
    const structure = given ?? compiled(found);
    // The chapters of a book in the order in which the structure read them, which is the order of the
    // inventory. The cover is the spot of the book itself, so it is in the list of no book.
    const chaptersOf = new Map<string, { file: string; name: string }[]>();
    for (const spot of structure.spots.values()) {
        const name = structure.named.get(spot.id);
        if (spot.kind !== 'chapter' || name === undefined) continue;
        chaptersOf.set(spot.book, [...(chaptersOf.get(spot.book) ?? []), { file: basename(spot.file), name }]);
    }
    const named = found.books.flatMap(book => {
        const name = structure.named.get(book.folder);

        return name === undefined ? [] : [{ folder: book.folder, name, chapters: chaptersOf.get(book.folder) ?? [] }];
    });
    const table = resolution(found, named, chosen);

    // The URL of a key, written from the domain: the base of the library and the address of the book,
    // ending in a slash, because that is the page on which a reader arrives. GitHub Pages redirects
    // `/turing` to `/turing/`, so the address written here is the address after the redirect.
    //
    // The book is in every URL, not only in the URL of a book. Doug, 2026-09-18: "It gives the book
    // as part of the url, put it in the url for consistent urls everywhere." The address of a chapter
    // is the address of its book followed by its own, and a reference to any part of this library
    // names the book first. This is the reference grammar written as a URL:
    //
    //     Book Code                 ->  /dougs-library/
    //     Book Code / Chapter Code  ->  /dougs-library/#the-sheet
    //     Book Code / Mention       ->  /dougs-library/#the-mention
    //
    // A chapter is a fragment of the page of its book. Sprint 95, D1. Doug, 2026-09-30: "It is one page per
    // book for sure. Chapters and mentions are more like bookmarks within the book that one can link
    // to." A chapter was a fragment from 2026-09-19: "Don't chapters have #ids right now? Wouldn't it append
    // the hash." From 2026-09-26 it was a route of its book with a page of its own, "the chapters are
    // routes on a local spa", and every page contained the whole book. The render now writes one page for
    // each book, with every chapter in its print for a crawler, and the app of the book opens the chapter
    // that the fragment names. A link from another site arrives at a page that the host serves, and a
    // link within the book is a navigation that the app performs in place: "Long distance urls to that
    // which was mentioned also must work… Everything needs to go through the router." A chapter has its
    // fragment whether or not its title prints. The compiler reads no tag to decide this; Doug,
    // 2026-09-20: "The compiler just cares that things are in the right file."
    //
    // A mention is a fragment on the same page, because the page renders the whole book. Its id is the
    // slug of its name, made with the same `identifier.slug` that the element uses for its own id, so
    // the address written here and the id of the element come from one function.
    //
    // A chapter is named within its book only, so `Dougs Library > The Sheet` is the whole key and
    // there is no bare key beside it.
    //
    // A bare name existed briefly, for a name that only one book in the library used. Doug,
    // 2026-09-18: "Then maybe you can't have synonyms and there's no home?" A bare name is a synonym:
    // two keys for one chapter, which is the collision that this catalogue exists to prevent. It also
    // depended on a condition unrelated to the chapter: a chapter named `The Sheet` in another book
    // would remove a key in this one.
    //
    // One key names one entity. Two books may both have a `Table of Contents`, because the scope
    // distinguishes them. For that reason the scope is in the key and is not inferred from the other
    // contents of the library.
    const at = new Map<string, string>();
    const inside: { path: string; name: string }[] = [];
    for (const route of table.routes) {
        const book = pageOf(chosen.resolution.base, route.address);
        at.set(route.name, book);
        const held = found.books.find(one => one.folder === route.folder);
        if (held !== undefined) inside.push({ path: forward(held.path), name: route.name });

        // The name of the subject that the book represents, when its cover names one that differs from
        // its title: `**[[ The Library ]]` and `*[[ The Librarian ]]` resolve to the page of the book.
        const about = structure.about.get(route.folder);
        if (about !== undefined && about !== route.name) at.set(about, book);

        // The chapters of the book, each a fragment of the page of the book, and its anchors. The anchors
        // are spots of the structure and need no second reading. Each anchor is a fragment of the same page,
        // because the page renders the whole book. Sprint 95, D1.
        for (const chapter of route.chapters)
            at.set(`${route.name} / ${chapter.name}`, pageOf(chosen.resolution.base, chapter.address));
        for (const spot of structure.spots.values()) {
            if (spot.kind !== 'anchor' || spot.book !== route.folder) continue;
            const anchor = structure.named.get(spot.id);
            if (anchor !== undefined) at.set(`${route.name} / ${anchor}`, `${book}#${identifier.slug(anchor)}`);
        }
    }

    const places: Places = { table, at: [...at], inside, base: chosen.resolution.base };

    return { structure, chosen: chosen.catalogue, places, ...directory(places) };
};
