import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Editors ]]
            <Subtitle>Which Put the Code Beside the Words</Subtitle>
        </Title>
        <Code
            identifier="book"
            type=".tsx"
        />
        <Paragraph>
            A <Means>$[[ Reference Manual ]]( ./On Manuals )</Means> is read two ways: in an Editor, with the <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means> on the left, the words in the middle and the files on the right, and in book view, as a page. A Book reads in the Editor by default when it says so, as above, which is what a Reference Manual does.
        </Paragraph>
        <Paragraph>
            The little square before the Book's name in the <Means>$[[ Running Head ]]( ./On Running Heads )</Means> switches between the two, and in book view it holds a second square. A Chapter of any Book's <Means>$[[ Appendix ]]( ./On Appendices )</Means> is read in the Editor as well. In a narrower window the Illustrator stands beneath the chapter, under the words, and on a phone the Navigator is put away and the words keep room at their right for the margin's Interactives.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="book"
            type=".tsx"
        >
            ![[ book.tsx ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
