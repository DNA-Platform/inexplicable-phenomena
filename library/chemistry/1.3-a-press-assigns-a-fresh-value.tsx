import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ A Press Assigns a Fresh Value ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A click handler is a method of the chemical, passed to onClick directly or through an arrow function. It assigns a new value to the field that stores the state, and it never mutates the old value in place.
        </Paragraph>
        <Code
            identifier="switchboard"
            type=".tsx"
        />
        <Paragraph>
            $Chemistry binds every method that has a reactive name. It detects each write and compares the new value with the old value, so a write of an equal value renders nothing. It renders all the writes of one handler together, once, when the handler returns.
        </Paragraph>
        <Paragraph>
            The Switch of the manual is <Means>$[[ a word shown as a button ]]( Public Reference Manual / a word shown as a button )</Means>, and its click handler assigns a new list to the annotations of its Book.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="switchboard"
            type=".tsx"
        >
            ![[ switchboard.tsx ]]
        </Append>
    </Chapter>
);
