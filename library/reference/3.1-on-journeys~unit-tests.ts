import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { journey, whereabouts } from './3.1-on-journeys~code.tsx';

const visit = (...places: string[]): void => places.forEach(place => journey.arrive(place));

beforeEach(() => {
    journey.path = '';
    journey.at = 0;
    journey.day = '';
    whereabouts.address = '';
});

describe('a Journey is the sequence of places that a person visits in one day', () => {
    it('adds each place at its end, in the order of the visits', () => {
        visit('#books', '#chapters', '#margins');
        assert.deepEqual(journey.places, ['#books', '#chapters', '#margins']);
        assert.equal(journey.at, 2);
    });

    it('takes a place once when the person arrives at the place where they are', () => {
        visit('#books', '#chapters', '#chapters');
        assert.deepEqual(journey.places, ['#books', '#chapters']);
        assert.equal(journey.at, 1);
    });

    it('takes a place again when the person comes back to it from another place', () => {
        visit('#books', '#chapters', '#books');
        assert.deepEqual(journey.places, ['#books', '#chapters', '#books']);
    });

    it('starts again on a new day, at the first place of that day', () => {
        visit('#books', '#chapters');
        journey.day = 'Wed Dec 30 2026';
        visit('#margins');
        assert.deepEqual(journey.places, ['#margins']);
        assert.equal(journey.at, 0);
    });

    it('replaces the places ahead when the person steps back and then visits a new place', () => {
        visit('#books', '#chapters', '#margins');
        journey.back();
        visit('#themes');
        assert.deepEqual(journey.places, ['#books', '#chapters', '#themes']);
    });
});

describe('a person steps through a Journey in a ring', () => {
    it('steps back and forward by one place', () => {
        visit('#books', '#chapters', '#margins');
        assert.equal(journey.back(), '#chapters');
        assert.equal(journey.back(), '#books');
        assert.equal(journey.forward(), '#chapters');
    });

    it('steps from the first place back to the last, and from the last forward to the first', () => {
        visit('#books', '#chapters', '#margins');
        assert.equal(journey.forward(), '#books');
        assert.equal(journey.back(), '#margins');
    });

    it('keeps its places when the person arrives at the place of a step', () => {
        visit('#books', '#chapters', '#margins');
        visit(journey.back() ?? '');
        assert.deepEqual(journey.places, ['#books', '#chapters', '#margins']);
        assert.equal(journey.at, 1);
    });

    it('has no step when it has fewer than two places', () => {
        assert.equal(journey.back(), undefined);
        visit('#books');
        assert.equal(journey.back(), undefined);
        assert.equal(journey.forward(), undefined);
    });
});

describe('the Whereabouts is the address where the person is', () => {
    it('moves when the address changes', () => {
        assert.equal(whereabouts.move('/library/#books'), true);
        assert.equal(whereabouts.address, '/library/#books');
        assert.equal(whereabouts.move('/library/#chapters'), true);
        assert.equal(whereabouts.address, '/library/#chapters');
    });

    it('does not move when the address is the same', () => {
        whereabouts.move('/library/#books');
        assert.equal(whereabouts.move('/library/#books'), false);
        assert.equal(whereabouts.address, '/library/#books');
    });

    it('has the fragment of the address as its spot', () => {
        whereabouts.move('/library/#books--the-page');
        assert.equal(whereabouts.spot, 'books--the-page');
    });

    it('has no spot when the address has no fragment, or an empty one', () => {
        whereabouts.move('/library/');
        assert.equal(whereabouts.spot, undefined);
        whereabouts.move('/library/#');
        assert.equal(whereabouts.spot, undefined);
    });
});
