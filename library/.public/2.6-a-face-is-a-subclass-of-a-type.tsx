import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ A Face Is a Subclass of a Type ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            To give a type a different look, subclass the type and not the Writing that has it. The Cover of the manual is <Means>$[[ a face of the package's Cover ]]( Public Reference Manual / a face of the package's Cover )</Means>, and the class of the chapter that carries it does not change.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
