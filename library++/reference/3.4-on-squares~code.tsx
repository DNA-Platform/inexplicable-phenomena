import { MouseEvent, ReactNode } from 'react';
import { $, $Chemical } from '@dna-platform/chemistry';
import { $Word, ContainerProps } from '@dna-platform/public';

export class $Square extends $Word {
    $pressed = false;
    $label = '';
    $press: ((event: MouseEvent<HTMLElement>) => void) | undefined = undefined;

    $Square(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ type: 'button', 'aria-pressed': this.$pressed, 'aria-label': this.$label, onClick: event => this.$press?.(event), ...props });
    }

    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-square');
    }
}

export const Square = $($Square);
