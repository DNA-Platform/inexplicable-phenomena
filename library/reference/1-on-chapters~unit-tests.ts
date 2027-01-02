import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { chapterPlace } from './1-on-chapters~code.tsx';

const chapter = (name?: string, book?: string): Parameters<typeof chapterPlace>[0] => ({
    title: name === undefined ? undefined : { name },
    book: book === undefined ? undefined : { title: { name: book } },
}) as unknown as Parameters<typeof chapterPlace>[0];

describe('the place of a chapter', () => {
    it('is the name of its book and its own name, joined by a slash between spaces [see: chapterPlace]', () => {
        assert.equal(chapterPlace(chapter('Books', '.Public Design')), '.Public Design / Books');
    });

    it('is different for two chapters of one name in two books [see: chapterPlace:book?.title?.name]', () => {
        assert.notEqual(chapterPlace(chapter('Tests', 'Design')), chapterPlace(chapter('Tests', 'Identity')));
    });

    it('keeps the slash where a name is missing, so a chapter with no book has no place of another [see: chapterPlace:chapter?.title?.name]', () => {
        assert.equal(chapterPlace(chapter('Books')), ' / Books');
        assert.equal(chapterPlace(chapter(undefined, 'Design')), 'Design / ');
        assert.equal(chapterPlace(undefined), ' / ');
    });
});
