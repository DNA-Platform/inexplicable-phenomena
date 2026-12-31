import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Chapter, Chapter, Heading, Paragraph, Section, Title } from '@dna-platform/public';
import { opened, Presentation } from './1.10-on-presentations~code.tsx';

type Part = { name: string; parts: Part[] };

const part = (name: string, ...parts: Part[]): Part => ({ name, parts });
const inside = (part: Part): Part[] => part.parts;
const contains = (part: Part, place: string): boolean => part.name === place || part.parts.some(inner => contains(inner, place));
const names = (parts: Part[]): string => parts.map(part => part.name).join(' > ');

const design = part('Design',
    part('The Three Regions'),
    part('The Navigator', part('Contents'), part('Annotations')));
const abstraction = part('Abstraction',
    part('Regions'),
    part('The Book and Its Types', part('Book'), part('Manual')),
    part('The Names', part('Names'), part('Names to Come')));
const at = (within: Part, place?: string): string => names(opened(within.parts, inside, part => place !== undefined && contains(part, place)));

const section = (name: string, ...inner: ReactNode[]): ReactNode =>
    createElement(Section, { key: name }, createElement(Heading, null, `[${name}](/a-book/a-chapter/#${name})`), createElement(Paragraph, null, name), ...inner);
const failures = (...sections: ReactNode[]): string[] =>
    ($(createElement(Chapter, null, createElement(Title, null, '[A Chapter](/a-book/a-chapter/)'), ...sections) as never) as unknown as $Chapter).specify();

describe('a presentation opens one section at each level', () => {
    it('opens the first section, and the first section inside it, when the address names no place', () => {
        assert.equal(at(abstraction), 'Regions');
        assert.equal(at(design), 'The Three Regions');
    });

    it('opens the section that is named, and the first section inside it', () => {
        assert.equal(at(abstraction, 'The Names'), 'The Names > Names');
    });

    it('opens every section that contains the place, down to the one that is named', () => {
        assert.equal(at(abstraction, 'Manual'), 'The Book and Its Types > Manual');
        assert.equal(at(design, 'Annotations'), 'The Navigator > Annotations');
    });

    it('opens its first sections when the place is in another presentation', () => {
        assert.equal(at(design, 'Manual'), 'The Three Regions');
    });

    it('opens nothing when it has no section', () => {
        assert.equal(at(part('Empty')), '');
    });

    it('ends at a section with no section inside it, which is one slide', () => {
        const open = opened(abstraction.parts, inside, part => contains(part, 'Names to Come'));
        assert.equal(open.at(-1)?.parts.length, 0);
    });
});

describe('a presentation is on a section of its chapter that has sections', () => {
    const presentation = createElement(Presentation, { key: 'presentation' });

    it('has no failure on a section of its chapter', () => {
        assert.deepEqual(failures(section('design', presentation, section('regions'), section('navigator'))), []);
    });

    it('fails on a section inside another section', () => {
        const said = failures(section('design', section('regions', presentation, section('navigator'))));
        assert.equal(said.length, 1);
        assert.match(said[0], /a presentation is on a section of its chapter, and this section is inside another$/u);
    });

    it('fails on a section inside a presentation', () => {
        const said = failures(section('design', presentation, section('regions', presentation, section('navigator'))));
        assert.ok(said.some(failure => failure.endsWith('a presentation is not inside a presentation, and this one is')), said.join('\n'));
    });

    it('fails on a section with no section inside it', () => {
        const said = failures(section('design', presentation));
        assert.equal(said.length, 1);
        assert.match(said[0], /a presentation has sections, and this section has none inside it$/u);
    });
});
