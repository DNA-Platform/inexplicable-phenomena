import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Configuration } from '../configuration/configuration';

// The library decides the chapter that is open at the first paint. A print has the address of the page and
// never its fragment, so a page is rendered with the default chapter of the book open, and the app moves to
// the fragment after the book mounts. Doug, 2026-10-11: "when you go to a # chapter you see the latitude
// first. It is a bit jarring." The chapter, the rows and the layers that the move changes are defined by the
// classes of a library, so the move is code in a file of the library, and the configuration of the library
// names the file, as it names the stylesheets: one function of the document and the address, which every
// page calls in its head before the first paint. Doug, 2026-12-21: "the file should be in the library...
// I'd like this in the config for now." The binder inserts the call and has no knowledge of the function.
export const arrivalOf = (binding: string, chosen: Configuration): string => {
    const named = chosen.rendering.arrival;
    if (named === undefined) return '';
    const said = readFileSync(resolve(binding, named), 'utf8').trim().replace(/;$/u, '').replace(/<\/script/giu, '<\\/script');

    return `<script>(${said})(document,location.hash);</script>`;
};
