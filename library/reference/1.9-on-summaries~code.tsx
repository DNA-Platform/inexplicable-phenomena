import { ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Summary as $PublicSummary, html } from '@dna-platform/public';

export class $Summary extends $PublicSummary {
    override note(): ReactNode {
        return (
            <span className="pd-summary">
                <span className="pd-summary-words">
                    {html.copy(this.text).trim()}
                </span>
            </span>
        );
    }
}

export const Summary = $($Summary);
