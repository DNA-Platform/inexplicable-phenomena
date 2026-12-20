import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Appendices ]]
            <Subtitle>Where a Book Keeps Its Tools</Subtitle>
        </Title>
        <Code
            identifier="table"
            type=".tsx"
        />
        <Paragraph>
            An Appendix is the part of any <Means>$[[ Book ]]( ./On Books )</Means> that holds its tools. It is a <Means>$[[ Part ]]( ./On Parts )</Means> of the <Means>$[[ Table of Contents ]]( ./On Contents )</Means> said to be one, as above, and its Chapters are numbered under a big dot, o1, o2 and on, so that they stand after every numbered Chapter.
        </Paragraph>
        <Paragraph>
            A Chapter of an Appendix reads as a <Means>$[[ Reference Manual ]]( ./On Manuals )</Means> reads, in an <Means>$[[ Editor ]]( ./On Editors )</Means> beside its files, whatever the rest of its Book reads like. So the code of a Reference Manual serves every Appendix, and code that one Book alone needs stands in that Book's Appendix rather than in a manual.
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
