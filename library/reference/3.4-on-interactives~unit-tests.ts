import { afterEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { $ArrowInteractive, $BookmarkInteractive, $CanonicalInteractive, $FoldInteractive, $RemoveInteractive, $ResetInteractive, $ShapedInteractive } from './3.4-on-interactives~code.tsx';

type Drawn = { props: { viewBox: string; width: number; className: string; children: ({ props: { className: string; d: string; style?: { clipPath?: string } } } | null)[] } };

const drawn = (interactive: $ShapedInteractive): Drawn => interactive.draw(size => interactive.shape(size)) as unknown as Drawn;
const cellsOf = (svg: Drawn): number => Number(svg.props.viewBox.split(' ')[2]);
const pathsOf = (svg: Drawn, name: string) => svg.props.children.filter(child => child !== null && child.props.className.split(' ').includes(name));
const ratio = (value: number): void => { (globalThis as { devicePixelRatio?: number }).devicePixelRatio = value; };

afterEach(() => { delete (globalThis as { devicePixelRatio?: number }).devicePixelRatio; });

describe('an interactive is drawn on a grid of whole device pixels', () => {
    it('is thirteen cells, thirteen pixels wide, where a pixel is a device pixel', () => {
        const svg = drawn(new $BookmarkInteractive());
        assert.equal(svg.props.viewBox, '0 0 13 13');
        assert.equal(svg.props.width, 13);
    });

    for (const each of [1, 1.25, 1.5, 1.75, 2, 2.5, 3]) {
        it(`has an odd number of cells, never fewer than eleven, at a ratio of ${each}`, () => {
            ratio(each);
            const cells = cellsOf(drawn(new $BookmarkInteractive()));
            assert.equal(cells % 2, 1);
            assert.ok(cells >= 11, `${cells} cells`);
        });

        it(`draws its line a whole number of device pixels wide at a ratio of ${each}`, () => {
            ratio(each);
            const svg = drawn(new $BookmarkInteractive());
            const line = svg.props.width * each / cellsOf(svg);
            assert.ok(line >= 1 && Math.abs(line - Math.round(line)) < 1e-9, `a line of ${line} device pixels`);
        });
    }

    it('keeps its size on the page within a pixel as the ratio changes', () => {
        const widths = [1, 1.25, 1.5, 2, 3].map(each => { ratio(each); return drawn(new $BookmarkInteractive()).props.width; });
        assert.ok(Math.max(...widths) - Math.min(...widths) <= 1, `widths ${widths.join(', ')}`);
    });
});

describe('a shaped interactive fills as far as its level', () => {
    it('is empty at rest and full when pressed', () => {
        const bookmark = new $BookmarkInteractive();
        assert.equal(bookmark.level, 0);
        bookmark.$pressed = true;
        assert.equal(bookmark.level, 1);
        assert.match(drawn(bookmark).props.className, /\bpa-on\b/u);
    });

    it('fills the canonical square once a note is written, and not before', () => {
        const canonical = new $CanonicalInteractive();
        assert.equal(canonical.level, 0);
        canonical.$state = 'written';
        assert.equal(canonical.level, 1);
    });

    it('fills Reset by a stage at a time: this, all, as it was', () => {
        const reset = new $ResetInteractive();
        const levels = ['this', 'all', 'as-it-was'].map(stage => { reset.$state = stage; return reset.level; });
        assert.deepEqual(levels, [0, .5, 1]);
    });

    it('leaves Reset empty when it has no stage', () => {
        assert.equal(new $ResetInteractive().level, 0);
    });

    it('clips the area of a partial level from the top', () => {
        const reset = new $ResetInteractive();
        reset.$state = 'all';
        const [area] = pathsOf(drawn(reset), 'pd-shape-area');
        assert.equal(area?.props.style?.clipPath, 'inset(50% 0 0 0)');
    });

    it('draws Remove full, since what it takes away is kept', () => {
        assert.equal(new $RemoveInteractive().level, 1);
    });
});

describe('an arrow is always hollow', () => {
    for (const way of ['left', 'right', 'up', 'down']) {
        it(`stays empty when pressed, pointing ${way}`, () => {
            const arrow = new $ArrowInteractive();
            arrow.$state = way;
            arrow.$pressed = true;
            assert.equal(arrow.level, 0);
            assert.doesNotMatch(drawn(arrow).props.className, /\bpa-on\b/u);
        });

        it(`is a closed triangle of three points, pointing ${way}`, () => {
            const arrow = new $ArrowInteractive();
            arrow.$state = way;
            assert.match(arrow.shape(11).outline, /^M[^LZ]+L[^LZ]+L[^LZ]+Z$/u);
        });
    }

    it('points left and right as mirrors of each other', () => {
        const pointsOf = (way: string) => {
            const arrow = new $ArrowInteractive();
            arrow.$state = way;
            return arrow.shape(11).outline.slice(1, -1).split('L').map(point => point.split(' ').map(Number));
        };
        assert.deepEqual(pointsOf('right'), pointsOf('left').map(([x, y]) => [11 - x, y]));
    });
});

describe('a sign shows what a press will change', () => {
    it('shows Fold a minus while open and a plus once folded', () => {
        const fold = new $FoldInteractive();
        assert.doesNotMatch(fold.shape(11).sign ?? '', /V/u);
        fold.$pressed = true;
        assert.match(fold.shape(11).sign ?? '', /H.*V/u);
    });

    it('marks the canonical square only while its note is open', () => {
        const canonical = new $CanonicalInteractive();
        assert.equal(canonical.shape(11).sign, undefined);
        canonical.$pressed = true;
        assert.ok(canonical.shape(11).sign);
    });
});
