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
            In a family where only one member can be set at a time, each member removes the other members from expression when it is defined. The member that was set last is therefore the one expressed, and the code does not store a flag. The devices of a design are shown <Means>$[[ one at a time ]]( Public Reference Manual / one at a time )</Means>, and the looks of the navigator work in the same way.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
