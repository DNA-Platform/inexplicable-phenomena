import { MouseEvent, PointerEvent, ReactNode } from 'react';
import { $, $Chemical } from '@dna-platform/chemistry';
import { $Word, ContainerProps } from '@dna-platform/public';

export class $Interactive extends $Word {
    $label = '';
    $pressed = false;
    $disabled = false;
    $state = '';
    $tip = '';
    $press: ((event: MouseEvent<HTMLElement>) => void) | undefined = undefined;

    $Interactive(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        const tip = (
            <span
                className="pd-tip"
                aria-hidden="true"
            >
                {this.$tip || this.$label}
            </span>
        );
        return super.container({ type: 'button', 'aria-label': this.$label, 'aria-pressed': this.$pressed, disabled: this.$disabled, ...({ 'data-state': this.$state || undefined } as ContainerProps), onClick: event => this.press(event), ...props, children: <>{props.children}{tip}</> });
    }

    press(event: MouseEvent<HTMLElement>): void {
        event.preventDefault();
        this.$press?.(event);
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-interactive');
    }
}

export interface Shape {
    outline: string;
    area: string;
    whole?: string;
    behind?: string;
    beneath?: string;
    sign?: string;
}

export class $ShapedInteractive extends $Interactive {
    get level(): number { return this.$pressed ? 1 : 0; }

    shape(size: number): Shape {
        return { outline: square(size), area: square(size) };
    }

    override write(): ReactNode {
        return this.draw(size => this.shape(size));
    }

    draw(shape: (size: number) => Shape): ReactNode {
        const { cells, width } = grid();
        const { outline, area, whole = area, behind, beneath, sign } = shape(cells);
        const level = this.level;
        return (
            <svg
                className={level > 0 ? 'pd-shape pa-on' : 'pd-shape'}
                viewBox={`0 0 ${cells} ${cells}`}
                width={width}
                height={width}
                aria-hidden="true"
            >
                {behind === undefined ? null : (
                    <path
                        className="pd-shape-rest"
                        d={behind}
                    />
                )}
                <path
                    className="pd-shape-rest"
                    d={whole}
                />
                <path
                    className="pd-shape-area"
                    d={area}
                    style={level > 0 && level < 1 ? { clipPath: `inset(${100 - level * 100}% 0 0 0)` } : undefined}
                />
                {beneath === undefined ? null : (
                    <path
                        className="pd-shape-line"
                        d={beneath}
                    />
                )}
                <path
                    className="pd-shape-line"
                    d={outline}
                />
                {sign === undefined ? null : (
                    <path
                        className="pd-shape-line pd-shape-sign"
                        d={sign}
                    />
                )}
            </svg>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-shaped-interactive');
    }
}

export class $CanonicalInteractive extends $ShapedInteractive {
    override get level(): number { return this.$state === 'written' ? 1 : 0; }

    override container(props: ContainerProps): ReactNode {
        return super.container({ title: undefined, ...props });
    }

    override shape(size: number): Shape {
        return { ...super.shape(size), sign: this.$pressed ? rectangle(3.5, 3.5, size - 3.5, size - 3.5) : undefined };
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-canonical-interactive');
    }
}

export class $NotesInteractive extends $ShapedInteractive {
    override shape(size: number): Shape {
        const front = rectangle(.5, 4.5, size - 4.5, size - .5);
        return { outline: front, area: front, behind: corner(size, true), beneath: corner(size) };
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-notes-interactive');
    }
}

export class $ReadingInteractive extends $ShapedInteractive {
    override shape(size: number): Shape {
        const edge = size - .5;
        return { outline: `${square(size)}M.5 ${edge}L${edge} .5`, area: `M.5 .5H${edge}L.5 ${edge}Z`, whole: square(size) };
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-reading-interactive');
    }
}

export class $SummaryInteractive extends $ShapedInteractive {
    $hold: ((held: boolean) => void) | undefined = undefined;

    override container(props: ContainerProps): ReactNode {
        return super.container({ onPointerDown: event => this.down(event), onLostPointerCapture: () => this.$hold?.(false), ...props });
    }

    override shape(size: number): Shape {
        const edge = size - .5;
        const path = `M.5 .5H${edge}V${size - third(size)}H${size / 2}V${edge}H.5Z`;
        return { outline: path, area: path };
    }

    override press(): void { }

    down(event: PointerEvent<HTMLElement>): void {
        event.currentTarget.setPointerCapture(event.pointerId);
        this.$hold?.(true);
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-summary-interactive');
    }
}

export class $FoldInteractive extends $ShapedInteractive {
    override shape(size: number): Shape {
        const middle = size / 2;
        return { ...super.shape(size), sign: `M3 ${middle}H${size - 3}${this.$pressed ? `M${middle} 3V${size - 3}` : ''}` };
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-fold-interactive');
    }
}

export class $FiguresFoldInteractive extends $ShapedInteractive {
    override shape(size: number): Shape {
        const edge = size - .5;
        const band = size - third(size);
        return { outline: `${square(size)}M.5 ${band}H${edge}`, area: rectangle(.5, .5, edge, band), whole: square(size) };
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-figures-fold-interactive');
    }
}

export class $FocusInteractive extends $ShapedInteractive {
    override shape(size: number): Shape {
        const edge = size - .5;
        const line = third(size);
        return { outline: `${square(size)}M.5 ${line}H${edge}M.5 ${size - line}H${edge}`, area: rectangle(.5, line, edge, size - line), whole: square(size) };
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-focus-interactive');
    }
}

export class $BookmarkInteractive extends $ShapedInteractive {
    override shape(size: number): Shape {
        return bookmark(size);
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-bookmark-interactive');
    }
}

export class $RemoveInteractive extends $ShapedInteractive {
    override get level(): number { return 1; }

    override write(): ReactNode {
        return (
            <>
                {this.draw(size => this.kept(size))}
                {super.write()}
            </>
        );
    }

    kept(size: number): Shape {
        if (this.$state === 'bookmark') return bookmark(size);
        if (this.$state === 'highlight') return highlight(size);
        return super.shape(size);
    }

    override shape(size: number): Shape {
        const edge = size - .5;
        return { outline: `${square(size)}M.5 .5L${edge} ${edge}M${edge} .5L.5 ${edge}`, area: square(size) };
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-remove-interactive');
    }
}

export class $ResetInteractive extends $ShapedInteractive {
    override get level(): number { return ['this', 'all', 'as-it-was'].indexOf(this.$state) / 2; }

    override shape(size: number): Shape {
        const edge = size - .5;
        const path = `M${edge} .5L${third(size) - 1} ${size / 2}L${edge} ${edge}Z`;
        return { outline: `${path}M.5 0V${size}`, area: path };
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-reset-interactive');
    }
}

export class $ArrowInteractive extends $ShapedInteractive {
    override $state = 'left';
    override get level(): number { return 0; }

    override shape(size: number): Shape {
        const middle = size / 2;
        const far = (size - 1) / 2;
        const points: Record<string, number[][]> = {
            left: [[middle + far / 2, middle - far], [middle - far / 2, middle], [middle + far / 2, middle + far]],
            right: [[middle - far / 2, middle - far], [middle + far / 2, middle], [middle - far / 2, middle + far]],
            up: [[middle - far, middle + far / 2], [middle, middle - far / 2], [middle + far, middle + far / 2]],
            down: [[middle - far, middle - far / 2], [middle, middle + far / 2], [middle + far, middle - far / 2]],
        };
        const path = `M${points[this.$state].map(point => point.join(' ')).join('L')}Z`;
        return { outline: path, area: path };
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-arrow-interactive');
    }
}

export class $UndoInteractive extends $ArrowInteractive {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-undo-interactive');
    }
}

export class $RedoInteractive extends $ArrowInteractive {
    override $state = 'right';

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-redo-interactive');
    }
}

export class $SwapInteractive extends $ArrowInteractive {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-swap-interactive');
    }
}

function grid(): { cells: number; width: number } {
    const ratio = typeof devicePixelRatio === 'number' ? devicePixelRatio : 1;
    const line = Math.max(1, Math.round(ratio * .8));
    const room = 11.2 * ratio / line;
    const odd = Math.floor((room - 1) / 2) * 2 + 1;
    const cells = Math.max(11, room - odd > 1 ? odd + 2 : odd);
    return { cells, width: cells * line / ratio };
}

function square(size: number): string {
    return rectangle(.5, .5, size - .5, size - .5);
}

function rectangle(left: number, top: number, right: number, bottom: number): string {
    return `M${left} ${top}H${right}V${bottom}H${left}Z`;
}

function corner(size: number, filled = false): string {
    const path = `M4.5 4.5V.5H${size - .5}V${size - 4.5}H${size - 4.5}`;
    return filled ? `${path}V4.5Z` : path;
}

function bookmark(size: number): Shape {
    const edge = size - .5;
    const path = `M.5 .5H${edge}V${edge}L${size / 2} ${size - third(size)}L.5 ${edge}Z`;
    return { outline: path, area: path };
}

function highlight(size: number): Shape {
    const edge = size - .5;
    return { outline: `${square(size)}M.5 ${size / 2}H${edge}`, area: rectangle(.5, size / 2, edge, edge), whole: square(size) };
}

function third(size: number): number {
    return Math.round((size - 1) / 3) + .5;
}

export const Interactive = $($Interactive);
export const CanonicalInteractive = $($CanonicalInteractive);
export const NotesInteractive = $($NotesInteractive);
export const ReadingInteractive = $($ReadingInteractive);
export const SummaryInteractive = $($SummaryInteractive);
export const FoldInteractive = $($FoldInteractive);
export const FiguresFoldInteractive = $($FiguresFoldInteractive);
export const FocusInteractive = $($FocusInteractive);
export const BookmarkInteractive = $($BookmarkInteractive);
export const RemoveInteractive = $($RemoveInteractive);
export const ResetInteractive = $($ResetInteractive);
export const ArrowInteractive = $($ArrowInteractive);
export const UndoInteractive = $($UndoInteractive);
export const RedoInteractive = $($RedoInteractive);
export const SwapInteractive = $($SwapInteractive);
