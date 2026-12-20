import { ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Author, $Word, binder, html } from '@dna-platform/public';

export class $Signature extends $Word {
    get name(): string { return html.copy(this.text).trim(); }

    override write(): ReactNode {
        return this.name;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-signature');
    }
}

export const Signature = $($Signature);
const signature = Signature;

const identityBook = binder.reference('$[[ Public Identity ]]');

export const signatureOf = (author: $Author | undefined): ReactNode => {
    if (author === undefined || identityBook === undefined || author.means?.identifier !== identityBook.identifier) return undefined;
    const Signature = $(signature);
    return <Signature>{author.name}</Signature>;
};
