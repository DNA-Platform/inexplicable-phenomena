import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Content Catalogues ]]
            <Subtitle>The Table of Contents as a Tree</Subtitle>
        </Title>
        <Code
            identifier="part"
            type=".tsx"
        />
        <Paragraph>
            A Content Catalogue renders a <Means>$[[ Table of Contents ]]( ./On Contents )</Means> as a file tree. In the Table of Contents, each <Means>$[[ Part ]]( ./On Parts )</Means> is a section with a Fold as its heading, as shown above, and each <Means>$[[ Chapter ]]( ./On Chapters )</Means> is an entry in that section.
        </Paragraph>
        <Paragraph>
            The tree expands only the Part that contains the current Chapter. Clicking a Part, or an item in it, expands that level and collapses the other Parts. An arrow expands or collapses only its own level. The current Chapter lists its files if it has more than one.
        </Paragraph>
        <Paragraph>
            In the Navigator, the <Means>$[[ Section Catalogue ]]( ./On Section Catalogues )</Means> of the current chapter and the <Means>$[[ Annotation Catalogue ]]( ./On Annotation Catalogues )</Means> are below the Content Catalogue. The three are the Contents, Sections and Annotations panes, and each pane has a head of the same form.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="part"
            type=".tsx"
        >
            ![[ part.tsx ]]
        </Append>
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
