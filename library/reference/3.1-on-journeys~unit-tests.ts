import { afterEach, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { persist } from '@dna-platform/chemistry';
import { journey, manuscript, whereabouts } from './3.1-on-journeys~code.tsx';

const visit = (...places: string[]): void => places.forEach(place => journey.arrive(place));

beforeEach(() => {
    journey.path = '';
    journey.at = 0;
    journey.day = '';
    whereabouts.spot = '';
});

describe('a Journey is the sequence of places that a person visits in one day', () => {
    it('adds each place at its end, in the order of the visits [see: Journey:arrive, Journey:places]', () => {
        visit('#books', '#chapters', '#margins');
        assert.deepEqual(journey.places, ['#books', '#chapters', '#margins']);
        assert.equal(journey.at, 2);
    });

    it('takes a place once when the person arrives at the place where they are [see: Journey:=== place]', () => {
        visit('#books', '#chapters', '#chapters');
        assert.deepEqual(journey.places, ['#books', '#chapters']);
        assert.equal(journey.at, 1);
    });

    it('takes a place again when the person comes back to it from another place [see: Journey:=== place]', () => {
        visit('#books', '#chapters', '#books');
        assert.deepEqual(journey.places, ['#books', '#chapters', '#books']);
    });

    it('starts again on a new day, at the first place of that day [see: Journey:this.day === today]', () => {
        visit('#books', '#chapters');
        journey.day = 'Wed Dec 30 2026';
        visit('#margins');
        assert.deepEqual(journey.places, ['#margins']);
        assert.equal(journey.at, 0);
    });

    it('replaces the places ahead when the person steps back and then visits a new place [see: Journey:places.slice]', () => {
        visit('#books', '#chapters', '#margins');
        journey.back();
        visit('#themes');
        assert.deepEqual(journey.places, ['#books', '#chapters', '#themes']);
    });
});

describe('a person steps through a Journey in a ring', () => {
    it('steps back and forward by one place [see: Journey:back, Journey:forward]', () => {
        visit('#books', '#chapters', '#margins');
        assert.equal(journey.back(), '#chapters');
        assert.equal(journey.back(), '#books');
        assert.equal(journey.forward(), '#chapters');
    });

    it('steps from the first place back to the last, and from the last forward to the first [see: Journey:% places.length]', () => {
        visit('#books', '#chapters', '#margins');
        assert.equal(journey.forward(), '#books');
        assert.equal(journey.back(), '#margins');
    });

    it('keeps its places when the person arrives at the place of a step [see: Journey:=== place, Journey:step]', () => {
        visit('#books', '#chapters', '#margins');
        visit(journey.back() ?? '');
        assert.deepEqual(journey.places, ['#books', '#chapters', '#margins']);
        assert.equal(journey.at, 1);
    });

    it('has no step when it has fewer than two places [see: Journey:places.length < 2]', () => {
        assert.equal(journey.back(), undefined);
        visit('#books');
        assert.equal(journey.back(), undefined);
        assert.equal(journey.forward(), undefined);
    });
});

describe('the Manuscript is the book that a tab of the browser has open for editing', () => {
    const tab = new Map<string, string>();

    beforeEach(() => {
        tab.clear();
        Object.assign(globalThis, { sessionStorage: {
            getItem: (key: string) => tab.get(key) ?? null,
            setItem: (key: string, value: string) => void tab.set(key, value),
            removeItem: (key: string) => void tab.delete(key),
        } });
    });
    afterEach(() => { Reflect.deleteProperty(globalThis, 'sessionStorage'); });

    it('is open after an address with `edit`, and at every later address of the tab [see: Manuscript:enter, Manuscript:isOpen]', () => {
        assert.deepEqual([manuscript.enter(''), manuscript.isOpen], [false, false]);
        assert.deepEqual([manuscript.enter('?edit'), manuscript.isOpen], [true, true]);
        assert.deepEqual([manuscript.enter(''), manuscript.isOpen], [false, true]);
    });

    it('is closed by `edit=off`, and the tab then stores nothing [see: Manuscript:removeItem, Manuscript:record]', () => {
        manuscript.enter('?edit');
        whereabouts.move('the-page');
        assert.deepEqual([manuscript.enter('?edit=off'), manuscript.isOpen, manuscript.spot, tab.size], [true, false, '', 0]);
    });

    it('keeps the place inside the open chapter, and keeps it when `edit` is in the address again [see: Manuscript:!this.isOpen, Whereabouts:manuscript.spot]', () => {
        manuscript.enter('?edit');
        whereabouts.move('the-page');
        whereabouts.move('the-navigator');
        manuscript.enter('?edit');
        assert.equal(manuscript.spot, 'the-navigator');
    });

    it('stores no place where no Manuscript is open [see: Manuscript:if (this.isOpen)]', () => {
        whereabouts.move('the-page');
        assert.deepEqual([manuscript.spot, tab.size], ['', 0]);
    });
});

describe('the Whereabouts is the place where the person is inside the open chapter', () => {
    it('moves when the place changes [see: Whereabouts:move]', () => {
        assert.equal(whereabouts.move('the-page'), true);
        assert.equal(whereabouts.spot, 'the-page');
        assert.equal(whereabouts.move('the-navigator'), true);
        assert.equal(whereabouts.spot, 'the-navigator');
    });

    it('does not move when the place is the same [see: Whereabouts:=== this.spot]', () => {
        whereabouts.move('the-page');
        assert.equal(whereabouts.move('the-page'), false);
        assert.equal(whereabouts.spot, 'the-page');
    });

    it('has an empty spot at the beginning of a chapter [see: Whereabouts:move]', () => {
        whereabouts.move('the-page');
        assert.equal(whereabouts.move(''), true);
        assert.equal(whereabouts.spot, '');
    });

    it('is not stored in the browser, and the Journey is [see: On Journeys:persist]', () => {
        assert.equal(whereabouts[persist], false);
        assert.equal(journey[persist], true);
    });
});
