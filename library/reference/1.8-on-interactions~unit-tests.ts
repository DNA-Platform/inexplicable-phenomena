import * as sample from './2.4.8-on-tests~sample-book.ts';
import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, type ElementType, type ReactElement } from 'react';
import { Trace } from './1.8-on-interactions~code.tsx';
import { Summary } from './1.9-on-summaries~code.tsx';
import { Book } from './2-on-books~code.tsx';
import { Abstraction, Diagram } from './2.3.3-on-abstractions~code.tsx';
import { Paragraph } from '@dna-platform/public';
import type { SimulatedPage } from './2.4.8-on-tests~simulated-page.ts';

const open = '.pa-page.pa-open';
const paragraph = (page: SimulatedPage, words: string): Element => {
    const found = page.all(`${open} .pd-paragraph`).find(({ textContent }) => textContent.includes(words));
    if (found === undefined) throw new Error(`no paragraph has the words ${words}`);
    return found;
};
const heading = (page: SimulatedPage, words: string): string => {
    const found = page.all(`${open} :is(.pd-title, .pd-heading).pa-margin`).find(({ textContent }) => textContent.startsWith(words));
    if (found === undefined) throw new Error(`no title and no heading has the words ${words}`);
    return `[id="${found.id}"]`;
};
const clickOn = async (page: SimulatedPage, name: string, within: string): Promise<void> => {
    await page.pointAt(within);
    await page.click(page.interactive(name, within));
};
const move = (element: Element, more: PointerEventInit): void => {
    element.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: 5, clientY: 5, pointerType: 'mouse', isPrimary: true, ...more }));
};

describe('two seconds after the pointer enters a paragraph, the sentence under it stands out', () => {
    const sentences = ['The lamp stands by the river.', ' It is lit at night.', ' A boat can see it.'];
    const dimmed = (page: SimulatedPage): string[] => page.highlighted('pa-unfocused');
    let page: SimulatedPage;

    beforeEach(async () => {
        page = await sample.openBook(Book, [sample.chapter('Talk', sentences.join(''), 'The harbor is small. It has two boats.')]);
    });

    it('after two seconds and not before, and the other sentences are dimmed [see: Focus:delay, On Books:sentenceAt]', async () => {
        await page.pointAt(paragraph(page, 'The lamp'), 'lit at');
        await page.wait(1999);
        assert.deepEqual(dimmed(page), []);
        await page.wait(1);
        assert.deepEqual(dimmed(page), [sentences[0], sentences[2]]);
    });

    it('two seconds from the entry, also when the pointer crosses other sentences on its way [see: Focus:point]', async () => {
        for (const words of ['A boat', 'lit at', 'The lamp']) {
            await page.pointAt(paragraph(page, 'The lamp'), words);
            await page.wait(600);
        }
        assert.deepEqual(dimmed(page), []);
        await page.wait(200);
        assert.deepEqual(dimmed(page), [sentences.slice(1).join('')]);
    });

    it('and then each sentence that the pointer reaches, at once [see: Focus:point]', async () => {
        await page.pointAt(paragraph(page, 'The lamp'), 'The lamp');
        await page.wait(2000);
        await page.pointAt(paragraph(page, 'The lamp'), 'boat can');
        assert.deepEqual(dimmed(page), [sentences.slice(0, 2).join('')]);
    });

    it('until the pointer leaves the paragraph, and another paragraph has two seconds of its own [see: Focus:wait]', async () => {
        await page.pointAt(paragraph(page, 'The lamp'), 'lit at');
        await page.wait(2000);
        await page.pointAway();
        assert.deepEqual(dimmed(page), []);
        await page.pointAt(paragraph(page, 'The harbor'), 'The harbor');
        await page.wait(1999);
        assert.deepEqual(dimmed(page), []);
        await page.wait(1);
        assert.deepEqual(dimmed(page), [' It has two boats.']);
    });

    it('never while the button of the mouse is down, so a reader can take time to select words [see: On Books:focusAt]', async () => {
        await page.pointAt(paragraph(page, 'The lamp'), 'lit at');
        await page.wait(1000);
        move(paragraph(page, 'The lamp'), { buttons: 1 });
        await page.wait(5000);
        assert.deepEqual(dimmed(page), []);
    });

    it('never where the paragraph interactions are turned off [see: On Books:read]', async () => {
        await page.pointAt(paragraph(page, 'The lamp'));
        await page.click(page.interactive('Turn paragraph interactions off'));
        await page.pointAt(paragraph(page, 'The lamp'), 'lit at');
        await page.wait(5000);
        assert.deepEqual(dimmed(page), []);
    });
});

describe('the Figures Fold of a heading', () => {
    const figure = (name: string): ReactElement => createElement(Diagram as ElementType, { key: name, name }, `The figure ${name}.`);
    const folded = (page: SimulatedPage): string[] => page.all(`${open} .pd-figure.pa-folded`).map(({ id }) => id.split('--')[1]);
    const openTalk = (): Promise<SimulatedPage> => sample.openBook(Book, [sample.chapter('Talk',
        createElement(Abstraction, { key: 'abstraction' }),
        sample.section('Near', figure('Lamp'), 'The lamp.', figure('River'), 'The river.'),
        sample.section('Far', figure('Harbor'), 'The harbor.'),
        sample.file('abstraction', '.txt', ['Lamp', 'River', 'Harbor'].map(name => `[ ${name} ]\n  ${name}\n`).join('\n')))]);

    it('folds every figure of its section, and the next click unfolds them [see: On Books:foldFigures]', async () => {
        const page = await openTalk();
        const near = heading(page, 'Near');
        await clickOn(page, 'Fold every figure beneath', near);
        assert.deepEqual(folded(page), ['lamp', 'river']);
        assert.equal(page.interactive('Unfold every figure beneath', near).getAttribute('aria-pressed'), 'true');
        await clickOn(page, 'Unfold every figure beneath', near);
        assert.deepEqual(folded(page), []);
    });

    it('is one step, so one Undo unfolds them all and one Redo folds them again [see: Interactions:change]', async () => {
        const page = await openTalk();
        const near = heading(page, 'Near');
        await clickOn(page, 'Fold every figure beneath', near);
        await clickOn(page, 'Undo', near);
        assert.deepEqual(folded(page), []);
        await clickOn(page, 'Redo', near);
        assert.deepEqual(folded(page), ['lamp', 'river']);
    });

    it('folds every figure of the chapter from the title, also when one is folded already [see: On Books:foldFigures]', async () => {
        const page = await openTalk();
        await clickOn(page, 'Fold every figure beneath', heading(page, 'Near'));
        await clickOn(page, 'Fold every figure beneath', heading(page, 'Talk'));
        assert.deepEqual(folded(page), ['lamp', 'river', 'harbor']);
    });
});

describe('an interactive, and a name that a finger is on, light the same name in the figures', () => {
    const openTalk = (): Promise<SimulatedPage> => sample.openBook(Book, [sample.chapter('Talk',
        createElement(Abstraction, { key: 'abstraction' }),
        createElement(Diagram as ElementType, { key: 'figure', name: 'Lamp' }, 'The figure.'),
        'The words.',
        sample.file('abstraction', '.txt', '[ Lamp ]\n┌──────────┐\n│ Lamp     │\n│ Bookmark │\n└──────────┘\n'))]);

    it('a Bookmark lights the word Bookmark [see: On Books:light]', async () => {
        const page = await openTalk();
        await page.pointAt(`${open} .pd-figure`);
        await page.pointAt(page.interactive('Bookmark', open));
        assert.deepEqual([...new Set(page.highlighted('pa-lit-figure'))], ['Bookmark']);
        await page.pointAway();
        assert.deepEqual(page.highlighted('pa-lit-figure'), []);
    });

    it('a name has its light while the finger is on it, and none when the finger has gone [see: On Books:up]', async () => {
        const page = await openTalk();
        const name = page.all(`${open} .pd-diagram .pd-n`).find(({ textContent }) => textContent === 'Lamp');
        assert.ok(name);
        const touch = { bubbles: true, pointerType: 'touch', isPrimary: true };
        name.dispatchEvent(new PointerEvent('pointerover', touch));
        name.dispatchEvent(new PointerEvent('pointerdown', touch));
        assert.ok(page.highlighted('pa-lit-figure').includes('Lamp'));
        name.dispatchEvent(new PointerEvent('pointerup', touch));
        assert.deepEqual(page.highlighted('pa-lit-figure'), []);
    });
});

describe('a paragraph that the mouse holds shows its summary', () => {
    const held = createElement(Paragraph, { key: 'held' }, 'The lamp stands by the river. It is lit at night.', createElement(Summary, { key: 'summary' }, 'A lamp by the river.'));
    const isSummarized = (page: SimulatedPage): boolean => paragraph(page, 'stands by').classList.contains('pa-summarized');

    it('after a quarter of a second, until the button is let go [see: On Books:down, Margin:hold]', async () => {
        const page = await sample.openBook(Book, [sample.chapter('Talk', held, 'The harbor.')]);
        await page.down(paragraph(page, 'stands by'), 240);
        assert.equal(isSummarized(page), false);
        await page.wait(40);
        assert.equal(isSummarized(page), true);
        await page.up(paragraph(page, 'stands by'));
        assert.equal(isSummarized(page), false);
    });

    it('and a paragraph with no summary stays as it is [see: Margin:summarizes]', async () => {
        const page = await sample.openBook(Book, [sample.chapter('Talk', held, 'The harbor.')]);
        await page.down(paragraph(page, 'The harbor'), 400);
        assert.deepEqual(page.all('.pa-summarized'), []);
        await page.up(paragraph(page, 'The harbor'));
    });
});

describe('the ideas of a chapter are traced through its paragraphs', () => {
    const openTalk = (): Promise<SimulatedPage> => sample.openBook(Book, [sample.chapter('Talk',
        createElement(Trace as ElementType, { key: 'trace', phrases: 'river; lamp; night; fog' }),
        'The lamp stands by the river at night.',
        'The river is wide.',
        'The harbor is small.',
        'A lamp is lit at night, and the river is dark.',
        'The fog is thick.')]);
    const faded = (page: SimulatedPage): string[] => page.all(`${open} .pd-paragraph.pa-off-trace`).map(({ textContent }) => /The (\w+)/u.exec(textContent)?.[1] ?? '');
    const followRiver = async (page: SimulatedPage): Promise<void> => {
        await page.clickWords(paragraph(page, 'is wide'), 'river');
    };

    it('a paragraph under the pointer shows its ideas, at most two, the rarest first [see: On Books:traced]', async () => {
        const page = await openTalk();
        await page.pointAt(paragraph(page, 'stands by'), 'stands');
        assert.deepEqual(page.highlighted('pa-trace').sort(), ['lamp', 'night']);
        await page.pointAway();
        assert.deepEqual(page.highlighted('pa-trace'), []);
    });

    it('an idea that only one paragraph has is not shown [see: On Books:traced]', async () => {
        const page = await openTalk();
        await page.pointAt(paragraph(page, 'The fog'), 'fog');
        assert.deepEqual(page.highlighted('pa-trace'), []);
    });

    it('a click on an idea follows it: its name and its place are shown, and the other paragraphs fade [see: On Books:follow]', async () => {
        const page = await openTalk();
        await followRiver(page);
        assert.deepEqual([...page.words('.pd-trace-name'), ...page.words('.pd-trace-count')], ['river', '2 of 3']);
        assert.deepEqual(faded(page), ['harbor', 'fog']);
    });

    it('the arrows go through its paragraphs and round to the start [see: On Books:walk]', async () => {
        const page = await openTalk();
        await followRiver(page);
        const counts: string[] = [];
        for (const name of ['The next paragraph', 'The next paragraph', 'The paragraph before']) {
            await page.click(page.interactive(name));
            counts.push(...page.words('.pd-trace-count'));
        }
        assert.deepEqual(counts, ['3 of 3', '1 of 3', '3 of 3']);
    });

    it('Stop tracing gives every paragraph back [see: On Books:follow]', async () => {
        const page = await openTalk();
        await followRiver(page);
        await page.click(page.interactive('Stop tracing'));
        assert.deepEqual([page.all('.pd-trace-chip').length, faded(page)], [0, []]);
    });
});

describe('a selection becomes a highlight', () => {
    const openTalk = (): Promise<SimulatedPage> => sample.openBook(Book, [sample.chapter('Talk', 'The lamp stands by the river.')]);

    it('of the same words, and the selection ends [see: On Books:select]', async () => {
        const page = await openTalk();
        await page.select(paragraph(page, 'The lamp'), 'stands by');
        assert.deepEqual(page.highlighted('pa-highlight'), ['stands by']);
        assert.equal(getSelection()?.isCollapsed ?? true, true);
    });

    it('and the same selection again takes it away [see: On Books:select]', async () => {
        const page = await openTalk();
        for (let time = 0; time < 2; time += 1) await page.select(paragraph(page, 'The lamp'), 'stands by');
        assert.deepEqual(page.highlighted('pa-highlight'), []);
    });
});

describe('the interactives of a paragraph that the pointer has left', () => {
    it('are marked as passed only when the next paragraph has the pointer, so they stay until the others appear [see: On Books:pass]', async () => {
        const page = await sample.openBook(Book, [sample.chapter('Talk', 'The lamp.', 'The river.')]);
        const passed = (): (string | undefined)[] => page.all('[data-passed]').map(({ textContent }) => /The \w+/u.exec(textContent)?.[0]);
        await page.pointAt(paragraph(page, 'The lamp'), 'The lamp');
        await page.pointAway();
        assert.deepEqual(passed(), []);
        await page.pointAt(paragraph(page, 'The river'), 'The river');
        assert.deepEqual(passed(), ['The lamp']);
        await page.pointAt(paragraph(page, 'The lamp'), 'The lamp');
        assert.deepEqual(passed(), ['The river']);
    });
});
