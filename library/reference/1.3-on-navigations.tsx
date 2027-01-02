import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Navigations ]]
            <Subtitle>Links to the Previous and Next Chapters</Subtitle>
        </Title>
        <Code
            identifier="words"
            type=".tsx"
        />
        <Paragraph>
            Every <Means>$[[ Chapter ]]( ./On Chapters )</Means> has a position in the order of its Book. At the top and at the bottom of a Chapter, three links go to the previous Chapter, the <Means>$[[ Table of Contents ]]( ./On Contents )</Means> and the next Chapter. Every Chapter except the <Means>$[[ Cover ]]( ./On Covers )</Means> has these links. On the Table of Contents, the first link goes to the Cover.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="words"
            type=".tsx"
        >
            ![[ words.tsx ]]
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
