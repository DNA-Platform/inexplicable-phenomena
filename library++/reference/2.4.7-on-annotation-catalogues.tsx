import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Annotation Catalogues ]]
            <Subtitle>Everything a Reader Left</Subtitle>
        </Title>
        <Paragraph>
            An Annotation Catalogue stands under the <Means>$[[ Content Catalogue ]]( ./On Content Trees )</Means> in a book's Navigator and lists what a reader has left in the book: the bookmark first, then every highlight, folded figure and note in the order of the book, each with the glyph of the <Means>$[[ Interactive ]]( ./On Interactives )</Means> that made it. A press on one goes to it and unfolds what hides it, ◁ and ▷ go from one to the next, and a press on × takes an <Means>$[[ Interaction ]]( ./On Interactions )</Means> back. A note is the reader's own writing, and only its <Means>$[[ Margin ]]( ./On Margins )</Means> changes it.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
