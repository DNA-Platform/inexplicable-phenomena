import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ A Theme Reaches Every Rule Through the Chemical That Provides It ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A theme is a class whose fields are its values. A chemical whose theme differs from the one it was handed provides its own to everything it draws, and each styled rule reads a value through it, as theme.ink.
        </Paragraph>
        <Code
            identifier="night-theme"
            type=".tsx"
        />
        <Paragraph>
            A field written on the theme repaints every rule that read it.
        </Paragraph>
        <Paragraph>
            In the manual, a Book that needs a look of its own <Means>$[[ has a Theme of its own ]]( Public Reference Manual / has a Theme of its own )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="night-theme"
            type=".tsx"
        >
            ![[ night-theme.tsx ]]
        </Append>
    </Chapter>
);
