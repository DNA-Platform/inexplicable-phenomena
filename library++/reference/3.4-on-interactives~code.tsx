import { MouseEvent, ReactNode } from 'react';
import { $, $Chemical } from '@dna-platform/chemistry';
import { $Word, ContainerProps } from '@dna-platform/public';

export class $Interactive extends $Word {
    $label = '';

    $Interactive(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ type: 'button', 'aria-label': this.$label, ...props });
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-interactive');
    }
}

export class $CanonicalInteractive extends $Interactive {
    $pressed = false;
    $press: ((event: MouseEvent<HTMLElement>) => void) | undefined = undefined;

    override container(props: ContainerProps): ReactNode {
        return super.container({ 'aria-pressed': this.$pressed, onClick: event => this.$press?.(event), ...props });
    }

    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-canonical-interactive');
    }
}

export const Interactive = $($Interactive);
export const CanonicalInteractive = $($CanonicalInteractive);
