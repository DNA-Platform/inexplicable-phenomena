import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Section Catalogues ]]
            <Subtitle>A List of the Sections of a Chapter</Subtitle>
        </Title>
        <Paragraph>
            A Section Catalogue is the Sections pane in the Navigator of a book, between the <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means> and the <Means>$[[ Annotation Catalogue ]]( ./On Annotation Catalogues )</Means>, and its head has the same form as theirs. It lists the sections of the current <Means>$[[ Chapter ]]( ./On Chapters )</Means> in order, under the name of the chapter, and each row links to its section. Clicking a row scrolls the Page to that section, and the back button of the browser returns to the previous position. The ◁ and ▷ buttons in the head go to the previous section and the next section. The catalogue ends with a row named resources, closed until a reader clicks it, which lists the files beside the chapter: its code, its examples, its sketches and its tests. Clicking a file that has an address of its own opens it there, and clicking any other file shows it in the Illustrator.
        </Paragraph>
        <Paragraph>
            The catalogue marks the row of the current section with a line at its edge and a filled square, in the same way that the Content Catalogue marks the current chapter. The mark moves to the matching row as the Page scrolls. A chapter with no sections and no files has no Section Catalogue.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
        <Append
            identifier="unit-tests"
            type=".ts"
        >
            ![[ unit-tests.ts ]]
        </Append>
    </Chapter>
);
