import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ Work on the Page Waits for a Phase, Not a Hook ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A chemical that needs the page chains its work on this[next]('mount') in its bond constructor, and takes it down when this[next]('unmount') resolves. Each phase is a promise its own component keeps, and one already passed answers at once, so the work needs no hook.
        </Paragraph>
        <Code
            identifier="night-light"
            type=".tsx"
        />
        <Paragraph>
            The bond constructor stays synchronous. An await would make it asynchronous: its chain would go unchecked, and the chemical would be drawn again when the promise settled.
        </Paragraph>
        <Paragraph>
            The manual's Book hears its reader's keys and presses <Means>$[[ once it is on the page ]]( Public Reference Manual / once it is on the page )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="night-light"
            type=".tsx"
        >
            ![[ night-light.tsx ]]
        </Append>
    </Chapter>
);
