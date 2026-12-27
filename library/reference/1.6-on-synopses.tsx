import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Synopses ]]
            <Subtitle>Which Fit a Book in a Paragraph</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            A Synopsis is one paragraph on what its Book is, and a <Means>$[[ Subject Catalogue ]]( ./On Subject Catalogues )</Means> has the Synopsis of each Book it catalogues.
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
