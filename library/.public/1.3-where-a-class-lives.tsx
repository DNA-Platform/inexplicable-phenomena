import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Strategy</Part>
        <Title>
            [[ Where a Class Lives ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            Each class has one location. A class that every library uses is in the package, and the package changes only with the approval of its author. A class that any subject can use is in the <Means>$[[ manual ]]( Public Reference Manual )</Means> of the library, in its own chapter, with its code beside the chapter. A class that only one subject uses is in the manual of that subject. A class that only one book uses is beside that book, or in its appendix.
        </Paragraph>
        <Paragraph>
            A class moves to the manual of the library, together with its theme, when a second subject needs it, and each book of that type then changes one import. A new abstract type is first built in the manual of the library, as the part cover and the appendix were, and it moves into the package after it is approved. Within the hierarchy, a member belongs on the most general class for which it is valid.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
