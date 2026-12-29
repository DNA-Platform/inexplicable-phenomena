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
            A type can wrap its Writing in a layer, add a class to it and render a note on it, but it cannot replace the content that the Writing renders. The Book of the manual renders a front <Means>$[[ in place of what the cover renders ]]( Public Reference Manual / in place of what the cover renders )</Means>. Whether that is the intended pattern or an adapter is undecided.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
