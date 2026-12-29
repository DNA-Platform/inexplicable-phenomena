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
            A theme is a class whose fields are its values. A chemical whose theme differs from the theme that it received provides its own theme to everything that it renders, and each styled rule reads a value from the theme, as in theme.ink.
        </Paragraph>
        <Code
            identifier="night-theme"
            type=".tsx"
        />
        <Paragraph>
            A write to a field of the theme updates every rule that read that field.
        </Paragraph>
        <Paragraph>
            In the manual, a Book that needs a different look <Means>$[[ has a Theme of its own ]]( Public Reference Manual / has a Theme of its own )</Means>.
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
