import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Gaps</Part>
        <Title>
            [[ A Type Cannot Give Its Writing a Member ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            Code asks a chapter which of its annotations is a Cover where a subclass would offer the cover as a member. The package answers once on the whole, a book's cover, and nowhere on the part; <Means>$[[ On Chapters ]]( Public Reference Manual / On Chapters )</Means> asks it that way.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
