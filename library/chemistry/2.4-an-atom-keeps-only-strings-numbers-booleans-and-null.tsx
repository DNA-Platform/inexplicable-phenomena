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
            An atom stores a field in the browser only while the value of the field is a string, a number, a boolean or null. It silently skips a field whose value has any other type. A way to store other types is not designed yet.
        </Paragraph>
        <Paragraph>
            For that reason, <Means>$[[ the Notes atom ]]( Public Reference Manual / the Notes atom )</Means> stores the notes of the manual as one JSON string and parses the string in a getter, and a Journey stores its path as one string with one place on each line.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
