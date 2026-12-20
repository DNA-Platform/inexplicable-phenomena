import { $, selection } from '@dna-platform/chemistry';
import { $Synopsis as $PublicSynopsis } from '@dna-platform/public';

export class $Synopsis extends $PublicSynopsis {
    override style = selection.div`
        .pa-synopsis .pd-title::before { content: 'Synopsis'; }
    `;
}

export const Synopsis = $($Synopsis);
