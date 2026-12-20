import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Gaps</Part>
        <Title>
            [[ An Atom Keeps Only Strings, Numbers, Booleans and Null ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            An atom keeps a field in the browser only while it holds a string, a number, a boolean or null, and a field holding anything else is let go without a word. A way to keep anything else is a design still owed.
        </Paragraph>
        <Paragraph>
            So the manual's notes are one JSON string read again in a getter, kept by <Means>$[[ the Notes atom ]]( Public Reference Manual / the Notes atom )</Means>, and a journey's path is its places, one to a line.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
