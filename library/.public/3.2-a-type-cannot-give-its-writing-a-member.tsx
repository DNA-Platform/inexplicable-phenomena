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
            Code searches a chapter's annotations for a Cover where a subclass would offer the cover as a member. The package has that member once on the whole, a book's cover, and nowhere on the part; the code in <Means>$[[ On Chapters ]]( Public Reference Manual / On Chapters )</Means> searches that way.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
