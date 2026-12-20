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

export class $CanonicalInteractive extends $Interactive {
    override container(props: ContainerProps): ReactNode {
        return super.container({ title: undefined, ...props });
    }

    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-canonical-interactive');
    }
}

export class $NotesInteractive extends $Interactive {
    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-notes-interactive');
    }
}

export class $ReadingInteractive extends $Interactive {
    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-reading-interactive');
    }
}

export class $SummaryInteractive extends $Interactive {
    $hold: ((held: boolean) => void) | undefined = undefined;

    override container(props: ContainerProps): ReactNode {
        return super.container({ onPointerDown: event => this.down(event), onLostPointerCapture: () => this.$hold?.(false), ...props });
    }

    override write(): ReactNode {
        return null;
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

export class $FoldInteractive extends $Interactive {
    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-fold-interactive');
    }
}

export class $FiguresFoldInteractive extends $Interactive {
    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-figures-fold-interactive');
    }
}

export class $FocusInteractive extends $Interactive {
    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-focus-interactive');
    }
}

export class $BookmarkInteractive extends $Interactive {
    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-bookmark-interactive');
    }
}

export class $ResetInteractive extends $Interactive {
    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-reset-interactive');
    }
}

export class $UndoInteractive extends $Interactive {
    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-undo-interactive');
    }
}

export class $RedoInteractive extends $Interactive {
    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-redo-interactive');
    }
}

export class $SwapInteractive extends $Interactive {
    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-swap-interactive');
    }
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
export const ResetInteractive = $($ResetInteractive);
export const UndoInteractive = $($UndoInteractive);
export const RedoInteractive = $($RedoInteractive);
export const SwapInteractive = $($SwapInteractive);
