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
            What a handler writes is drawn only after the handler returns, and this[next] answers the asking chemical's own phase, so this[next]('layout') asked in the handler's body answers at once, before the draw its write causes.
        </Paragraph>
        <Code
            identifier="drawer"
            type=".tsx"
        />
        <Paragraph>
            Asked after one yield it answers after the draw, provided the write reacted the chemical that asks.
        </Paragraph>
        <Paragraph>
            The manual's Tab, <Means>$[[ a Switch in a family ]]( Public Reference Manual / a Switch in a family )</Means>, keeps its listing's bar in view after a press by waiting two frames and then finding the bar by its class.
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
