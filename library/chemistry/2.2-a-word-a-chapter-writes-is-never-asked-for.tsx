import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Gaps</Part>
        <Title>
            [[ A Word a Chapter Writes Is Never Asked For ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A registration applies only when code calls $. A component that a chapter file uses directly is created from the children of the chapter before any code calls $ for it, so no registration applies to it.
        </Paragraph>
        <Code
            identifier="chapters"
            type=".tsx"
        />
        <Paragraph>
            The library therefore subclasses the class of the package once and exports the subclass under the name that the framework uses, Chapter = $($Chapter), and every chapter imports it from the code of the library. Resolving such a component through $ is a proposal that is on hold.
        </Paragraph>
        <Paragraph>
            In the manual, Book and Chapter are <Means>$[[ subclassed once, at the base ]]( Public Reference Manual / subclassed once, at the base )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="chapters"
            type=".tsx"
        >
            ![[ chapters.tsx ]]
        </Append>
    </Chapter>
);
