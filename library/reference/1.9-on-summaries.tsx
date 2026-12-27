import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Summaries ]]
            <Subtitle>What a Paragraph Comes To</Subtitle>
        </Title>
        <Paragraph>
            A Summary is an annotation on a paragraph and contains what it comes to, in a sentence or two its author writes. Held, a paragraph shows its summary in its own place, the words it summarizes greyed beyond it, and let go it is whole again; that is an <Means>$[[ Interaction ]]( ./On Interactions )</Means>, and a paragraph with no summary has none to show.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
