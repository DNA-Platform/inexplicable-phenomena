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
            A writing's type is what it is, and the book's layout renders it by that type. The manual's Book renders a front for the chapter that is a Cover, and <Means>$[[ renders its running head itself ]]( Public Reference Manual / A Book renders its Running Head itself )</Means> from the chapter that is open.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
