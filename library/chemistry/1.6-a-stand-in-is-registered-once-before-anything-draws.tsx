import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ A Stand-In Is Registered Once, Before Anything Draws ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A registration is one line at the top level of a module. It names the stand-in for a component within a class. $(Book, PublicTheme)(Theme) means: within a Book, a request for PublicTheme resolves to the Theme of the library. The base Book requests its theme when it is defined, so every Book gets the Theme of the library.
        </Paragraph>
        <Code
            identifier="candle"
            type=".tsx"
        />
        <Paragraph>
            A registration is configuration, and $Chemistry rejects a registration made during a render. A subclass inherits the registrations of its base class unless it makes its own, as Design registers the Design Theme.
        </Paragraph>
        <Paragraph>
            The manual describes a registration as <Means>$[[ a stand-in for a component within a class ]]( Public Reference Manual / a stand-in for a component within a class )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="candle"
            type=".tsx"
        >
            ![[ candle.tsx ]]
        </Append>
    </Chapter>
);
