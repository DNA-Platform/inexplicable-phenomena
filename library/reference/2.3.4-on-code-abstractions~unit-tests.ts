import * as sample from './2.4.8-on-tests~sample-book.ts';
import { before, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement, type ElementType, type ReactElement } from 'react';
import { Presentation } from './1.10-on-presentations~code.tsx';
import { Book } from './2-on-books~code.tsx';
import { Diagram, Glossary, type Entry, type Piece } from './2.3.3-on-abstractions~code.tsx';
import { Model, type Class, type Member } from './2.3.1-on-object-models~code.tsx';
import { ClassGrid, CodeAbstraction } from './2.3.4-on-code-abstractions~code.tsx';
import type { SimulatedPage } from './2.4.8-on-tests~simulated-page.ts';

const declaration = (id: string, more: Partial<Class> = {}): Class => {
    const [where, name] = id.split('/');
    return { id, name, base: '', baseId: '', where, file: '', chapter: '', standing: 'built', says: [], members: [], ...more };
};

const member = (name: string, signature: string, kind = 'field'): Member => ({ kind, name, signature, scope: 'public' });

const entry = (name: string, where: string, more: Partial<Entry> = {}): Entry =>
    ({ name, where, chapter: '', typed: false, planned: false, says: '', reference: '', ...more });

const extending = (base: string, names: string[]): Class[] => names.map(name => declaration(`manual/$${name}`, { base: `$${base}`, baseId: `package/$${base}` }));

const subclasses = ['PartCover', 'Design', 'Manual', 'Library', 'Biography'];

const model = new Model([
    declaration('package/$Annotation'),
    declaration('package/$Format'),
    declaration('package/$Title'),
    declaration('package/$Section'),
    declaration('package/$Chapter', { base: '$Format', baseId: 'package/$Format', members: [member('$title', '$title: $Title | undefined'), member('sections', 'get sections(): $Section[]', 'getter')] }),
    declaration('package/$Cover', { base: '$Annotation', baseId: 'package/$Annotation', says: ['a cover is an annotation on a chapter'] }),
    ...extending('Chapter', subclasses),
    declaration('package/$Writing'),
    ...extending('Writing', ['Ab', 'Cd', 'Ef', 'Gh', 'Ij', 'Kl', 'Mn', 'Op']),
    declaration('package/$Figure'),
    ...extending('Figure', ['ReferenceManualChapterCover']),
]);

const glossary = new Glossary([entry('$Format', 'package'), entry('$Chapter', 'manual')]);

const text = (row: Piece[]): string => row.map(piece => piece.text).join('');
const pieces = (rows: Piece[][]): Piece[] => rows.flatMap(row => row.flatMap(piece => [piece, ...(piece.parts ?? [])]));
const names = (rows: Piece[][]): string[] => pieces(rows).flatMap(piece => piece.name ?? []);
const of = (name: string, shown: Record<string, number> = {}, characters?: number): ClassGrid => new ClassGrid(model.find(name) as Class, model, glossary, shown, characters);
const count = (diagram: ClassGrid): { row: number; text: string } | undefined => diagram.rows.flatMap((row, index) => row.filter(piece => piece.text.startsWith('…')).map(piece => ({ row: index, text: piece.text })))[0];

const captured = (): Model => {
    const file = resolve(dirname(fileURLToPath(import.meta.url)), '2.3.1-on-object-models~model.json');
    return new Model(JSON.parse(readFileSync(file, 'utf8')).classes, ['manual', 'package', 'identity', 'planned']);
};

describe('the diagram of one class', () => {
    it('has the class in a box, and its base in a box at the right of `is a` [see: ClassGrid:box]', () => {
        assert.deepEqual(of('Cover').rows.map(text), [
            '┌───────┐    is a     ┌────────────┐',
            '│ Cover │ ──────────▷ │ Annotation │',
            '└───┬───┘             └────────────┘',
            '    │',
            '┌───┘',
            'on     ',
            'Chapter',
        ]);
    });

    it('has the box alone for a class with no base and no relation [see: ClassGrid:base === undefined, ClassGrid:lists.length === 0]', () => {
        assert.deepEqual(of('Title').rows.map(text), ['┌───────┐', '│ Title │', '└───────┘']);
    });

    it('is as wide as its widest row [see: ClassGrid:this.width]', () => {
        const diagram = of('Chapter');
        assert.equal(diagram.width, Math.max(...diagram.rows.map(row => text(row).length)));
    });

    it('names the class and every class in it, so that each is pressed [see: ClassGrid:inside, ClassGrid:whole]', () => {
        assert.deepEqual(names(of('Cover').rows), ['Cover', 'Annotation', 'Chapter']);
    });

    it('marks a class of the manual as the Glossary does [see: ClassGrid:edge]', () => {
        assert.equal(of('Chapter').rows[0][0].mark, 'pd-f pd-tm');
    });

    it('has a column for each relation under a rail: on, types, has, subclasses [see: ClassGrid:lists, ClassGrid:rail]', () => {
        const rows = of('Chapter').rows.map(text);
        assert.equal(rows[3].trim(), '│');
        assert.match(rows[4], /^┌[─┴]+┬[─┴]+┐$/u);
        assert.match(rows[5], /^types +◆ has +△ subclasses *$/u);
        for (const head of ['types', '◆ has', '△ subclasses']) assert.ok('┌┬┐┼'.includes(rows[4][rows[5].indexOf(head)]), head);
    });

    it('sets the stem of the box on the rail [see: ClassGrid:stem, ClassGrid:rail]', () => {
        const rows = of('Chapter').rows.map(text);
        const stem = rows[2].indexOf('┬');
        assert.equal(rows[3].indexOf('│'), stem);
        assert.ok('┴┼┘'.includes(rows[4][stem]));
    });

    it('shows three classes of a list, and the count of the rest [see: ClassGrid:rows.push(this.count, countText]', () => {
        const diagram = of('Chapter');
        assert.deepEqual(names(diagram.rows).filter(name => subclasses.map(each => each.replace(/([a-z])([A-Z])/gu, '$1 $2')).includes(name)), ['Part Cover', 'Design', 'Manual']);
        assert.equal(count(diagram)?.text, '… 2 more');
    });

    it('turns the count to the next three, counts what is left, and keeps the count on its row [see: ClassGrid:const turned, ClassGrid:const rest, countText]', () => {
        const first = of('Chapter');
        const second = of('Chapter', { subclass: 1 });
        assert.deepEqual(names(second.rows).filter(name => name === 'Library' || name === 'Biography' || name === 'Design'), ['Library', 'Biography']);
        assert.equal(count(second)?.text, '… first 3');
        assert.equal(count(second)?.row, count(first)?.row);
    });

    it('shows the first three again after the last [see: ClassGrid:% groups.length]', () => {
        assert.deepEqual(of('Chapter', { subclass: 2 }).rows.map(text), of('Chapter').rows.map(text));
    });

    it('keeps one width and one height whichever classes of a list it shows [see: ClassGrid:groups.flatMap, ClassGrid:column.rows.length]', () => {
        const first = of('Chapter');
        const second = of('Chapter', { subclass: 1 });
        assert.equal(second.width, first.width);
        assert.equal(second.rows.length, first.rows.length);
    });

    it('shows every class of a list once [see: ClassGrid:groups.push]', () => {
        const shown = [0, 1].flatMap(times => names(of('Chapter', { subclass: times }).rows)).filter(name => name !== 'Chapter' && name !== 'Format' && name !== 'Cover' && name !== 'Section' && name !== 'Title');
        assert.deepEqual(shown, ['Part Cover', 'Design', 'Manual', 'Library', 'Biography']);
    });

    it('gives a long list the columns that no other relation uses [see: ClassGrid:longest.slots += 1]', () => {
        const diagram = of('Writing');
        assert.deepEqual(names(diagram.rows).slice(1).sort(), ['Ab', 'Cd', 'Ef', 'Gh', 'Ij', 'Kl', 'Mn', 'Op']);
        assert.equal(count(diagram), undefined);
    });

    it('gives a long list no column that makes a row longer than the characters of a diagram [see: ClassGrid:wider.across]', () => {
        const diagram = of('Writing', {}, 30);
        assert.ok(diagram.width <= 30, String(diagram.width));
        assert.equal(count(diagram)?.text, '… 2 more');
    });

    it('sets a name too long for its column on two rows, and both rows have the whole name [see: ClassGrid:halved]', () => {
        const long = new Model([
            declaration('package/$Figure'),
            ...['Ab', 'Cd', 'Ef', 'ReferenceManualChapterCover'].map(name => declaration('manual/$' + name, { says: ['it is an annotation on a figure'] })),
            ...extending('Figure', ['Gh']),
        ]);
        const diagram = new ClassGrid(long.find('Figure') as Class, long, glossary, { type: 1 });
        const rows = diagram.rows.map(text);
        const at = rows.findIndex(row => row.includes('Reference Manual'));
        assert.ok(at !== -1 && rows[at + 1].includes('Chapter Cover'), rows.join('\n'));
        assert.deepEqual(names(diagram.rows).filter(name => name.startsWith('Reference')), ['Reference Manual Chapter Cover', 'Reference Manual Chapter Cover']);
        assert.deepEqual(rows.slice(0, 6), new ClassGrid(long.find('Figure') as Class, long, glossary).rows.map(text).slice(0, 6));
    });

    it('makes a diagram for every class of the captured model of this manual, with no row wider than the diagram [see: ClassGrid:this.width, ClassGrid:lines]', () => {
        const manual = captured();
        assert.ok(manual.classes.length > 0);
        for (const each of manual.classes) {
            const diagram = new ClassGrid(each, manual, new Glossary([]));
            assert.ok(diagram.rows.every(row => text(row).length <= diagram.width), each.id);
            assert.ok(diagram.rows.length === 3 || diagram.rows.length >= 7 && diagram.rows.length <= 10, `${each.id} has ${diagram.rows.length} rows`);
        }
    });
});

const figures = `[ Book ]
  ┌─────────────┐
  │ Book        │  ‹Theme›¹
  └──────┬──────┘
         │ ◆ has many
  ┌──────┴──────┐
  │ Chapter     │  ‹Cover›¹
  └─────────────┘

[ Writing ]
  ┌─────────┐
  │ Writing │
  └────┬────┘
       ├── Section
       └── Chapter
`;
const inPackage = (name: string, base = '', members: Member[] = []): Class =>
    declaration(`package/$${name}`, { base: base && `$${base}`, baseId: base && `package/$${base}`, members });
const classes = [
    inPackage('Annotation'),
    inPackage('Theme', 'Annotation'),
    inPackage('Cover', 'Annotation'),
    inPackage('Writing'),
    ...['Title', 'Paragraph', 'Heading', 'Section', 'Word', 'Sentence', 'Letter', 'Figure', 'Append'].map(name => inPackage(name, 'Writing')),
    inPackage('Chapter', 'Writing', [member('title', 'get title(): $Title | undefined', 'getter'), member('sections', 'get sections(): $Section[]', 'getter')]),
    inPackage('Book', 'Writing', [member('chapters', 'get chapters(): $Chapter[]', 'getter')]),
];
const modelFile = sample.file('model', '.json', JSON.stringify({ classes }));
const diagram = (name: string) => createElement(Diagram as ElementType, { key: `figure-${name}`, name }, `The figure ${name}.`);
const openTalk = (...files: ReactElement[]): Promise<SimulatedPage> => sample.openBook(Book, [
    sample.chapter('Talk',
        'The writing above.',
        sample.section('Code', sample.is(Presentation),
            sample.section('Books', diagram('Book'), 'A book has [Chapters](/a-book/#talk-code-writings), and the [Time](/a-book/#time) of reading.'),
            sample.section('Writings', diagram('Writing'), 'A [Chapter](/a-book/#talk-code-books) is a writing.')),
        createElement(CodeAbstraction, { key: 'code' }),
        sample.file('abstraction', '.txt', figures),
        ...files),
    sample.chapter('Time', 'The hours.'),
]);

const plate = '.pa-page.pa-open .pd-diagram > .pd-plate';
const plateOf = (page: SimulatedPage, name = 'Book'): HTMLElement => page.seen(`${plate}[data-diagram="${name}"]`)[0] as HTMLElement;
const openedIn = (page: SimulatedPage, name?: string): string | undefined => plateOf(page, name)?.dataset.class;
const headOf = (page: SimulatedPage, name?: string): string | undefined => plateOf(page, name)?.querySelector('.pd-head')?.textContent;
const artOf = (page: SimulatedPage, name?: string): Element => plateOf(page, name).querySelector('.pd-frame > .pd-art') ?? plateOf(page, name).querySelector('.pd-art')!;
const classesOf = (page: SimulatedPage, name?: string): Element[] => [...artOf(page, name).querySelectorAll('.pd-n, .pd-t')];
const classIn = (page: SimulatedPage, named: string, name?: string): Element => classesOf(page, name).find(({ textContent }) => textContent === named)!;
const inHead = (page: SimulatedPage, named: string): Element => [...plateOf(page).querySelectorAll('.pd-head [role="button"]')].find(({ textContent }) => textContent === named)!;
const definition = '.pa-page.pa-open .pd-definition';
const paragraphs = (page: SimulatedPage): string[] => page.words('.pa-page.pa-open .pd-section > .pd-paragraph').filter(words => words.startsWith('A '));
const plates = '.pd-illustrator .pd-plates > .pd-plate';
const classInPlate = (page: SimulatedPage, named: string, name: string): Element => page.all(`${plates}[data-diagram="${name}"] .pd-n`).find(({ textContent }) => textContent === named)!;
const lights = (page: SimulatedPage): Record<string, number> => {
    const sides = (selector: string, side: string): Record<string, number> => {
        const illustrated = page.all(`.pd-illustrator ${selector}`).length;
        return { [`${side} in the figure`]: [...plateOf(page).parentElement!.querySelectorAll(selector)].length, [`${side} in the Illustrator`]: illustrated, [`${side} elsewhere`]: page.all(selector).length - illustrated - plateOf(page).parentElement!.querySelectorAll(selector).length };
    };
    return { ...sides('.pd-f.pa-over', 'frames'), ...sides('.pd-class-note', 'squares') };
};

describe('a figure at rest', () => {
    let page: SimulatedPage;
    before(async () => { page = await openTalk(modelFile); });

    it('has its own characters and its own name in its head, and its paragraph is under it [see: CodeAbstraction:declaration === undefined, Abstraction:bracketed]', () => {
        assert.equal(openedIn(page), undefined);
        assert.equal(headOf(page), '[ Book ]');
        assert.match(artOf(page).textContent, /◆ has many/u);
        assert.equal(paragraphs(page).length, 1);
    });

    it('has the light of a class on the frame of its box, and the square of its note, in that figure alone, while the pointer is over the class [see: On Abstractions:pa-over, On Abstractions:pd-class-note]', async () => {
        await page.pointAt(classIn(page, 'Chapter'), 'Chapter');
        const over = lights(page);
        assert.ok(over['frames in the figure'] > 0);
        assert.equal(over['squares in the figure'], 1);
        assert.deepEqual([over['frames in the Illustrator'], over['squares in the Illustrator'], over['frames elsewhere'], over['squares elsewhere']], [0, 0, 0, 0]);
        await page.pointAway();
        const away = lights(page);
        assert.equal(away['frames in the figure'], 0);
        assert.equal(away['squares in the figure'], 1);
    });

    it('has no light when the pointer is over a class in the Illustrator, where the plate has it [see: On Abstractions:pa-over]', async () => {
        await page.pointAt(classInPlate(page, 'Chapter', 'Book'), 'Chapter');
        const over = lights(page);
        assert.ok(over['frames in the Illustrator'] > 0);
        assert.equal(over['squares in the Illustrator'], 1);
        assert.deepEqual([over['frames in the figure'], over['frames elsewhere']], [0, 0]);
        await page.pointAway();
    });

    it('stays at rest when a reader clicks a class with Ctrl, and the browser does what it does [see: CodeAbstraction:native]', async () => {
        await page.click(classIn(page, 'Chapter'), { ctrlKey: true });
        assert.equal(openedIn(page), undefined);
    });
});

describe('a click on a class in a figure', () => {
    let page: SimulatedPage;
    let address: string;
    before(async () => {
        page = await openTalk(modelFile);
        ({ address } = page);
        await page.click(classIn(page, 'Chapter'));
    });

    it('shows the diagram of that class, with a column for a relation of it [see: CodeAbstraction:press, ClassGrid]', () => {
        assert.equal(openedIn(page), 'Chapter');
        assert.match(artOf(page).textContent, /│ Chapter │/u);
        assert.match(artOf(page).textContent, /◆ has/u);
    });

    it('puts the name of the figure and the class in the head, and the address of the page stays [see: CodeAbstraction:opened]', () => {
        assert.equal(headOf(page), '[ Book › Chapter ]');
        assert.equal(page.address, address);
    });

    it('leaves the Illustrator as it was, with nothing in it that opens there [see: CodeAbstraction:attributes]', () => {
        assert.match(page.element(`${plates}[data-diagram="Book"] .pd-art`).textContent, /◆ has many/u);
        assert.equal(page.all(`${plates} .pd-art [role="button"]`).length, 0);
    });

    it('keeps the characters of the figure at rest under the diagram, with nothing that a reader can reach [see: CodeAbstraction:figure]', () => {
        const [rest, ...others] = page.all('.pa-page.pa-open .pd-rest');
        assert.equal(others.length, 0);
        assert.match(rest.textContent, /◆ has many/u);
        assert.equal(rest.querySelectorAll('a, button, [role="button"], [tabindex]').length, 0);
    });

    it('puts every class of the diagram in the order of the Tab key [see: CodeAbstraction:attributes]', () => {
        assert.ok(classesOf(page).length > 1);
        for (const name of classesOf(page)) assert.ok(name.matches('a[href], [role="button"][tabindex="0"]'), name.outerHTML);
    });

    it('puts the words about the class under the figure, in the place of the paragraph [see: Definition]', () => {
        assert.deepEqual(page.words(`${definition} .pd-definition-name`), ['Chapter']);
        assert.deepEqual(paragraphs(page), []);
    });

    it('begins each line of what the class has with many or one [see: Definition:members]', () => {
        assert.deepEqual(page.words(`${definition} .pd-composition-row`), ['manySectionsections', 'oneTitletitle']);
    });

    it('lights a class in the diagram and in the words together while the pointer is over it [see: On Books:pa-lit-figure]', async () => {
        await page.pointAt(classIn(page, 'Section'), 'Section');
        const lit = [...CSS.highlights.get('pa-lit-figure') ?? []].map(range => range.startContainer.parentElement!).filter(element => element.closest('.pd-rest') === null);
        assert.ok(lit.some(element => element.closest('.pd-definition') !== null));
        assert.ok(lit.some(element => element.closest('.pd-definition') === null));
        await page.pointAway();
    });
});

describe('a reader in the classes of a figure', () => {
    let page: SimulatedPage;
    beforeEach(async () => {
        page = await openTalk(modelFile);
        await page.click(classIn(page, 'Chapter'));
    });

    it('opens the next class with a click in the diagram, and returns to an earlier one with a click in the head [see: Diagram:open]', async () => {
        await page.click(classIn(page, 'Writing'));
        assert.equal(openedIn(page), 'Writing');
        assert.equal(headOf(page), '[ Book › Chapter › Writing ]');
        await page.click(inHead(page, 'Chapter'));
        assert.equal(openedIn(page), 'Chapter');
        assert.equal(headOf(page), '[ Book › Chapter ]');
    });

    it('opens a class with a click in the words about a class [see: Definition:attributes]', async () => {
        await page.click(page.seen(`${definition} .pd-relation`).find(({ textContent }) => textContent.includes('Writing'))!);
        assert.equal(openedIn(page), 'Writing');
        assert.deepEqual(page.words(`${definition} .pd-definition-name`), ['Writing']);
    });

    it('goes back one class with Escape, and at rest the figure has its own characters and its paragraph [see: Diagram:closeAt, CodeAbstraction:key]', async () => {
        await page.click(classIn(page, 'Writing'));
        await page.focus(classIn(page, 'Writing'));
        await page.press('Escape');
        assert.equal(openedIn(page), 'Chapter');
        await page.press('Escape');
        assert.equal(headOf(page), '[ Book ]');
        assert.match(artOf(page).textContent, /◆ has many/u);
        assert.equal(paragraphs(page).length, 1);
        assert.equal(page.address, '/a-book/#talk');
    });

    it('returns the figure to rest with a click on its name in the head [see: Diagram:rest]', async () => {
        await page.click(classIn(page, 'Writing'));
        await page.click(inHead(page, 'Book'));
        assert.equal(openedIn(page), undefined);
        assert.match(artOf(page).textContent, /◆ has many/u);
    });

    it('turns a long list of the diagram with a click on its count, and the diagram keeps its rows [see: Diagram:show, ClassGrid:count]', async () => {
        await page.click(classIn(page, 'Writing'));
        const listed = artOf(page).textContent;
        await page.click(artOf(page).querySelector('.pd-count')!);
        assert.equal(openedIn(page), 'Writing');
        assert.notEqual(artOf(page).textContent, listed);
        assert.equal(artOf(page).textContent.split('\n').length, listed.split('\n').length);
    });

    it('reads three classes of a long list at a time in the words, with the count of what is left, and the first three again after the last [see: Definition:count]', async () => {
        await page.click(classIn(page, 'Writing'));
        const counts: string[] = [];
        for (let turn = 0; turn < 4; turn += 1) {
            assert.ok(page.seen(`${definition} .pd-subclass`).length <= 4);
            counts.push(...page.words(`${definition} .pd-subclass-count`));
            await page.click(`${definition} .pd-subclass-count`);
        }
        assert.deepEqual(counts, ['… 8 more', '… 5 more', '… 2 more', '… first 3']);
        assert.equal(page.words(`${definition} .pd-subclass`)[0], 'Title');
    });

    it('has room for the longest diagram of this manual, so it has one height for every class [see: On Themes:min-height: 10lh]', () => {
        const styles = page.all('style').map(({ textContent }) => textContent).join('\n');
        const [, room] = /\.pd-diagram \.pd-frame ?> ?\.pd-art ?\{ ?min-height: ?(\d+)lh/u.exec(styles) ?? [];
        const manual = captured();
        const longest = Math.max(...manual.classes.map(each => new ClassGrid(each, manual, new Glossary([])).rows.length));
        assert.ok(longest <= Number(room), `${longest} rows, and room for ${room}`);
    });

    it('has the figure at rest on returning to its section [see: On Abstractions:openedDiagrams]', async () => {
        await page.click(page.interactive('Writings', 'nav .pd-section-catalogue'));
        await page.click(page.interactive('Books', 'nav .pd-section-catalogue'));
        assert.equal(openedIn(page), undefined);
        assert.equal(headOf(page), '[ Book ]');
    });
});

describe('a class in the words under a figure', () => {
    const word = (page: SimulatedPage, name: string): Element => page.seen('.pa-page.pa-open .pd-section > .pd-paragraph a[href]').find(({ textContent }) => textContent === name)!;
    let page: SimulatedPage;
    beforeEach(async () => { page = await openTalk(modelFile); });

    it('opens in the figure, also when the word is a link to another section, and Escape closes it wherever the focus is [see: Diagram:openAt, Diagram:closeAt]', async () => {
        await page.click(word(page, 'Chapters'));
        assert.equal(openedIn(page), 'Chapter');
        assert.equal(page.address, '/a-book/#talk');
        (document.activeElement as HTMLElement | null)?.blur();
        await page.press('Escape');
        assert.equal(openedIn(page), undefined);
        assert.equal(paragraphs(page).length, 1);
    });

    it('goes to its own place when it is no class of the figure, and the figure still opens a class after the visit [see: Diagram:declaredAt]', async () => {
        await page.click(word(page, 'Time'));
        assert.equal(page.address, '/a-book/#time');
        assert.equal(page.all('.pa-page.pa-open .pd-diagram [data-class]').length, 0);
        await page.click(page.interactive('Talk', 'nav .pa-table-of-contents'));
        await page.click(word(page, 'Chapters'));
        assert.equal(openedIn(page), 'Chapter');
    });
});

describe('a class in the Illustrator', () => {
    it('opens in its figure in the Page, in the section of that figure, and Escape closes it [see: CodeAbstraction:openOnPage]', async () => {
        const page = await openTalk(modelFile);
        await page.click(classInPlate(page, 'Section', 'Writing'));
        assert.equal(openedIn(page, 'Writing'), 'Section');
        assert.equal(plateOf(page), undefined);
        await page.press('Escape');
        assert.equal(openedIn(page, 'Writing'), undefined);
    });
});

describe('a chapter with no model', () => {
    it('has text or links for the names of a figure, and a click opens no class [see: CodeAbstraction:model]', async () => {
        const page = await openTalk();
        assert.ok(classesOf(page).length > 0);
        for (const name of classesOf(page)) assert.ok(name.matches('a[href]') || !name.matches('[role="button"], [tabindex]'), name.outerHTML);
        await page.click(classIn(page, 'Chapter'));
        assert.equal(page.all('.pa-page.pa-open .pd-diagram [data-class]').length, 0);
    });
});
