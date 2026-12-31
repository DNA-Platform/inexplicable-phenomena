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
            <Subtitle>The Types of Chapter Every Book Requires</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            The library is closed under books, which means that everything there is to know about the library can be found in one
            of its books, including the code used to create this site. Much of it is in this <Means>$[[ Reference Manual ]]( ./On Manuals )</Means>, or in
            the <Means>$[[ Appendix ]]( ./On Appendices )</Means> of any <Means>$[[ Book ]]( ./On Books )</Means>.
        </Paragraph>
        <Paragraph>
            A <Means>$[[ Cover ]]( ./On Covers )</Means>, a <Means>$[[ Synopsis ]]( ./On Synopses )</Means> and a <Means>$[[ Table of Contents ]]( ./On Contents )</Means> are types of <Means>$[[ Chapter ]]( ./On Chapters )</Means>.
            Each is <Mention>[[[ a type on one Chapter ]]]</Mention>, and none is a subclass of Chapter.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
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
        <Append
            identifier="unit-tests"
            type=".ts"
        >
            ![[ unit-tests.ts ]]
        </Append>
    </Chapter>
);
