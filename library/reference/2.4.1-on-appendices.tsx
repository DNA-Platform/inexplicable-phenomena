import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Appendices ]]
            <Subtitle>Code That Only One Book Uses</Subtitle>
        </Title>
        <Code
            identifier="table"
            type=".tsx"
        />
        <Paragraph>
            An Appendix is the part of any <Means>$[[ Book ]]( ./On Books )</Means> that contains code that only that Book uses: what several of its chapters share, or the whole Book, and the tests of that. It is a <Means>$[[ Part ]]( ./On Parts )</Means> of the <Means>$[[ Table of Contents ]]( ./On Contents )</Means>, declared as shown above. Its cover has the title Appendix and the number o1, and its Chapters are numbered o1.1, o1.2 and so on, so the Appendix comes after every numbered Chapter.
        </Paragraph>
        <Paragraph>
            The Appendix is not one of the Chapters. The Table of Contents lists the standard Chapters of a Book under Chapters, and lists the Appendix next to that group, at the same level.
        </Paragraph>
        <Paragraph>
            A Chapter of an Appendix has the layout of a <Means>$[[ Reference Manual ]]( ./On Manuals )</Means>: an <Means>$[[ Editor ]]( ./On Editors )</Means> with the files of the Chapter beside the text, whatever layout the rest of its Book has. The code of a Reference Manual therefore works for every Appendix, and code that only one Book uses is in the Appendix of that Book and not in a manual. An Appendix is closed: no code outside its Book uses or subclasses the code in it. Code that another Book could reuse belongs in a Reference Manual.
        </Paragraph>
        <Paragraph>
            A figure takes its file from its own chapter or from the Appendix of its book. A file beside a chapter belongs to that chapter alone, and a file in the Appendix is shared, so it carries no chapter's name.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
        <Append
            identifier="table"
            type=".tsx"
        >
            ![[ table.tsx ]]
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
