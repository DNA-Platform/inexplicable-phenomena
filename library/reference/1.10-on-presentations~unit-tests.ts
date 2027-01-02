import * as sample from './2.4.8-on-tests~sample-book.ts';
import { before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Chapter, Chapter, Heading, Paragraph, Section, Title } from '@dna-platform/public';
import { opened, Presentation } from './1.10-on-presentations~code.tsx';
import { Book } from './2-on-books~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import type { SimulatedPage } from './2.4.8-on-tests~simulated-page.ts';
import { simulated } from './2.4.8-on-tests~simulated-window.ts';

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
    it('opens the first section, and the first section inside it, when the address names no place [see: opened:?? sections]', () => {
        assert.equal(at(abstraction), 'Regions');
        assert.equal(at(design), 'The Three Regions');
    });

    it('opens the section that is named, and the first section inside it [see: opened:sections.find(holding)]', () => {
        assert.equal(at(abstraction, 'The Names'), 'The Names > Names');
    });

    it('opens every section that contains the place, down to the one that is named [see: opened:sections.find(holding), opened:sectionsOf(section)]', () => {
        assert.equal(at(abstraction, 'Manual'), 'The Book and Its Types > Manual');
        assert.equal(at(design, 'Annotations'), 'The Navigator > Annotations');
    });

    it('opens its first sections when the place is in another presentation [see: opened:?? sections]', () => {
        assert.equal(at(design, 'Manual'), 'The Three Regions');
    });

    it('opens nothing when it has no section [see: opened:sections.length === 0]', () => {
        assert.equal(at(part('Empty')), '');
    });

    it('ends at a section with no section inside it, which is one slide [see: opened:sections.length === 0]', () => {
        const open = opened(abstraction.parts, inside, part => contains(part, 'Names to Come'));
        assert.equal(open.at(-1)?.parts.length, 0);
    });
});

describe('a presentation is on a section of its chapter that has sections', () => {
    const presentation = createElement(Presentation, { key: 'presentation' });

    it('has no failure on a section of its chapter [see: PresentationSpecification]', () => {
        assert.deepEqual(failures(section('design', presentation, section('regions'), section('navigator'))), []);
    });

    it('fails on a section inside another section [see: PresentationSpecification:$isOnASectionOfItsChapter]', () => {
        const said = failures(section('design', section('regions', presentation, section('navigator'))));
        assert.equal(said.length, 1);
        assert.match(said[0], /a presentation is on a section of its chapter, and this section is inside another$/u);
    });

    it('fails on a section inside a presentation [see: PresentationSpecification:$isNotInsideAPresentation]', () => {
        const said = failures(section('design', presentation, section('regions', presentation, section('navigator'))));
        assert.ok(said.some(failure => failure.endsWith('a presentation is not inside a presentation, and this one is')), said.join('\n'));
    });

    it('fails on a section with no section inside it [see: PresentationSpecification:$hasSections]', () => {
        const said = failures(section('design', presentation));
        assert.equal(said.length, 1);
        assert.match(said[0], /a presentation has sections, and this section has none inside it$/u);
    });
});

const talk = '/a-book/#talk';
const shownIn = (page: SimulatedPage): string[] => page.seen('.pa-page.pa-open .pa-slide .pd-heading').map(({ id }) => id);
const marked = (page: SimulatedPage, within: string): string[] => page.all(`${within} .pa-here a[href]`).map(link => new URL((link as HTMLAnchorElement).href).hash);
const head = '.pa-presentation.pa-shown > .pd-presentation-bar';
const arrows = (page: SimulatedPage): (string | undefined)[] => ['◁', '▷'].map(name => page.all(`${head} > a`).find(({ textContent }) => textContent === name)?.getAttribute('href')?.replace(/^[^#]*/u, ''));
const row = (page: SimulatedPage, name: string): Element => page.interactive(name, 'nav .pd-section-catalogue');
const tab = (page: SimulatedPage): string | undefined => page.words('.pd-illustrator-bar > .pd-file-tab[aria-pressed="true"]')[0];
const openTalk = (place = {}): Promise<SimulatedPage> => sample.openBook(Book, [
    sample.chapter('Talk',
        'The writing above the Presentations. It has two sentences.',
        sample.section('Design', sample.is(Presentation),
            sample.section('Regions', 'The words of the regions.'),
            sample.section('Margins', 'The words of the margins.'),
            sample.section('Notes', 'The words of the notes.')),
        sample.section('Code', sample.is(Presentation),
            sample.section('Classes', 'The words of the classes.'),
            sample.section('Kinds', sample.section('Books', 'The words of the books.'), sample.section('Manuals', 'The words of the manuals.'))),
        createElement(Listing, { key: 'listing' }),
        sample.file('one', '.txt', 'the first file'),
        sample.file('two', '.txt', 'the second file')),
    sample.chapter('Time', 'The hours.'),
], place);

describe('a chapter with two Presentations, at the address of the chapter', () => {
    let page: SimulatedPage;
    before(async () => { page = await openTalk(); });

    it('shows the first Presentation, and its first section alone [see: Presented:shownPresentation, Presentation:_rest]', () => {
        assert.deepEqual(page.all('.pa-presentation.pa-shown > a > .pd-heading').map(({ id }) => id), ['talk-design']);
        assert.deepEqual(shownIn(page), ['talk-design-regions']);
    });

    it('shows the writing of the chapter above the Presentations [see: On Themes:.pa-presentation:not(.pa-shown)]', () => {
        assert.ok(page.words('.pa-page.pa-open > .pd-paragraph').some(words => words.startsWith('The writing above the Presentations.')));
    });

    it('stands directly in its region of the book, with no layer of the Presentation around it [see: Presented:defines, Book:pages]', () => {
        assert.ok(page.element('.pd-book > .pd-container > .pa-page.pa-open') !== null);
    });

    it('marks the section that is shown in the Section Catalogue and in the head [see: SectionCatalogue, PresentationBar]', () => {
        assert.deepEqual(marked(page, 'nav .pd-section-catalogue'), ['#talk-design-regions']);
        assert.deepEqual(marked(page, head), ['#talk-design-regions']);
    });

    it('has one mark for each section that is shown alone, in a group for each section directly inside the Presentation [see: Presentation:groups]', async () => {
        assert.deepEqual(page.all(`${head} > .pd-marks`).map(group => group.querySelectorAll('.pd-mark').length), [1, 1, 1]);
        const other = await openTalk({ address: '/a-book/#talk-code' });
        assert.deepEqual(other.all(`${head} > .pd-marks`).map(group => group.querySelectorAll('.pd-mark').length), [1, 2]);
        page = await openTalk();
    });

    it('has an arrow to the second section, and none before the first [see: PresentationBar:view]', () => {
        assert.deepEqual(arrows(page), [undefined, '#talk-design-margins']);
    });
});

describe('a click in the Section Catalogue', () => {
    it('on another Presentation shows it at its first section, and the writing of the chapter above stays [see: SectionCatalogue, Presentation:here]', async () => {
        const page = await openTalk();
        await page.click(row(page, 'Code'));
        assert.deepEqual(page.all('.pa-presentation.pa-shown > a > .pd-heading').map(({ id }) => id), ['talk-code']);
        assert.deepEqual(shownIn(page), ['talk-code-classes']);
        assert.deepEqual(marked(page, 'nav .pd-section-catalogue'), ['#talk-code-classes']);
        assert.ok(page.words('.pa-page.pa-open > .pd-paragraph').some(words => words.startsWith('The writing above')));
    });

    it('on a section shows that section alone and marks it, and the address names the chapter [see: Presentation:turnAt, Book:go]', async () => {
        const page = await openTalk();
        const entries = history.length;
        await page.click(row(page, 'Margins'));
        assert.deepEqual(shownIn(page), ['talk-design-margins']);
        assert.deepEqual(marked(page, 'nav .pd-section-catalogue'), ['#talk-design-margins']);
        assert.deepEqual(arrows(page), ['#talk-design-regions', '#talk-design-notes']);
        assert.equal(page.address, talk);
        assert.equal(history.length, entries);
    });

    it('on an arrow of the catalogue shows the section before [see: SectionCatalogue]', async () => {
        const page = await openTalk();
        await page.click(row(page, 'Notes'));
        await page.click(page.interactive('◁', 'nav .pd-section-catalogue'));
        assert.deepEqual(shownIn(page), ['talk-design-margins']);
    });

    it('on a section that has sections inside it shows the first of them, under its own heading [see: On Presentations:slidesUnder]', async () => {
        const page = await openTalk({ address: '/a-book/#talk-code' });
        await page.click(row(page, 'Kinds'));
        assert.ok(shownIn(page).includes('talk-code-kinds-books'));
        assert.ok(!shownIn(page).includes('talk-code-kinds-manuals'));
    });
});

describe('an address', () => {
    it('of a section inside a section shows that one, and the Section Catalogue marks the section that contains it [see: Presentation:_chains]', async () => {
        const page = await openTalk({ address: '/a-book/#talk-code-kinds-manuals' });
        assert.ok(shownIn(page).includes('talk-code-kinds-manuals'));
        assert.ok(!shownIn(page).includes('talk-code-kinds-books'));
        assert.deepEqual(marked(page, 'nav .pd-section-catalogue'), ['#talk-code-kinds']);
    });

    it('of the chapter, clicked in the Table of Contents, shows the first Presentation at its first section again [see: Book:go]', async () => {
        const page = await openTalk({ address: '/a-book/#talk-code-classes' });
        await page.click(page.interactive('Talk', 'nav .pa-table-of-contents'));
        assert.deepEqual(shownIn(page), ['talk-design-regions']);
    });
});

describe('the head of a Presentation', () => {
    it('shows the section of a mark alone when a reader clicks the mark [see: PresentationBar:pd-mark]', async () => {
        const page = await openTalk();
        for (const name of ['Notes', 'Margins']) {
            await page.click(page.element(`${head} .pd-mark a[href$="#talk-design-${name.toLowerCase()}"]`));
            assert.deepEqual(shownIn(page), [`talk-design-${name.toLowerCase()}`]);
        }
    });

    it('has no section after the last one, each arrow once and no link inside a link [see: PresentationBar:view]', async () => {
        const page = await openTalk({ address: '/a-book/#talk-design-notes' });
        assert.deepEqual(arrows(page), ['#talk-design-margins', undefined]);
        assert.equal(page.all(`${head} .pd-word`).filter(({ textContent }) => /^[◁▷]$/u.test(textContent)).length, 2);
        assert.equal(page.all(`${head} a a`).length, 0);
    });

    it('shows the section before when a reader clicks its left arrow [see: Presentation:turn]', async () => {
        const page = await openTalk({ address: '/a-book/#talk-design-notes' });
        await page.click(page.interactive('◁', head));
        assert.deepEqual(shownIn(page), ['talk-design-margins']);
        assert.deepEqual(marked(page, head), ['#talk-design-margins']);
    });

    it('has the name of the section of each mark beside the mark, hidden from a screen reader [see: PresentationBar:pd-tip]', async () => {
        const page = await openTalk();
        assert.deepEqual(page.all(`${head} .pd-tip[aria-hidden="true"]`).map(({ textContent }) => textContent), ['Regions', 'Margins', 'Notes']);
    });

    it('has the names of the Presentations, and a click on a name shows that Presentation at its first section [see: Presentation:note]', async () => {
        const page = await openTalk();
        assert.deepEqual(page.words('.pa-presentation.pa-shown > .pd-presentations > span'), ['Design', 'Code']);
        await page.click(page.interactive('Code', '.pa-presentation.pa-shown > .pd-presentations'));
        assert.deepEqual(shownIn(page), ['talk-code-classes']);
        assert.deepEqual(marked(page, '.pa-presentation.pa-shown > .pd-presentations'), ['#talk-code']);
    });
});

describe('a turn to another section', () => {
    it('fades the section in, and shows it at once to a person who asks for less motion [see: Presentation:fades, PresentationBar:pa-turning]', async () => {
        const { device } = simulated.happyDOM.settings;
        const isFaded = async (motion: string): Promise<boolean> => {
            device.prefersReducedMotion = motion;
            const page = await openTalk();
            let hasFaded = false;
            const observer = new MutationObserver(() => { hasFaded ||= page.all('.pd-veil.pa-turning').length > 0; });
            observer.observe(document.body, { subtree: true, attributes: true, childList: true });
            await page.press('ArrowRight');
            observer.disconnect();
            device.prefersReducedMotion = 'no-preference';
            assert.deepEqual(shownIn(page), ['talk-design-margins']);
            return hasFaded;
        };
        assert.deepEqual([await isFaded('no-preference'), await isFaded('reduce')], [true, false]);
    });
});

describe('the arrow keys', () => {
    it('show the section after and the section before, and the tab of the Illustrator stays [see: Presentation:step, Book:key]', async () => {
        const page = await openTalk();
        const before = tab(page);
        await page.press('ArrowRight');
        assert.deepEqual(shownIn(page), ['talk-design-margins']);
        await page.press('ArrowLeft');
        assert.deepEqual(shownIn(page), ['talk-design-regions']);
        assert.equal(tab(page), before);
        assert.notEqual(before, undefined);
    });

    it('go two sections after two presses, and stop at the last one and at the first one [see: Presentation:step]', async () => {
        const page = await openTalk();
        await page.press('ArrowRight', 'ArrowRight');
        assert.deepEqual(shownIn(page), ['talk-design-notes']);
        await page.press('ArrowRight');
        assert.deepEqual(shownIn(page), ['talk-design-notes']);
        await page.press('ArrowLeft', 'ArrowLeft', 'ArrowLeft');
        assert.deepEqual(shownIn(page), ['talk-design-regions']);
    });

    it('change the tab after a click on a tab, and turn the sections again after a click on a mark [see: Book:series, Book:key]', async () => {
        const page = await openTalk();
        await page.click('.pd-illustrator-bar > .pd-file-tab');
        const before = tab(page);
        await page.press('ArrowRight');
        assert.notEqual(tab(page), before);
        assert.deepEqual(shownIn(page), ['talk-design-regions']);
        const after = tab(page);
        await page.click(page.element(`${head} .pd-mark a[href$="#talk-design-margins"]`));
        await page.press('ArrowRight');
        assert.deepEqual(shownIn(page), ['talk-design-notes']);
        assert.equal(tab(page), after);
    });

    it('do nothing to the section and the tab while a reader writes a note [see: Book:typing]', async () => {
        const page = await openTalk();
        await page.click('.pa-page.pa-open > .pd-paragraph [aria-label^="a note on"]');
        await page.write('A thought');
        assert.equal(document.activeElement?.tagName, 'TEXTAREA');
        const before = tab(page);
        await page.press('ArrowRight', 'ArrowRight');
        assert.deepEqual(shownIn(page), ['talk-design-regions']);
        assert.equal(tab(page), before);
    });
});
