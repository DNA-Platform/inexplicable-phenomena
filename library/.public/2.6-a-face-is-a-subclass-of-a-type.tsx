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
            A look is given by subclassing the type, never the writing it is said of. The manual's Cover is <Means>$[[ a face of the package's Cover ]]( Public Reference Manual / a face of the package's Cover )</Means>, and the chapter it is said of is the same chapter.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
