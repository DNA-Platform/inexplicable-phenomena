import { $, selection } from '@dna-platform/chemistry';
import { $Chapter, $Paragraph, $Parenthetical, $Reference, $Section, $TableOfContents as $PublicTableOfContents, $Writing } from '@dna-platform/public';
import { $Index } from './2.4.10-on-indexes~code.tsx';

export class $TableOfContents extends $PublicTableOfContents {
    override style = selection.nav.withConfig({ componentId: 'contents-style' })`
        .pa-table-of-contents .pd-paragraph { margin-block: calc(${({ theme }) => theme.space} / 4); }
        .pa-table-of-contents .pd-heading { font-size: 1em; margin-block: 0 calc(${({ theme }) => theme.space} / 4); }
        .pa-table-of-contents .pd-section > :not(:first-child) { margin-inline-start: ${({ theme }) => theme.space}; }
        .pa-table-of-contents a.pa-reference { color: ${({ theme }) => theme.ink}; text-decoration-line: none; }
        .pa-table-of-contents .pa-content { color: ${({ theme }) => theme.ink}; }
    `;
    protected _chapters?: $Chapter[];
    get chapters(): $Chapter[] {
        if (this._chapters !== undefined) return this._chapters;
        const { cover, synopsis, table, text } = this.book ?? {};
        const chapters = text?.find($Chapter) ?? [];
        const places = new Map(chapters.map(chapter => [chapter.mention?.identifier, chapter]));
        const named = (writing: $Writing): $Chapter[] => writing.is($Parenthetical) ? [] : [
            ...writing.annotations.find($Reference).flatMap(({ identifier }) => places.get(identifier) ?? []),
            ...writing.text.find($Writing).flatMap(named),
        ];
        const contents = table?.text.find($Section).flatMap(named) ?? [];
        return this._chapters = [...new Set([cover, synopsis, table, ...contents, ...chapters])].filter(chapter => chapter !== undefined);
    }
    get index(): Map<string, $Chapter> {
        const within = (section: $Section): $Index[] => [
            ...section.text.find($Paragraph).flatMap(paragraph => paragraph.annotations.find($Index)),
            ...section.text.find($Section).flatMap(within),
        ];
        const indexes = this.book?.table?.text.find($Section).flatMap(within) ?? [];
        const chapters = new Map(this.book?.text.find($Chapter).map(chapter => [chapter.mention?.identifier, chapter]));
        return new Map(indexes.flatMap(({ names }) => names).flatMap(({ name, identifier }): [string, $Chapter][] => {
            const chapter = chapters.get(identifier);
            return chapter === undefined ? [] : [[name, chapter]];
        }));
    }
}

export const TableOfContents = $($TableOfContents);
