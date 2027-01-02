import * as sample from './2.4.8-on-tests~sample-book.ts';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, type ElementType, type ReactElement } from 'react';
import { Presentation } from './1.10-on-presentations~code.tsx';
import { Book } from './2-on-books~code.tsx';
import { Abstraction, Diagram, Glossary, parsePlates, Principal, type Entry } from './2.3.3-on-abstractions~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { journey } from './3.1-on-journeys~code.tsx';
import type { SimulatedPage } from './2.4.8-on-tests~simulated-page.ts';

const entry = (name: string, where: string, more: Partial<Entry> = {}): Entry =>
    ({ name, where, chapter: '', typed: false, planned: false, says: '', reference: '', ...more });

describe('a file of diagrams is read as plates', () => {
    it('starts a plate at each name in brackets [see: parsePlates:header !== null]', () => {
        const plates = parsePlates('[ Book ]\n  Book\n[ Chapter ]\n  Chapter\n');
        assert.deepEqual(plates.map(plate => plate.name), ['Book', 'Chapter']);
        assert.equal(plates[0].characters, '  Book\n');
    });

    it('reads what is before the first name as an abstraction with no name [see: parsePlates:plates.length === 0]', () => {
        assert.deepEqual(parsePlates('  loose\n[ Named ]\n  art\n').map(plate => plate.name), ['', 'Named']);
    });

    it('leaves out an abstraction with nothing in it [see: parsePlates:plates.filter]', () => {
        assert.deepEqual(parsePlates('[ Empty ]\n\n[ Full ]\n  art\n').map(plate => plate.name), ['Full']);
    });

    it('reads Windows line endings as plain ones [see: parsePlates:text.replace]', () => {
        assert.deepEqual(parsePlates('[ One ]\r\n  art\r\n'), parsePlates('[ One ]\n  art\n'));
    });

    it('reads a name in brackets only when it stands alone on its line [see: parsePlates:const header]', () => {
        assert.deepEqual(parsePlates('[ One ]\n  see [ Two ] here\n').map(plate => plate.name), ['One']);
    });
});

describe('the glossary names a class in words', () => {
    it('drops the dollar and spaces the words [see: Glossary:words]', () => {
        assert.equal(Glossary.words('$PartCover'), 'Part Cover');
        assert.equal(Glossary.words('$Fold'), 'Fold');
        assert.equal(Glossary.words('Chapter2Part'), 'Chapter2 Part');
    });

    it('finds a name whatever its case [see: Glossary:const exact, Glossary:word.toLowerCase]', () => {
        const glossary = new Glossary([entry('$PartCover', 'manual')]);
        assert.equal(glossary.find('part cover')?.name, 'Part Cover');
    });

    it('finds a name by its last word when only one name ends in it [see: Glossary:const ending]', () => {
        const glossary = new Glossary([entry('$PartCover', 'manual'), entry('$Fold', 'manual')]);
        assert.equal(glossary.find('cover')?.name, 'Part Cover');
    });

    it('finds nothing by a last word that two names share [see: Glossary:ending.length]', () => {
        const glossary = new Glossary([entry('$PartCover', 'manual'), entry('$BookCover', 'manual')]);
        assert.equal(glossary.find('cover'), undefined);
    });

    it('is empty with no entries [see: Glossary:empty]', () => {
        assert.equal(new Glossary([]).empty, true);
    });
});

describe('the glossary records where a name comes from', () => {
    it('gives the manual its own tone for a name only in the manual [see: Glossary:const own]', () => {
        assert.equal(new Glossary([entry('$Fold', 'manual')]).find('fold')?.tone, 'tm');
    });

    it('gives a typed name the typed tone once it is in the package too [see: Glossary:const own, Glossary:entry.typed]', () => {
        const glossary = new Glossary([entry('$Chapter', 'package', { typed: true }), entry('$Chapter', 'manual', { typed: true })]);
        assert.equal(glossary.find('chapter')?.tone, 'ty');
    });

    it('gives a plain word its tone otherwise [see: Glossary:entry.typed]', () => {
        assert.equal(new Glossary([entry('$Word', 'package')]).find('word')?.tone, 'tw');
    });

    it('calls a name planned only when every place it stands plans it [see: Glossary:entry.planned]', () => {
        assert.equal(new Glossary([entry('$Design', 'planned', { planned: true })]).find('design')?.planned, true);
        assert.equal(new Glossary([entry('$Design', 'planned', { planned: true }), entry('$Design', 'manual')]).find('design')?.planned, false);
    });

    it('gives what a name means as a sentence [see: Glossary:const says, Glossary:says.slice]', () => {
        assert.equal(new Glossary([entry('$Fold', 'manual', { says: 'a heading that folds' })]).find('fold')?.says, 'A heading that folds.');
    });

    it('takes its address from the manual before any other place [see: Glossary:const first, Glossary:address(first)]', () => {
        const glossary = new Glossary([entry('$Fold', 'package'), entry('$Fold', 'manual')], one => one.where);
        assert.equal(glossary.find('fold')?.address, 'manual');
    });
});

const figures = ['Book', 'Writing', 'Page'].map(name => `[ ${name} ]\n  ┌─────────┐\n  │ ${name.padEnd(7)} │\n  └─────────┘\n`).join('\n');
const diagram = (name: string, isPrincipal: boolean): ReactElement =>
    createElement(Diagram as ElementType, { key: `figure-${name}`, name }, ...isPrincipal ? [createElement(Principal, { key: 'principal' })] : [], `The figure ${name}.`);
const openTalk = (...principal: string[]): Promise<SimulatedPage> => sample.openBook(Book, [
    sample.chapter('Talk',
        'The writing above.',
        sample.section('Design', sample.is(Presentation),
            ...['Book', 'Writing', 'Page'].map(name => sample.section(`${name}s`, diagram(name, principal.includes(name)), `The words of the ${name}.`))),
        sample.section('Code', sample.is(Presentation), sample.section('Kinds', 'The kinds.'), sample.section('Names', 'The names.')),
        createElement(Abstraction, { key: 'abstraction' }),
        createElement(Listing, { key: 'listing' }),
        sample.file('abstraction', '.txt', figures),
        sample.file('regions', '.json', '{ "title": "The Regions" }')),
]);
const names = (elements: Element[]): (string | undefined)[] => elements.map(element => (element as HTMLElement).dataset.diagram);
const plates = '.pd-illustrator .pd-drawn.pa-shown .pd-plates > .pd-plate';
const drawn = '.pa-page.pa-open .pd-diagram';
const shownDiagrams = (page: SimulatedPage): (string | undefined)[] => names(page.seen(`${drawn} > .pd-plate`));

describe('the Abstraction of a chapter in the Illustrator', () => {
    it('has the principal Diagrams alone where the chapter marks some, and the Page has every Diagram [see: Abstraction:plates, Principal]', async () => {
        const page = await openTalk('Book', 'Page');
        assert.deepEqual(names(page.all(plates)), ['Book', 'Page']);
        assert.deepEqual(names(page.all(`${drawn} > .pd-plate`)), ['Book', 'Writing', 'Page']);
        assert.deepEqual(names(page.all(`${drawn}.pa-principal > .pd-plate`)), ['Book', 'Page']);
    });

    it('has every Diagram where the chapter marks none [see: Abstraction:plates]', async () => {
        const page = await openTalk();
        assert.deepEqual(names(page.all(plates)), ['Book', 'Writing', 'Page']);
    });

    it('leads from a plate to the Section of its Diagram, and the address and the Journey keep the chapter [see: Abstraction:go]', async () => {
        const page = await openTalk();
        const { path } = journey;
        await page.click(`${plates}[data-diagram="Page"]`);
        assert.deepEqual(shownDiagrams(page), ['Page']);
        assert.equal(page.address, '/a-book/#talk');
        assert.equal(journey.path, path);
    });

    it('leaves the arrow keys to the Presentation after a click on a plate, and the tab stays [see: Abstraction:go, Book:openAt]', async () => {
        const page = await openTalk();
        await page.click(`${plates}[data-diagram="Book"]`);
        await page.press('ArrowRight');
        assert.deepEqual(shownDiagrams(page), ['Writing']);
        assert.deepEqual(page.words('.pd-illustrator-bar > .pd-file-tab[aria-pressed="true"] .pd-tab-name'), ['abstraction.txt']);
    });

    it('stays as it was, with its tab and its scroll, when a reader turns to another Section and to the other Presentation [see: Illustrator:kept]', async () => {
        const page = await openTalk();
        const pane = page.element('.pd-illustrator .pd-drawn.pa-shown .pd-plates');
        pane.scrollTop = 240;
        const before = pane.innerHTML;
        for (const section of ['Writings', 'Code']) {
            await page.click(page.interactive(section, 'nav .pd-section-catalogue'));
            assert.equal(page.element('.pd-illustrator .pd-drawn.pa-shown .pd-plates'), pane);
            assert.equal(pane.innerHTML, before);
            assert.equal(pane.scrollTop, 240);
            assert.deepEqual(page.words('.pd-illustrator-bar > .pd-file-tab[aria-pressed="true"] .pd-tab-name'), ['abstraction.txt']);
        }
        assert.deepEqual(shownDiagrams(page), []);
    });
});
