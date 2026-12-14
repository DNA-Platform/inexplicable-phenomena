import { Append, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { PartCover } from './1.4-on-parts~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>On Chapters</Part>
        <Title>
            [[ On Chapters ]]
            <Subtitle>Which Describe Themselves</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            The library is closed under books, which means that everything there is to know about the library can be found in one
            of its books, including the code used to create this site. Much of it is in this <Means>$[[ Reference Manual ]]( ./On Manuals )</Means>, or in
            the <Means>$[[ Appendix ]]( ./On Appendices )</Means> of any <Means>$[[ Book ]]( ./On Books )</Means>.
        </Paragraph>
        <Paragraph>
            A <Means>$[[ Cover ]]( ./On Covers )</Means> is a type of <Means>$[[ Chapter ]]( ./On Chapters )</Means>. So is a <Means>$[[ Synopsis ]]( ./On Synopses )</Means>, and so is
            a <Means>$[[ Table of Contents ]]( ./On Contents )</Means>. Each is <Mention>[[[ a type said of one Chapter ]]]</Mention>, never a subclass of it.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="specification"
            type=".md"
        >
            ![[ specification.md ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
