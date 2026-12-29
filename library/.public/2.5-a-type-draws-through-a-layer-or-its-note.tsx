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
            A Format wraps its Writing in a layer, and an Annotation renders its note inside it. Neither replaces the content that the Writing renders. A Margin <Means>$[[ renders a note's square in its writing's Interactives ]]( Public Reference Manual / renders a note's square in its writing's Interactives )</Means> and renders its note below the Writing.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
