import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Synopses ]]
            <Subtitle>A One-Paragraph Description of a Book</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            A Synopsis is a one-paragraph description of its Book, and a <Means>$[[ Subject Catalogue ]]( ./On Subject Catalogues )</Means> contains the Synopsis of each Book that it catalogues.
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
        <Append
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);
