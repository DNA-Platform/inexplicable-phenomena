import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Specifications ]]
            <Subtitle>An Example of the Head of a Chapter</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            A Specification is an example of the head of a <Means>$[[ Chapter ]]( ./On Chapters )</Means> of one type, with a description to the right of each field.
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
