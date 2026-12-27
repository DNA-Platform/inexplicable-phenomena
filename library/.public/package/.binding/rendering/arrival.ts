import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Configuration } from '../configuration/configuration';

// THE RIGHT CHAPTER AT FIRST PAINT IS THE LIBRARY'S TO SAY. A print knows the page's address and never
// its fragment, so a page is drawn with the book's default chapter open and the app moves to the fragment
// once the book listens — Doug, 2026-10-11: "when you go to a # chapter you see the latitude first. It is
// a bit jarring." Which chapter, which rows and which layers that move touches are said in a library's own
// classes, so the move is written in a file of the library and named in its configuration, as its
// stylesheets are: one function of the document and the address, which every page calls in its head
// before it is first painted. Doug, 2026-12-21: "the file should be in the library... I'd like this in the
// config for now." The binder carries the call and knows nothing of what is called.
export const arrivalOf = (binding: string, chosen: Configuration): string => {
    const named = chosen.rendering.arrival;
    if (named === undefined) return '';
    const said = readFileSync(resolve(binding, named), 'utf8').trim().replace(/;$/u, '').replace(/<\/script/giu, '<\\/script');

    return `<script>(${said})(document,location.hash);</script>`;
};
