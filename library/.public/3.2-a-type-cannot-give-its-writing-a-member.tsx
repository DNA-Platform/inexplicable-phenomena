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
            Code searches the Annotations of a chapter for a Cover, where a subclass would provide the cover as a member. The package has that member in one place, the cover of a Book, and has no such member on a part. The code in <Means>$[[ On Chapters ]]( Public Reference Manual / On Chapters )</Means> uses this search.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
