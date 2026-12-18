import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ State Shared Across a Page Is an Atom Made Once ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            State a page shares is an atom: a subclass of $Atom constructed once in its module, as journey = new $Journey(). Every construction answers its class's one instance, kept in the browser under the class's name.
        </Paragraph>
        <Code
            identifier="lights"
            type=".tsx"
        />
        <Paragraph>
            Any chemical reads it with no subscription written, and a chemical that read it while drawing is drawn again when it changes, through its methods or by a write to a field.
        </Paragraph>
        <Paragraph>
            The manual's Journey is <Means>$[[ kept in the browser ]]( Public Reference Manual / kept in the browser )</Means>, and every Book reads it.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="lights"
            type=".tsx"
        >
            ![[ lights.tsx ]]
        </Append>
    </Chapter>
);
