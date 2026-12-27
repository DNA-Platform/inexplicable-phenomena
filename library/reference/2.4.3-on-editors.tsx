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
            A <Means>$[[ Reference Manual ]]( ./On Manuals )</Means> is read in an Editor, with the <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means> on the left, the words in the middle and the files on the right. A Book is read in the Editor when it carries Editor Mode, as above, which a Reference Manual does.
        </Paragraph>
        <Paragraph>
            A Chapter of any Book's <Means>$[[ Appendix ]]( ./On Appendices )</Means> is read in the Editor as well. In a narrower window the Illustrator is beneath the chapter, under the words, and on a phone the Navigator is put away and room is left at the right of the words for the margin's Interactives.
        </Paragraph>
        <Paragraph>
            A Book opens from its <Means>$[[ Cover ]]( ./On Covers )</Means> in one transition. The Cover fades where it stands, and only when it has gone do the Running Head, the Navigator, the words and the Illustrator arrive, together and in one fade. The two are never on the screen at once.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="browser-tests" />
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
            identifier="browser-tests"
            type=".mjs"
        >
            ![[ browser-tests.mjs ]]
        </Append>
    </Chapter>
);
