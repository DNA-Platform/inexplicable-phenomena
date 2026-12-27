import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Navigations ]]
            <Subtitle>Which Point Both Ways</Subtitle>
        </Title>
        <Code
            identifier="words"
            type=".tsx"
        />
        <Paragraph>
            Every <Means>$[[ Chapter ]]( ./On Chapters )</Means> has a place in the order of its Book. Above it and below it, three marks go to the Chapter before it, the <Means>$[[ Table of Contents ]]( ./On Contents )</Means> and the Chapter after it, and every Chapter but the <Means>$[[ Cover ]]( ./On Covers )</Means> carries them. On the Table of Contents itself, the first goes back to the Cover.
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
    </Chapter>
);
