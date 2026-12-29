import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { manifest } from '../manifest/manifest';
import { bound, pulled, type Galley } from './galleys';

// The checks before the render. Sprint 118, D5, after Sprint 117 lost a render of 3,204 s because of three headings.
// The catalogue refuses an id that two headings have, before any page is rendered, and names both places. When the
// proof refuses a page for a fault that the catalogue cannot detect, the record keeps every page that passed, so
// the next bind renders only the refused page, and the bind still fails until the page is corrected.
const refused = (galley: Galley): string => {
    try {
        return bound(galley);
    } catch (error) {
        const held = error as { stdout?: string; stderr?: string };
        return `${held.stdout ?? ''}\n${held.stderr ?? ''}`;
    }
};
const chapterOf = (galley: Galley): string => join(galley.library, 'paper', '2-the-evidence.tsx');
const edited = (galley: Galley, from: string, to: string): void => {
    const at = chapterOf(galley);
    const text = readFileSync(at, 'utf8');
    if (!text.includes(from)) throw new Error(`the chapter does not hold ${from}`);
    writeFileSync(at, text.replace(from, to));
};

describe('a heading whose id a title already wears', () => {
    const galley = pulled();
    afterAll(() => { galley.remove(); });

    it('is refused at the catalogue before any page is drawn, naming both places, and passes once renamed', () => {
        edited(galley, '        <Catchword />', '        <Section>\n            <Heading>The Evidence</Heading>\n            <Paragraph>Said twice on one page.</Paragraph>\n        </Section>\n        <Catchword />');
        const output = refused(galley);
        expect(output).toMatch(/SAME-ADDRESS/u);
        expect(output).toMatch(/The Evidence/u);
        expect(output).not.toMatch(/^render /mu);
        edited(galley, '<Heading>The Evidence</Heading>', '<Heading>The evidence, weighed</Heading>');
        const green = bound(galley);
        expect(green).toMatch(/^proof +\d+ pages read back/mu);
    });

    // An element that a library defines can render anything, so the proof checks a heading that is beside such an
    // element: the first full bind of Sprint 118 refused 32 conversations whose message headings never have an id.
    // Sprint 118, U4.
    it('is left to the proof where the heading stands beside a word of the library\'s: the catalogue passes it, the page is drawn, and the proof refuses the id worn twice', () => {
        edited(galley, '<Heading>The evidence, weighed</Heading>', '<Catchword />\n            <Heading>The Evidence</Heading>');
        const output = refused(galley);
        expect(output).not.toMatch(/SAME-ADDRESS/u);
        expect(output).toMatch(/^render /mu);
        expect(output).toMatch(/#the-evidence is worn by 2 elements/u);
    });
});

describe('a page the proof refuses', () => {
    const galley = pulled();
    afterAll(() => { galley.remove(); });

    it('is left unrecorded while every other page is kept, so the next bind draws it alone, and the bind is green once mended', () => {
        edited(galley, '        <Catchword />', '        <Paragraph>A link <a href="#nowhere">nowhere</a> answers.</Paragraph>\n        <Catchword />');
        const first = refused(galley);
        expect(first).toMatch(/nothing on this page answers to it/u);
        expect(first).toMatch(/manifest written/u);
        const record = manifest.read(galley.binding);
        const addresses = Object.keys(record.pages);
        expect(addresses.length).toBeGreaterThan(0);
        expect(addresses.some(address => address.includes('paper'))).toBe(false);
        const second = refused(galley);
        expect(second).toMatch(/^render +1 page drawn/mu);
        expect(second).toMatch(/nothing on this page answers to it/u);
        edited(galley, '<a href="#nowhere">nowhere</a>', 'somewhere');
        const third = bound(galley);
        expect(third).toMatch(/^render +1 page drawn/mu);
        expect(third).toMatch(/^proof +\d+ pages read back/mu);
    });
});
