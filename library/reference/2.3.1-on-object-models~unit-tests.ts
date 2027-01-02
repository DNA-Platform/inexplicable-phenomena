import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Model, type Class, type Member } from './2.3.1-on-object-models~code.tsx';

const declaration = (id: string, more: Partial<Class> = {}): Class => {
    const [where, name] = id.split('/');
    return { id, name, base: '', baseId: '', where, file: '', chapter: '', standing: 'built', says: [], members: [], ...more };
};

const member = (name: string, signature: string, kind = 'field'): Member => ({ kind, name, signature, scope: 'public' });

const model = new Model([
    declaration('package/$Format'),
    declaration('package/$Annotation'),
    declaration('package/$Book', { members: [member('theme', 'get theme(): $Theme | undefined', 'getter')] }),
    declaration('package/$Theme', { base: '$Annotation', baseId: 'package/$Annotation', says: ['a theme is an annotation on a book'] }),
    declaration('package/$Chapter', { base: '$Format', baseId: 'package/$Format', members: [member('$title', '$title: $Title | undefined'), member('sections', 'get sections(): $Section[]', 'getter')] }),
    declaration('manual/$Chapter', { base: '$Chapter', baseId: 'package/$Chapter', chapter: 'On Chapters', members: [member('subtitle', 'get subtitle(): $Title | undefined', 'getter')] }),
    declaration('package/$Section', { base: '$Format', baseId: 'package/$Format' }),
    declaration('package/$Title'),
    declaration('package/$Cover', { base: '$Annotation', baseId: 'package/$Annotation', says: ['a cover is an annotation on a chapter'] }),
    declaration('manual/$PartCover', { base: '$Chapter', baseId: 'manual/$Chapter' }),
    declaration('planned/$Design', { plannedBase: '$Chapter', standing: 'planned' }),
    declaration('manual/$Struck', { base: '$Chapter', baseId: 'manual/$Chapter', standing: 'struck' }),
    declaration('manual/$ContentCatalogue', { chapter: 'On Content Catalogues' }),
    declaration('package/$ContentCatalogue', { chapter: 'On .Public' }),
], ['manual', 'package', 'planned']);

const chapter = model.find('Chapter') as Class;
const related = (of: Class, term: string): string[] => model.relations(of).filter(relation => relation.term === term).map(relation => relation.object.id);

describe('a Model finds a class', () => {
    it('by its name, with or without the dollar, the capitals and the spaces [see: Model:key]', () => {
        assert.equal(model.find('Content Catalogue')?.id, 'manual/$ContentCatalogue');
        assert.equal(model.find('$ContentCatalogue')?.id, 'manual/$ContentCatalogue');
        assert.equal(model.find('content catalogue')?.id, 'manual/$ContentCatalogue');
    });

    it('in the first of its places, where one name is declared in two [see: Model:places.indexOf]', () => {
        assert.equal(chapter.id, 'manual/$Chapter');
    });

    it('in the chapter that is asked for, where one name is declared in two chapters [see: Model:declaration.chapter]', () => {
        assert.equal(model.find('Content Catalogue', 'On .Public')?.id, 'package/$ContentCatalogue');
    });

    it('and finds nothing for a name that the code does not have [see: Model:find]', () => {
        assert.equal(model.find('Shelf'), undefined);
    });

    it('and names it in words [see: Model:name]', () => {
        assert.equal(model.name(model.find('ContentCatalogue') as Class), 'Content Catalogue');
    });
});

describe('a Model reads one class from every declaration of its name', () => {
    it('reads the declarations from the first place to the last [see: Model:declarations]', () => {
        assert.deepEqual(model.declarations(chapter).map(each => each.id), ['manual/$Chapter', 'package/$Chapter']);
    });

    it('takes the base from the last declaration [see: Model:base]', () => {
        assert.equal(model.base(chapter)?.id, 'package/$Format');
        assert.equal(model.base(model.find('Format') as Class), undefined);
    });
});

describe('a Model reads the relations of a class', () => {
    it('reads what a class has from the types of its members, many before one [see: Model:type, Model:composition]', () => {
        assert.deepEqual(model.relations(chapter).filter(relation => relation.term.startsWith('has')).map(relation => `${relation.term} ${relation.object.name}`), ['has many $Section', 'has one $Title']);
    });

    it('names the members that state a relation, from every declaration, with no dollar [see: Model:member.name.replace, Model:relation.members]', () => {
        assert.deepEqual(model.relations(chapter).find(relation => relation.term === 'has one')?.members, ['subtitle', 'title']);
    });

    it('gives a level the next level, although no member states it [see: Model:levels]', () => {
        const section = model.relations(model.find('Book') as Class).find(relation => relation.object.name === '$Chapter');
        assert.deepEqual(section && [section.term, section.members], ['has many', []]);
    });

    it('reads the types on a class from the annotations that are on it [see: Model:const types, Model:on]', () => {
        assert.deepEqual(related(chapter, 'type'), ['package/$Cover']);
    });

    it('reads the class that an annotation is on [see: Model:const annotated, Model:on]', () => {
        assert.deepEqual(related(model.find('Cover') as Class, 'on'), ['manual/$Chapter']);
    });

    it('reads the subclasses from the classes that extend it or plan to, and leaves out a class that is struck [see: Model:const subclasses, Model:struck]', () => {
        assert.deepEqual(related(chapter, 'subclass'), ['manual/$PartCover', 'planned/$Design']);
    });

    it('reads the base as the class that it is [see: Model:base, Model:relate]', () => {
        assert.deepEqual(related(chapter, 'is a'), ['package/$Format']);
    });

    it('orders the relations as the diagram does: is a, on, type, has, subclass [see: Model:relations, Model:composition]', () => {
        assert.deepEqual([...new Set(model.relations(chapter).map(relation => relation.term))], ['is a', 'type', 'has many', 'has one', 'subclass']);
    });
});
