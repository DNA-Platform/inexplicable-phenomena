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
            Each class has one place. What every library is made of is the package, which changes only on its author's word. What any subject may keep is in the library's <Means>$[[ manual ]]( Public Reference Manual )</Means>, one chapter each with its code beside it. What only one subject has is in that subject's own manual. What one book alone needs stands beside that book, or in its appendix.
        </Paragraph>
        <Paragraph>
            A class moves to the library's manual, with its theme, when a second subject would borrow it, and each book of that type changes one import. A new abstract type is built in the library's manual first, as the part cover and the appendix were, and lifted into the package when it is approved. Inside the hierarchy, a member stands on the most general class it is true of.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
