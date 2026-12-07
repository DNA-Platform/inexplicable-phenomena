import { ReactNode } from 'react';
import { $, $Chemical } from '@dna-platform/chemistry';
import { $Code, $Paragraph } from '@dna-platform/public';

export class $Inset extends $Code {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-inset');
    }
}

export class $Example extends $Paragraph {
    $source = '';
    $prints = '';

    $Example(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const Inset = $(inset);
        return (
            <>
                <Inset
                    identifier={this.$source}
                    type=".txt"
                    language="typescript"
                />
                <Inset
                    identifier={this.$prints}
                    type=".md"
                    language="markdown"
                />
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-example');
    }
}

export const Inset = $($Inset);
export const Example = $($Example);

const inset = Inset;
