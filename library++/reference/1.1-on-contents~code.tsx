import { $, selection } from '@dna-platform/chemistry';
import { $TableOfContents as $PublicTableOfContents } from '@dna-platform/public';

export class $TableOfContents extends $PublicTableOfContents {
    override style = selection.nav`
        .pa-table-of-contents .pd-paragraph { margin-block: calc(${({ theme }) => theme.space} / 4); }
        .pa-table-of-contents .pd-heading { font-size: 1em; margin-block: 0 calc(${({ theme }) => theme.space} / 4); }
        .pa-table-of-contents .pd-section > :not(:first-child) { margin-inline-start: ${({ theme }) => theme.space}; }
        .pa-table-of-contents a.pa-reference { color: ${({ theme }) => theme.ink}; text-decoration-line: none; }
        .pa-table-of-contents .pa-content { color: ${({ theme }) => theme.ink}; }
    `;
}

export const TableOfContents = $($TableOfContents);
