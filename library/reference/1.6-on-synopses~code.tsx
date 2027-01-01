import { $, selection } from '@dna-platform/chemistry';
import { $Synopsis as $PublicSynopsis } from '@dna-platform/public';

export class $Synopsis extends $PublicSynopsis {
    override style = selection.div.withConfig({ componentId: 'synopsis-style' })`
        .pa-synopsis .pd-title::after { content: 'Synopsis'; display: block; order: 1; flex-basis: 100%; font-size: ${({ theme }) => theme.size}; font-style: italic; line-height: 1.4; margin-block-start: calc(${({ theme }) => theme.space} / 3); color: color-mix(in srgb, ${({ theme }) => theme.slate} 82%, ${({ theme }) => theme.paper}); }
    `;
}

export const Synopsis = $($Synopsis);
