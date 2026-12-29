import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ The Layout Reads Types ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            The layout of a Book reads the type of each Writing and renders the Writing according to that type. The Book of the manual renders a front for the chapter that has Cover, and it <Means>$[[ renders its running head itself ]]( Public Reference Manual / A Book renders its Running Head itself )</Means> from the current chapter.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
