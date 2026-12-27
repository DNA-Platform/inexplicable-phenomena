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
            A format wraps its writing in a layer, and an annotation renders its note inside it; neither replaces what the writing renders. A margin <Means>$[[ renders a note's square in its writing's Interactives ]]( Public Reference Manual / renders a note's square in its writing's Interactives )</Means> and renders its note under it.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
