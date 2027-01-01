import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Glossary, type Entry, type Piece } from './2.3.3-on-abstractions~code.tsx';
import { Model, type Class, type Member } from './2.3.1-on-object-models~code.tsx';
import { ClassGrid } from './2.3.4-on-code-abstractions~code.tsx';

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

describe('the diagram of one class', () => {
    it('has the class in a box, and its base in a box at the right of `is a`', () => {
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

    it('has the box alone for a class with no base and no relation', () => {
        assert.deepEqual(of('Title').rows.map(text), ['┌───────┐', '│ Title │', '└───────┘']);
    });

    it('is as wide as its widest row', () => {
        const diagram = of('Chapter');
        assert.equal(diagram.width, Math.max(...diagram.rows.map(row => text(row).length)));
    });

    it('names the class and every class in it, so that each is pressed', () => {
        assert.deepEqual(names(of('Cover').rows), ['Cover', 'Annotation', 'Chapter']);
    });

    it('marks a class of the manual as the Glossary does', () => {
        assert.equal(of('Chapter').rows[0][0].mark, 'pd-f pd-tm');
    });

    it('has a column for each relation under a rail: on, types, has, subclasses', () => {
        const rows = of('Chapter').rows.map(text);
        assert.equal(rows[3].trim(), '│');
        assert.match(rows[4], /^┌[─┴]+┬[─┴]+┐$/u);
        assert.match(rows[5], /^types +◆ has +△ subclasses *$/u);
        for (const head of ['types', '◆ has', '△ subclasses']) assert.ok('┌┬┐┼'.includes(rows[4][rows[5].indexOf(head)]), head);
    });

    it('sets the stem of the box on the rail', () => {
        const rows = of('Chapter').rows.map(text);
        const stem = rows[2].indexOf('┬');
        assert.equal(rows[3].indexOf('│'), stem);
        assert.ok('┴┼┘'.includes(rows[4][stem]));
    });

    it('shows three classes of a list, and the count of the rest', () => {
        const diagram = of('Chapter');
        assert.deepEqual(names(diagram.rows).filter(name => subclasses.map(each => each.replace(/([a-z])([A-Z])/gu, '$1 $2')).includes(name)), ['Part Cover', 'Design', 'Manual']);
        assert.equal(count(diagram)?.text, '… 2 more');
    });

    it('turns the count to the next three, counts what is left, and keeps the count on its row', () => {
        const first = of('Chapter');
        const second = of('Chapter', { subclass: 1 });
        assert.deepEqual(names(second.rows).filter(name => name === 'Library' || name === 'Biography' || name === 'Design'), ['Library', 'Biography']);
        assert.equal(count(second)?.text, '… first 3');
        assert.equal(count(second)?.row, count(first)?.row);
    });

    it('shows the first three again after the last', () => {
        assert.deepEqual(of('Chapter', { subclass: 2 }).rows.map(text), of('Chapter').rows.map(text));
    });

    it('keeps one width and one height whichever classes of a list it shows', () => {
        const first = of('Chapter');
        const second = of('Chapter', { subclass: 1 });
        assert.equal(second.width, first.width);
        assert.equal(second.rows.length, first.rows.length);
    });

    it('shows every class of a list once', () => {
        const shown = [0, 1].flatMap(times => names(of('Chapter', { subclass: times }).rows)).filter(name => name !== 'Chapter' && name !== 'Format' && name !== 'Cover' && name !== 'Section' && name !== 'Title');
        assert.deepEqual(shown, ['Part Cover', 'Design', 'Manual', 'Library', 'Biography']);
    });

    it('gives a long list the columns that no other relation uses', () => {
        const diagram = of('Writing');
        assert.deepEqual(names(diagram.rows).slice(1).sort(), ['Ab', 'Cd', 'Ef', 'Gh', 'Ij', 'Kl', 'Mn', 'Op']);
        assert.equal(count(diagram), undefined);
    });

    it('gives a long list no column that makes a row longer than the characters of a diagram', () => {
        const diagram = of('Writing', {}, 30);
        assert.ok(diagram.width <= 30, String(diagram.width));
        assert.equal(count(diagram)?.text, '… 2 more');
    });

    it('sets a name too long for its column on two rows, and both rows have the whole name', () => {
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

    it('makes a diagram for every class of the captured model of this manual, with no row wider than the diagram', () => {
        const file = resolve(dirname(fileURLToPath(import.meta.url)), '2.3.1-on-object-models~model.json');
        const captured = new Model(JSON.parse(readFileSync(file, 'utf8')).classes, ['manual', 'package', 'identity', 'planned']);
        assert.ok(captured.classes.length > 0);
        for (const each of captured.classes) {
            const diagram = new ClassGrid(each, captured, new Glossary([]));
            assert.ok(diagram.rows.every(row => text(row).length <= diagram.width), each.id);
            assert.ok(diagram.rows.length === 3 || diagram.rows.length >= 7 && diagram.rows.length <= 10, `${each.id} has ${diagram.rows.length} rows`);
        }
    });
});
