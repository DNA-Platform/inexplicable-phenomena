import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Gaps</Part>
        <Title>
            [[ A Type Cannot Change What Its Writing Writes ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A type can wrap its writing, mark it and note on it, and never replace what it renders. The manual's Book renders a front <Means>$[[ in place of what the cover renders ]]( Public Reference Manual / in place of what the cover renders )</Means>; whether that is the pattern or an adapter is open.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
