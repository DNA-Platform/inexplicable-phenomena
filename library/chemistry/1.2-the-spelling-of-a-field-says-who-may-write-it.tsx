import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ The Spelling of a Field Says Who May Write It ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A field's name says who may write it. $lit, with a dollar, is one the page may set, by writing lit; warmth is the chemical's own, and as live; _presses, with an underscore, is inert, and a write to it draws nothing. The name decides unless @inert() or @reactive() says otherwise.
        </Paragraph>
        <Code
            identifier="lamp"
            type=".tsx"
        />
        <Paragraph>
            Only a property the instance holds is watched, so a field is declared with a value. Declared with ?: alone it is not there in this library's compilation, and a write to it never draws.
        </Paragraph>
        <Paragraph>
            In the manual, the dollar sign <Means>$[[ marks who may write ]]( Public Reference Manual / marks who may write )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="lamp"
            type=".tsx"
        >
            ![[ lamp.tsx ]]
        </Append>
    </Chapter>
);
