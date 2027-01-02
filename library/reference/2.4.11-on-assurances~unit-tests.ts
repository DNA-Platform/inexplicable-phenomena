import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { library } from './2.4.10-on-indexes~contents.mjs';
import { readAssurances, referencesIn } from './2.4.11-on-assurances~reading.mjs';

const [byHand, byPhotograph, byMeasure, byComparison] = readAssurances(join(library, 'reference', '2.4.11-on-assurances~examples.md'));

describe('the reading of a file of assurances', () => {
    it('gives each assurance its name and its line [see: reading.mjs:readAssurances]', () => {
        assert.equal(byHand.name, 'A note on a tablet is clear of the keyboard');
        assert.equal(byHand.line, 5);
    });

    it('gives the steps in order [see: reading.mjs:steps]', () => {
        assert.equal(byHand.steps.length, 2);
        assert.match(byHand.steps[0], /^1\. Open the chapter on a tablet/u);
    });

    it('gives the expected result and the note on the implementation [see: reading.mjs:fieldOf]', () => {
        assert.equal(byHand.expected, 'Every line is above the keyboard as it is written.');
        assert.match(String(byHand.implementation), /^Only the browser knows/u);
    });

    it('gives the place where the behavior is specified [see: reading.mjs:specification]', () => {
        assert.equal(byComparison.specification, 'Public Reference Manual / On Section Catalogues');
        assert.equal(byMeasure.specification, 'Public Reference Manual / On Interactives');
    });

    it('gives an assurance with no page of its own the page of the file [see: reading.mjs:shared]', () => {
        assert.deepEqual(byComparison.pages, [{ address: 'a-book/#time', width: 1540, height: 884, touch: false, published: false }]);
    });

    it('gives a page each of its sizes, a touch screen to those that have one, and the published site where it is named [see: reading.mjs:pagesOf]', () => {
        assert.deepEqual(byMeasure.pages.map(({ width, touch }) => [width, touch]), [[1540, false], [820, true]]);
        assert.ok(byMeasure.pages.every(({ published }) => published));
    });

    it('gives a check only to an assurance that has one [see: reading.mjs:check]', () => {
        assert.equal(byHand.check, undefined);
        assert.match(String(byPhotograph.check), /await photograph\(/u);
        assert.match(String(byMeasure.check), /show\('milliseconds/u);
        assert.match(String(byComparison.check), /agree\('sections with the mark'/u);
    });

    it('gives the references, and keeps a style with its colon and its dot [see: reading.mjs:referencesIn]', () => {
        assert.deepEqual(byPhotograph.see, ['Interactives:summary', 'Theme:dougsOpalescentHoney']);
        assert.deepEqual(referencesIn('[see: Theme:.pd-tip, Margin]'), ['Theme:.pd-tip', 'Margin']);
    });
});
