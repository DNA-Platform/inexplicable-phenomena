import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Books</Part>
        <Title>
            [[ On Subjects ]]
            <Subtitle>Which Are Books About Books</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            A Subject is a <Means>$[[ Book ]]( ./On Books )</Means> that says what it is About on its <Means>$[[ Cover ]]( ./On Covers )</Means>, and the Books filed under it are catalogued in it.
        </Paragraph>
        <Append
            identifier="specification"
            type=".md"
        >
            ![[ specification.md ]]
        </Append>
    </Chapter>
);
