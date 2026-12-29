import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Contents ]]
            <Subtitle>The Parts and Chapters of a Book, in Order</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            A Table of Contents lists the <Means>$[[ Parts ]]( ./On Parts )</Means> and <Means>$[[ Chapters ]]( ./On Chapters )</Means> of its Book in their order, and in a parenthesis it lists the Book's <Means>$[[ Cover ]]( ./On Covers )</Means>, its <Means>$[[ Synopsis ]]( ./On Synopses )</Means> and itself.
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
