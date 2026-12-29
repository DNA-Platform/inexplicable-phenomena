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
            A chemical that must run code after it mounts chains that code on this[next]('mount') in its bond constructor, and cleans up when this[next]('unmount') resolves. Each phase is a promise that the component of the chemical resolves, and a phase that has already passed resolves immediately, so this code needs no hook.
        </Paragraph>
        <Code
            identifier="night-light"
            type=".tsx"
        />
        <Paragraph>
            The bond constructor must be synchronous. An await would make it asynchronous: $Chemistry could not check its chain of parent calls, and the chemical would render again when the promise settled.
        </Paragraph>
        <Paragraph>
            The Book of the manual listens for key presses and clicks <Means>$[[ once it is on the page ]]( Public Reference Manual / once it is on the page )</Means>.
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
