import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Editors ]]
            <Subtitle>A Layout with the Code Beside the Text</Subtitle>
        </Title>
        <Code
            identifier="book"
            type=".tsx"
        />
        <Paragraph>
            A <Means>$[[ Reference Manual ]]( ./On Manuals )</Means> has the Editor layout: the <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means> on the left, the text in the middle and the files on the right. A Book has the Editor layout when it has Editor Mode, as shown above. A Reference Manual has Editor Mode. The wheel over the Navigator or the Illustrator scrolls that region alone, and the Page does not move when that region reaches its end.
        </Paragraph>
        <Paragraph>
            A Chapter of any Book's <Means>$[[ Appendix ]]( ./On Appendices )</Means> also has the Editor layout. In a narrower window the Illustrator is below the text of the chapter. On a phone the Navigator is hidden, and space remains to the right of the text for the Interactives of the margin. No region is wider than the screen on any device, and none grows wider when a reader sets larger letters in the browser.
        </Paragraph>
        <Paragraph>
            A Book opens from its <Means>$[[ Cover ]]( ./On Covers )</Means> in one transition. The Cover fades out in place. After it has gone, the Running Head, the Navigator, the text and the Illustrator fade in together. The Cover and the Chapter are never on the screen at the same time.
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
        <Append
            identifier="unit-tests"
            type=".ts"
        >
            ![[ unit-tests.ts ]]
        </Append>
        <Append
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);
