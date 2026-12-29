import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { Diagnostic } from '../inventory/library';

// The task `proof` reads the output of the bind. Every task before it reads the source: the books
// load, each writing is checked against its specification, and the names resolve. No earlier task
// reads the output, so a page could pass its specification and still be markup that no browser can
// build.
//
// Doug, 2026-09-15: "this is supposed to be a compiler. When those things fail, we should get build
// errors and no development should proceed." And: ".public is the library specification. If it's
// not a library we don't move forward." A page whose links cannot be clicked is not a library, and
// only the binder can stop that page before a reader receives it.
//
// The defect that led to this check. Measured 2026-09-15: every printed synopsis rendered as
// `<p class="pd-paragraph"><article class="pd-synopsis">`. The HTML parser closes an open paragraph
// when a block-level start tag arrives, so the tree that the browser built differed from the tree
// that the server sent. React found the mismatch during hydration and discarded the whole `<main>`,
// and the anchor under the pointer was removed between pointerdown and mousedown. No link on any
// page could be clicked, while every href was correct and every keyboard activation worked. Four
// specification suites passed. This check reports the defect in one second.
//
// `proof` is a proxy name. Doug has not approved it.

// The rules cover only the markup that the HTML parser rewrites. This is not a validator and must not
// become one: each rule below names markup for which the DOM that the browser builds differs from the
// markup that it received, which is exactly the condition that makes a page fail hydration.
const closesAParagraph = new Set(['address', 'article', 'aside', 'blockquote', 'details', 'div', 'dl',
    'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header',
    'hgroup', 'hr', 'main', 'menu', 'nav', 'ol', 'p', 'pre', 'section', 'table', 'ul']);
const neverNested = new Set(['a', 'button', 'form', 'label']);
const empty = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
    'param', 'source', 'track', 'wbr']);

type Tag = { name: string; attrs: string };

const kinds = (attrs: string): string => ((/class="([^"]*)"/.exec(attrs) ?? ['', ''])[1])
    .split(/\s+/).filter(one => one.startsWith('pd-')).join(' ') || 'no kind';

const at = (tag: Tag): string => `<${tag.name}> (${kinds(tag.attrs)})`;

// The built page to which an internal address leads, and the position on that page.
// `/dougs-library/#the-books` is the page `dougs-library/index.html` and the id `the-books`, and `/`
// is the root page. The address is read from the base under which the library is served, because
// every address on every page starts with that base.
const leads = (href: string, base: string): { page: string; fragment: string | undefined } | undefined => {
    if (!href.startsWith(base)) return undefined;
    const [path, fragment] = href.slice(base.length).split('#');
    const folder = path.replace(/^\/+|\/+$/gu, '');

    return { page: `${folder === '' ? '' : `${folder}/`}index.html`, fragment: fragment === '' ? undefined : fragment };
};

// Returns the fault of the target of a fragment, or nothing. Exactly one element may have the id. With
// none, the link is dead. With more than one, the browser scrolls to the first, which is how a link
// to a synopsis chapter arrived at a section of another chapter and appeared correct.
const answering = (ids: Map<string, number>, fragment: string, on: string): string | undefined => {
    const count = ids.get(fragment) ?? 0;
    if (count === 1) return undefined;

    return count === 0
        ? `nothing on ${on} answers to ${on === 'this page' ? 'it' : `#${fragment}`}`
        : `${count} elements on ${on} answer to ${on === 'this page' ? 'it' : `#${fragment}`}, so a reader lands on whichever comes first`;
};

export const proof = (face: string, pages: string[], base = '/'): Diagnostic[] => {
    const wrong: Diagnostic[] = [];
    const said = new Set<string>();
    const fault = (page: string, says: string): void => {
        const key = `${page} ${says}`;
        if (said.has(key)) return;
        said.add(key);
        wrong.push({ at: page, file: join(face, page), says });
    };

    // The ids of every page are collected before the links of any page are checked, because a link
    // leads to a page that is not yet read as often as to a page that is. The ids are counted and not
    // only collected: a set dropped the second `my-library-log` on Doug's summit page (2026-09-20), the
    // link of the row passed the check, and the browser scrolled to the first element with that id, a
    // section of another chapter that printed the same synopsis. Doug: "It concerns me that navigation
    // worked."
    const answers = new Map<string, Map<string, number>>();
    const leaving: { page: string; href: string }[] = [];

    for (const page of pages) {
        const html = readFileSync(join(face, page), 'utf8');
        const open: Tag[] = [];
        const ids = new Map<string, number>();
        const fragments: string[] = [];
        answers.set(page, ids);

        for (const tag of html.matchAll(/<(\/?)([a-zA-Z0-9-]+)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g)) {
            const name = tag[2].toLowerCase();
            const attrs = tag[3];

            if (tag[1] === '/') {
                const held = open.map(one => one.name).lastIndexOf(name);
                if (held >= 0) open.length = held;
                continue;
            }

            const id = /\sid="([^"]*)"/.exec(attrs);
            if (id !== null && id[1] !== '') ids.set(id[1], (ids.get(id[1]) ?? 0) + 1);
            const href = /\shref="#([^"]*)"/.exec(attrs);
            if (href !== null && href[1] !== '') fragments.push(href[1]);

            // A link that works only from the root. Every page except the root is served from its own
            // folder, so an address without a leading slash is resolved against that folder.
            const to = /\shref="([^"#][^"]*)"/.exec(attrs);
            if (to !== null && !/^([a-z]+:|\/)/.test(to[1]))
                fault(page, `${at({ name, attrs })} addresses ${to[1]}, which is read from whatever folder the page is served in`);
            // Only an anchor leads a reader to a page. A `<link>` addresses a stylesheet, and the first
            // run of this check looked for a page at the address of each one.
            if (to !== null && name === 'a' && to[1].startsWith('/')) leaving.push({ page, href: to[1] });

            if (empty.has(name) || attrs.trimEnd().endsWith('/')) continue;

            const paragraph = open.find(one => one.name === 'p');
            if (paragraph !== undefined && closesAParagraph.has(name))
                fault(page, `${at({ name, attrs })} stands inside ${at(paragraph)}, and the parser closes a paragraph where a block opens — the page cannot hydrate, and nothing on it can be clicked`);

            const nested = neverNested.has(name) ? open.find(one => one.name === name) : undefined;
            if (nested !== undefined)
                fault(page, `${at({ name, attrs })} stands inside ${at(nested)}, and the parser will not nest one`);

            open.push({ name, attrs });
        }

        // An id is used once on a page, whether or not a link addresses it. Doug, 2026-09-20: "it should
        // refuse mentions that surface the same id". When two elements have one id on a page, a link to
        // that id arrives at the first element.
        for (const [id, count] of ids)
            if (count > 1) fault(page, `#${id} is worn by ${count} elements on this page, and an id is worn once`);

        for (const fragment of new Set(fragments)) {
            const said = answering(ids, fragment, 'this page');
            if (said !== undefined) fault(page, `a link addresses #${fragment}, and ${said}`);
        }
    }

    // Every address into the library leads to a page that the binder built, at an id that exists on
    // that page. The check reads the pages and not the catalogue, so it cannot agree with the catalogue
    // by construction.
    //
    // A link to a file that the bind placed is valid when the file exists, Sprint 125. A document
    // beside a chapter is served at its address, and the figure that shows it falls back to a link to
    // that address when no viewer runs. A file is not a page and has no id, so the link is valid when
    // the file is in the face at that address.
    const placed = (href: string): boolean => {
        if (!href.startsWith(base)) return false;
        const path = decodeURIComponent(href.slice(base.length).split('#')[0]);
        return /\.[a-z0-9]+$/iu.test(path) && existsSync(join(face, path)) && statSync(join(face, path)).isFile();
    };
    for (const { page, href } of leaving) {
        if (placed(href)) continue;
        const led = leads(href, base);
        if (led === undefined) continue;
        const ids = answers.get(led.page);
        if (ids === undefined) { fault(page, `a link addresses ${href}, and no page was built at ${led.page}`); continue; }
        if (led.fragment === undefined) continue;
        const said = answering(ids, led.fragment, led.page);
        if (said !== undefined) fault(page, `a link addresses ${href}, and ${said}`);
    }

    return wrong;
};
