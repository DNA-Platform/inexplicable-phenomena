import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Appendices ]]
            <Subtitle>What a Book Alone Needs</Subtitle>
        </Title>
        <Code
            identifier="table"
            type=".tsx"
        />
        <Paragraph>
            An Appendix is the part of any <Means>$[[ Book ]]( ./On Books )</Means> that contains what the Book alone needs, most often the tests of its own chapters. It is a <Means>$[[ Part ]]( ./On Parts )</Means> of the <Means>$[[ Table of Contents ]]( ./On Contents )</Means> declared as one, as above, with a cover of its own titled Appendix, numbered under a big dot, o1, and its Chapters o1.1, o1.2 and on, so that it comes after every numbered Chapter.
        </Paragraph>
        <Paragraph>
            The Appendix is not one of the Chapters. A Book's standard Chapters stand together under Chapters, and the Appendix stands beside them, at the same level, never among them.
        </Paragraph>
        <Paragraph>
            A Chapter of an Appendix reads as a <Means>$[[ Reference Manual ]]( ./On Manuals )</Means> reads, in an <Means>$[[ Editor ]]( ./On Editors )</Means> beside its files, whatever the rest of its Book reads like. So the code of a Reference Manual serves every Appendix, and code that one Book alone needs stands in that Book's Appendix rather than in a manual. An Appendix is closed: nothing outside its Book uses what stands there, and nothing subclasses it. Code another Book could build on stands in a manual.
        </Paragraph>
        <Listing />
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
    </Chapter>
);
