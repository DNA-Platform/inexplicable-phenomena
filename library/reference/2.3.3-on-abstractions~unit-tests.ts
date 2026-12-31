import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Glossary, parsePlates, type Entry } from './2.3.3-on-abstractions~code.tsx';

const entry = (name: string, where: string, more: Partial<Entry> = {}): Entry =>
    ({ name, where, chapter: '', typed: false, planned: false, says: '', reference: '', ...more });

describe('a file of diagrams is read as plates', () => {
    it('starts a plate at each name in brackets', () => {
        const plates = parsePlates('[ Book ]\n  Book\n[ Chapter ]\n  Chapter\n');
        assert.deepEqual(plates.map(plate => plate.name), ['Book', 'Chapter']);
        assert.equal(plates[0].characters, '  Book\n');
    });

    it('reads what is before the first name as an abstraction with no name', () => {
        assert.deepEqual(parsePlates('  loose\n[ Named ]\n  art\n').map(plate => plate.name), ['', 'Named']);
    });

    it('leaves out an abstraction with nothing in it', () => {
        assert.deepEqual(parsePlates('[ Empty ]\n\n[ Full ]\n  art\n').map(plate => plate.name), ['Full']);
    });

    it('reads Windows line endings as plain ones', () => {
        assert.deepEqual(parsePlates('[ One ]\r\n  art\r\n'), parsePlates('[ One ]\n  art\n'));
    });

    it('reads a name in brackets only when it stands alone on its line', () => {
        assert.deepEqual(parsePlates('[ One ]\n  see [ Two ] here\n').map(plate => plate.name), ['One']);
    });
});

describe('the glossary names a class in words', () => {
    it('drops the dollar and spaces the words', () => {
        assert.equal(Glossary.words('$PartCover'), 'Part Cover');
        assert.equal(Glossary.words('$Fold'), 'Fold');
        assert.equal(Glossary.words('Chapter2Part'), 'Chapter2 Part');
    });

    it('finds a name whatever its case', () => {
        const glossary = new Glossary([entry('$PartCover', 'manual')]);
        assert.equal(glossary.find('part cover')?.name, 'Part Cover');
    });

    it('finds a name by its last word when only one name ends in it', () => {
        const glossary = new Glossary([entry('$PartCover', 'manual'), entry('$Fold', 'manual')]);
        assert.equal(glossary.find('cover')?.name, 'Part Cover');
    });

    it('finds nothing by a last word that two names share', () => {
        const glossary = new Glossary([entry('$PartCover', 'manual'), entry('$BookCover', 'manual')]);
        assert.equal(glossary.find('cover'), undefined);
    });

    it('is empty with no entries', () => {
        assert.equal(new Glossary([]).empty, true);
    });
});

describe('the glossary records where a name comes from', () => {
    it('gives the manual its own tone for a name only in the manual', () => {
        assert.equal(new Glossary([entry('$Fold', 'manual')]).find('fold')?.tone, 'tm');
    });

    it('gives a typed name the typed tone once it is in the package too', () => {
        const glossary = new Glossary([entry('$Chapter', 'package', { typed: true }), entry('$Chapter', 'manual', { typed: true })]);
        assert.equal(glossary.find('chapter')?.tone, 'ty');
    });

    it('gives a plain word its tone otherwise', () => {
        assert.equal(new Glossary([entry('$Word', 'package')]).find('word')?.tone, 'tw');
    });

    it('calls a name planned only when every place it stands plans it', () => {
        assert.equal(new Glossary([entry('$Design', 'planned', { planned: true })]).find('design')?.planned, true);
        assert.equal(new Glossary([entry('$Design', 'planned', { planned: true }), entry('$Design', 'manual')]).find('design')?.planned, false);
    });

    it('gives what a name means as a sentence', () => {
        assert.equal(new Glossary([entry('$Fold', 'manual', { says: 'a heading that folds' })]).find('fold')?.says, 'A heading that folds.');
    });

    it('takes its address from the manual before any other place', () => {
        const glossary = new Glossary([entry('$Fold', 'package'), entry('$Fold', 'manual')], one => one.where);
        assert.equal(glossary.find('fold')?.address, 'manual');
    });
});
