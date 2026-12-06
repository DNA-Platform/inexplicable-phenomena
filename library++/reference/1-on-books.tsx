import { Append, Chapter, Paragraph, Part, Title } from '@dna-platform/public';
import { PartCover } from './4-the-parts~code.tsx';
import { Listing } from './12-the-reference-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>On Books</Part>
        <Title>[[ On Books ]]</Title>
        <Paragraph>
            What a book is made of, said once and in one place. A book is a composition of parts, and the canonical part of a book is a chapter; a cover, a synopsis and a table of contents are not generally thought of as chapters, and here they are expressed as special types of chapter.
        </Paragraph>
        <Paragraph>
            The three chapters of this part specify that: the form a chapter prints in, as a grammar and as examples; what the three special chapters change about it; and what a part is, which is the thing you are reading the cover of.
        </Paragraph>
        <Paragraph>
            Beside these words stands an example chapter whose every writing says what it is, so the form can be read as a chapter rather than only as a grammar.
        </Paragraph>
        <Listing />
        <Append
            identifier="example"
            type=".md"
        >
            ![[ example.md ]]
        </Append>
        <Append
            identifier="example"
            type=".tsx"
        >
            ![[ example.tsx ]]
        </Append>
    </Chapter>
);
