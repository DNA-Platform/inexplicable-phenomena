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
            An Annotation Catalogue stands beneath the <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means> in a book's Navigator and is shown as it is: a head of the same make, and rows of one line each, each marked where the tree has its squares with the shape of the <Means>$[[ Interactive ]]( ./On Interactives )</Means> that made it, and each under its chapter or its section the way a chapter stands under its part, folding as the tree's parts fold. The two share the Navigator: a divider between them drags to give either more of it, and a triangle in each head swaps them, each taking the size of the place it moves to, so the annotations can be given the larger. It lists what a reader has left in the book, the bookmark first, then every highlight and note in the order of the book. A press on a row goes to it and unfolds what hides it, and ◁ and ▷ go round them all, the last leading back to the first. Pointing at a mark turns it into an × in a square, in Visual Studio Code Red Light, and a press there deletes it, a note as well as an <Means>$[[ Interaction ]]( ./On Interactions )</Means>.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="browser-tests" />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="browser-tests"
            type=".mjs"
        >
            ![[ browser-tests.mjs ]]
        </Append>
    </Chapter>
);
