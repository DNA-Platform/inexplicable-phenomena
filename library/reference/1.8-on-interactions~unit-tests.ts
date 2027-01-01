import { afterEach, beforeEach, describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import { Focus, Sentence } from './1.8-on-interactions~code.tsx';

class RecordedFocus extends Focus {
    places: string[] = [];

    override show(sentence: Sentence | undefined): void {
        this.shown = sentence !== undefined;
        this.places.push(sentence?.place ?? '');
    }
}

const paragraph = {} as HTMLElement;
const another = {} as HTMLElement;
const sentence = (place: string, element = paragraph): Sentence => ({ place, element, start: 0, end: 1, length: 3 });

describe('the sentence under the pointer stands out after one delay', () => {
    let focus: RecordedFocus;
    beforeEach(() => {
        mock.timers.enable({ apis: ['setTimeout'] });
        focus = new RecordedFocus();
    });
    afterEach(() => mock.timers.reset());

    it('the delay is two seconds', () => {
        focus.point(sentence('first'));
        mock.timers.tick(1999);
        assert.equal(focus.shown, false);
        mock.timers.tick(1);
        assert.equal(focus.places.at(-1), 'first');
    });

    it('crossing other sentences of the paragraph does not start the delay again', () => {
        for (const place of ['first', 'second', 'third']) {
            focus.point(sentence(place));
            mock.timers.tick(600);
        }
        mock.timers.tick(200);
        assert.equal(focus.places.at(-1), 'third');
    });

    it('after the delay another sentence of the paragraph stands out at once', () => {
        focus.point(sentence('first'));
        mock.timers.tick(2000);
        focus.point(sentence('second'));
        assert.equal(focus.places.at(-1), 'second');
    });

    it('leaving the paragraph ends it at once, and another paragraph has a delay of its own', () => {
        focus.point(sentence('first'));
        mock.timers.tick(2000);
        focus.point(undefined);
        assert.equal(focus.shown, false);
        focus.point(sentence('fourth', another));
        mock.timers.tick(1999);
        assert.equal(focus.shown, false);
        mock.timers.tick(1);
        assert.equal(focus.places.at(-1), 'fourth');
    });

    it('leaving before the delay has passed shows nothing', () => {
        focus.point(sentence('first'));
        mock.timers.tick(1000);
        focus.point(undefined);
        mock.timers.tick(5000);
        assert.equal(focus.shown, false);
    });
});
