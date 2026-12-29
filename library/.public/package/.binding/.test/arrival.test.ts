// @vitest-environment happy-dom
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it, beforeEach } from 'vitest';
import type { Configuration } from '../configuration/configuration';
import { arrivalOf } from '../rendering/arrival';
import { rendering } from '../rendering/configuration';

// The arrival of a library is a file of the library, named in its configuration. `arrival.js` beside this suite
// is one: it uses the classes of the library for which it was written, and the binder only calls it.
const binding = dirname(dirname(fileURLToPath(import.meta.url)));
const named = '.test/arrival.js';
const arrive = new Function(`return (${readFileSync(join(binding, named), 'utf8')})`)() as (document: Document, hash: string) => string | undefined;
const chosen = (arrival?: string): Configuration => ({ rendering: { ...rendering.defaults, arrival } }) as Configuration;

// The correct chapter at the first paint. Doug, 2026-10-11: "when you go to a # chapter you see the latitude
// first. It is a bit jarring. Hard to feel like the links work." The fixture is a page as printed, in the form
// that the binder writes: the rows of the contents in `pd-holds`, each an entry paragraph inside the anchor
// that its reference renders around it, and the pages. The first page is open, as in the print. The second
// page is inside a layer (`pd-room`), with a column (`pd-words`) between the layer and the page, as a
// spread arranges its words.
const printed = `
<div class="pd-book">
  <div class="pd-holds">
    <a class="pa-reference pd-container" href="/a-book/#the-first"><div class="pd-paragraph pa-entry pa-reference pa-open">The First</div></a>
    <a class="pa-reference pd-container" href="/a-book/#the-second"><div class="pd-paragraph pa-entry pa-reference">The Second</div></a>
  </div>
  <div class="pd-pages">
    <div class="pd-chapter pa-page pa-open"><div class="pd-sentence pd-title" id="the-first">The First</div></div>
    <div class="pd-container pd-room">
      <div class="pd-words">
        <div class="pd-container pd-keyed">
          <div class="pd-chapter pa-page">
            <div class="pd-sentence pd-title" id="the-second">The Second</div>
            <div class="pd-section"><div class="pd-sentence pd-heading" id="a-section">A section</div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`;

const open = (): string[] => Array.from(document.querySelectorAll('.pa-open')).map(one => `${one.tagName.toLowerCase()}.${Array.from(one.classList).filter(c => c !== 'pa-open' && c !== 'pa-reference').join('.')}`);
const openRow = (): string | null | undefined => document.querySelector('.pa-entry.pa-open')?.closest('a')?.getAttribute('href');

// A Cyrillic fragment arrives at the page percent-encoded, because a browser returns `location.hash` in that
// form, and the id on the page has the letters of the slug. Sprint 109, U13.
const printedInCyrillic = `
<div class="pd-book">
  <div class="pd-holds">
    <a class="pa-reference pd-container" href="/записки/#первая"><div class="pd-paragraph pa-entry pa-reference pa-open">Первая</div></a>
    <a class="pa-reference pd-container" href="/записки/#о-книгах"><div class="pd-paragraph pa-entry pa-reference">О книгах</div></a>
  </div>
  <div class="pd-pages">
    <div class="pd-chapter pa-page pa-open"><div class="pd-sentence pd-title" id="первая">Первая</div></div>
    <div class="pd-chapter pa-page"><div class="pd-sentence pd-title" id="о-книгах">О книгах</div></div>
  </div>
</div>`;

describe('the arrival', () => {
    beforeEach(() => { document.body.innerHTML = printed; document.documentElement.className = ''; });

    it('opens the chapter a fragment in Cyrillic names, decoding what the browser percent-encoded', () => {
        document.body.innerHTML = printedInCyrillic;
        expect(arrive(document, `#${encodeURIComponent('о-книгах')}`)).toBe('о-книгах');
        expect(document.querySelector('.pa-page.pa-open .pd-title')?.id).toBe('о-книгах');
        expect(openRow()).toBe('/записки/#о-книгах');
    });

    it('opens the chapter a fragment names, every layer drawn around it and its row, and closes what the print opened', () => {
        expect(arrive(document, '#the-second')).toBe('the-second');
        expect(open()).toEqual(['div.pd-paragraph.pa-entry', 'div.pd-container.pd-room', 'div.pd-container.pd-keyed', 'div.pd-chapter.pa-page']);
        expect(openRow()).toBe('/a-book/#the-second');
        expect(document.documentElement.classList.contains('pa-arriving')).toBe(false);
    });

    it('opens the chapter a section\'s fragment is in, and its row by the chapter\'s title', () => {
        expect(arrive(document, '#a-section')).toBe('the-second');
        expect(document.querySelector('.pd-chapter.pa-open .pd-title')?.id).toBe('the-second');
        expect(openRow()).toBe('/a-book/#the-second');
    });

    it('does nothing without a fragment, or when the fragment\'s chapter is the one the print opened', () => {
        expect(arrive(document, '')).toBeUndefined();
        expect(arrive(document, '#the-first')).toBeUndefined();
        expect(open()).toEqual(['div.pd-paragraph.pa-entry', 'div.pd-chapter.pa-page']);
        expect(document.documentElement.classList.contains('pa-arriving')).toBe(false);
    });

    it('leaves the pages as printed when the fragment names nothing on the page', () => {
        expect(arrive(document, '#nowhere')).toBeUndefined();
        expect(open()).toEqual(['div.pd-paragraph.pa-entry', 'div.pd-chapter.pa-page']);
    });

    it('holds the pages still while it waits, by a rule it puts in the head itself', () => {
        arrive(document, '#the-second');
        expect(document.head.innerHTML).toContain('.pa-arriving .pd-pages{visibility:hidden}');
    });
});

describe('a library\'s arrival, named in its configuration', () => {
    it('is called in every page\'s head with the document and the address', () => {
        const said = arrivalOf(binding, chosen(named));
        expect(said.startsWith('<script>(function arrive(document, hash) {')).toBe(true);
        expect(said.endsWith(')(document,location.hash);</script>')).toBe(true);
    });

    it('is nothing at all when the library names none', () => {
        expect(arrivalOf(binding, chosen())).toBe('');
    });

    it('can never close the script it stands in', () => {
        const folder = mkdtempSync(join(tmpdir(), 'arrival-'));
        writeFileSync(join(folder, 'arrival.js'), "function arrive() { return '</script><b>'; }\n");
        const said = arrivalOf(folder, chosen('arrival.js'));
        expect(said.match(/<\/script>/gu)).toHaveLength(1);
        expect(said).toContain('<\\/script><b>');
    });

    it('is refused unless it is the path of a file', () => {
        expect(rendering.check({ ...rendering.defaults, arrival: '' })).toMatch(/^arrival must be/u);
        expect(rendering.check({ ...rendering.defaults, arrival: 3 as unknown as string })).toMatch(/^arrival must be/u);
        expect(rendering.check({ ...rendering.defaults, arrival: '../../arrival.js' })).toBeUndefined();
    });
});
