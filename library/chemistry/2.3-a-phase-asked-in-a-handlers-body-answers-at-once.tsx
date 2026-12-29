import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Gaps</Part>
        <Title>
            [[ A Phase Asked in a Handler's Body Answers at Once ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            The writes of a handler render only after the handler returns, and this[next] resolves on the phase of the chemical that calls it. A call to this[next]('layout') in the body of a handler therefore resolves immediately, before the render that the write causes.
        </Paragraph>
        <Code
            identifier="drawer"
            type=".tsx"
        />
        <Paragraph>
            A call made after one yield resolves after the render, provided that the write caused the calling chemical to render.
        </Paragraph>
        <Paragraph>
            The Tab of the manual, <Means>$[[ a Switch in a family ]]( Public Reference Manual / a Switch in a family )</Means>, keeps the bar of its listing in view after a click. It waits two animation frames and then finds the bar by its class name.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="drawer"
            type=".tsx"
        >
            ![[ drawer.tsx ]]
        </Append>
    </Chapter>
);
