import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Books</Part>
        <Title>
            [[ On Biographies ]]
            <Subtitle>Which Someone Else Writes</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            A Biography is a <Means>$[[ Book ]]( ./On Books )</Means> about a life, by an author other than the person it is about. It is About itself, which makes it a <Means>$[[ Subject ]]( ./On Subjects )</Means> too.
        </Paragraph>
        <Append
            identifier="specification"
            type=".md"
        >
            ![[ specification.md ]]
        </Append>
    </Chapter>
);
