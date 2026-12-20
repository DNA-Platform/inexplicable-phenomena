import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ A Family Regulates by Expression ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            Where only one of a family may be said at a time, each member takes the others out of expression when it defines, so the last said wins and nothing keeps a flag. The devices of a design are shown <Means>$[[ one at a time ]]( Public Reference Manual / one at a time )</Means>, and so are the navigator's looks.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
