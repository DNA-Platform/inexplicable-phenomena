import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ A Type Draws Through a Layer or Its Note ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A format lends its writing a layer around it, and an annotation draws its note inside it; neither replaces what the writing writes. A margin <Means>$[[ draws a square at the end of its writing ]]( Public Reference Manual / draws a square at the end of its writing )</Means> and its note under it.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
