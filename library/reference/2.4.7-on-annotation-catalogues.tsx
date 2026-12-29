import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Annotation Catalogues ]]
            <Subtitle>A List of the Annotations in a Book</Subtitle>
        </Title>
        <Paragraph>
            An Annotation Catalogue is the Annotations pane in the Navigator of a book, below the <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means>. It has a head of the same form as the Content Catalogue and rows of one line each. Each row starts with the shape of the <Means>$[[ Interactive ]]( ./On Interactives )</Means> that created its annotation, in the position where the tree has its squares. Each row is under its chapter or its section, in the same way that a chapter is under its part in the tree, and these groups collapse as the parts of the tree do. The Content Catalogue and the Annotation Catalogue share the height of the Navigator. Dragging the divider between them resizes both, and a triangle in each head swaps the two, each taking the size of the position that it moves to, so the annotations can have the larger space. The catalogue lists the annotations in the book: the bookmarks first, then every highlight and note, each group in the order of the book. Clicking a row scrolls to its annotation and expands any fold that hides it. The ◁ and ▷ buttons step through all the rows and wrap around from the last row to the first. Pointing at the shape of a row changes it to an × in a square, in Visual Studio Code Red Light, and clicking the × deletes the annotation of that row, whether it is a note or an <Means>$[[ Interaction ]]( ./On Interactions )</Means>.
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
