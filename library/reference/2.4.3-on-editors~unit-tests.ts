import * as sample from './2.4.8-on-tests~sample-book.ts';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, type ElementType } from 'react';
import { $ } from '@dna-platform/chemistry';
import { Book } from './2-on-books~code.tsx';
import { Design } from './2.3-on-designs~code.tsx';
import { $ReferenceManual } from './2.4-on-manuals~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

const ReferenceManual = $($ReferenceManual) as unknown as ElementType;
const smallest = [sample.chapter('Talk', 'The only words.', createElement(Listing, { key: 'listing' }), sample.file('one', '.txt', 'the first file'))];

describe('the smallest book of each type', () => {
    for (const [name, type] of Object.entries({ Book, Design, ReferenceManual })) {
        it(`has the Navigator beside an open chapter and the chapter in the Illustrator, a ${name} [see: Editor:editing, Editor]`, async () => {
            const page = await sample.openBook(type, smallest);
            assert.ok(page.element('.pd-book').matches('.pa-editing'));
            assert.deepEqual(page.words('nav .pa-table-of-contents .pd-paragraph'), ['Talk']);
            assert.ok(page.words('.pa-page.pa-open .pd-paragraph')[0].startsWith('The only words.'));
            assert.deepEqual(page.words('.pd-illustrator-bar > .pd-file-tab .pd-tab-name'), ['one.txt']);
            assert.match(page.words('.pd-illustrator .pd-drawn.pa-shown')[0], /the first file/u);
        });
    }
});

describe('the cover of a book', () => {
    it('stands alone, with no region beside it [see: Editor:editing]', async () => {
        const page = await sample.openBook(Book, smallest, { address: '/a-book/' });
        assert.ok(!page.element('.pd-book').matches('.pa-editing'));
        assert.deepEqual(page.seen('.pd-illustrator-bar > .pd-file-tab'), []);
    });
});
