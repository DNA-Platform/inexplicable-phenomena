import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Books</Part>
        <Title>
            [[ On Autobiographies ]]
            <Subtitle>Biographies Written by Their Subject</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            An Autobiography is a <Means>$[[ Biography ]]( ./On Biographies )</Means> whose Author is the person that the About on its <Means>$[[ Cover ]]( ./On Covers )</Means> names.
        </Paragraph>
        <Append
            identifier="specification"
            type=".md"
        >
            ![[ specification.md ]]
        </Append>
    </Chapter>
);
