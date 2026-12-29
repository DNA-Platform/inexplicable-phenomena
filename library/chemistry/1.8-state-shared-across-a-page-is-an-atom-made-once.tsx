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
            State that is shared across a page is an atom: a subclass of $Atom that its module constructs once, as in journey = new $Journey(). Every call to the constructor returns the single instance of the class, and $Chemistry stores that instance in the browser under the name of the class.
        </Paragraph>
        <Code
            identifier="lights"
            type=".tsx"
        />
        <Paragraph>
            Any chemical can read an atom without an explicit subscription. A chemical that read the atom during a render renders again when the atom changes, whether a method of the atom or a direct write to a field makes the change.
        </Paragraph>
        <Paragraph>
            The Journey of the manual is <Means>$[[ kept in the browser ]]( Public Reference Manual / kept in the browser )</Means>, and every Book reads it.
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
