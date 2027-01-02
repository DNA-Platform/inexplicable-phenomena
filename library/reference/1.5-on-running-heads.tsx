import { Append, Code, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Running Heads ]]
            <Subtitle>The Name of the Book at the Top of Every Chapter</Subtitle>
        </Title>
        <Code
            identifier="head"
            type=".tsx"
        />
        <Paragraph>
            A Running Head is the name of the <Means>$[[ Book ]]( ./On Books )</Means> at the top of every <Means>$[[ Chapter ]]( ./On Chapters )</Means>, followed by a square. The name links to the Chapter at which the Book starts, or to the Cover from the Table of Contents, and the square links to the <Means>$[[ Cover ]]( ./On Covers )</Means>.
        </Paragraph>
        <Paragraph>
            <Mention>[[[ A Book renders its Running Head itself ]]]</Mention>, as above, so no Chapter declares one.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="head"
            type=".tsx"
        >
            ![[ head.tsx ]]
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
    </Chapter>
);
