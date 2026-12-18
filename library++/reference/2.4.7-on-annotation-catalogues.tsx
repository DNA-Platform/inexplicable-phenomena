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
            An Annotation Catalogue is docked at the foot of a book's Navigator, under the <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means> and drawn as it is: a head of the same make, and rows of one line each, each marked where the tree has its squares with the shape of the <Means>$[[ Interactive ]]( ./On Interactives )</Means> that made it. It is only as tall as what it lists, grows up to the end of the tree as it fills, and scrolls after that. It lists what a reader has left in the book, the bookmark first, then every highlight and note in the order of the book under the heading of its section. A press on a row goes to it and unfolds what hides it, and ◁ and ▷ go round them all, the last leading back to the first. Pointing at a mark turns it into an × in a square, in Visual Studio Code Red Light, and a press there deletes it, a note as well as an <Means>$[[ Interaction ]]( ./On Interactions )</Means>.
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
