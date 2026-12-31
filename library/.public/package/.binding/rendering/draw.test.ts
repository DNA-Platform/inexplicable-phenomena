import { createElement, Suspense, type ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { causeOfTheFailure } from './draw';

// A page that does not draw stops the bind, and the message has the error of the chapter that failed.
const Broken = (): ReactNode => { throw new Error('the chapter Themes has no title'); };
const Whole = (): ReactNode => createElement('p', null, 'The words of a chapter.');

describe('the cause of a page that does not draw', () => {
    it('is the error of the chapter, when the chapter is in a boundary of its own', async () => {
        const book = createElement('div', null,
            createElement(Suspense, null, createElement(Whole)),
            createElement(Suspense, null, createElement(Broken)));
        expect(await causeOfTheFailure(book)).toContain('the chapter Themes has no title');
    });

    it('is the error of the book, when no boundary catches it', async () => {
        expect(await causeOfTheFailure(createElement('div', null, createElement(Broken)))).toContain('the chapter Themes has no title');
    });

    it('is that nothing was raised, when the book draws the second time', async () => {
        expect(await causeOfTheFailure(createElement(Whole))).toBe('the boundary errored and the same book drawn again raised nothing');
    });
});
