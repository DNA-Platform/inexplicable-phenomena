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
            A press is a method of the chemical, handed to onClick itself or through an arrow, that writes a fresh value to the field holding the state, never changing the old value in place.
        </Paragraph>
        <Code
            identifier="switchboard"
            type=".tsx"
        />
        <Paragraph>
            $Chemistry binds every method with a reactive name, hears a write and compares it by value, so an equal value draws nothing, and it draws all one press wrote once, when the press returns.
        </Paragraph>
        <Paragraph>
            The manual's Switch is <Means>$[[ a word a reader presses ]]( Public Reference Manual / a word a reader presses )</Means>, and its press writes its Book's annotations as a new list.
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
