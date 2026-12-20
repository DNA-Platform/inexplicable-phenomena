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
            A registration answers only an ask, and a word a chapter writes is made from the chapter's children before any code asks for it, so no registration reaches it.
        </Paragraph>
        <Code
            identifier="chapters"
            type=".tsx"
        />
        <Paragraph>
            So the library subclasses the package's class once and exports it under the framework's name, Chapter = $($Chapter), and every chapter imports it from the library's code. Asking there is a pitch, parked.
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
