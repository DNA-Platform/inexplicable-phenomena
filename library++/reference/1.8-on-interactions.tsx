import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Interactions ]]
            <Subtitle>What a Reader Says of a Writing</Subtitle>
        </Title>
        <Paragraph>
            An Interaction is a type a reader says of a writing by reading it: a highlight on the words a reader chose, a <Means>$[[ summary ]]( ./On Summaries )</Means> shown while a paragraph is held. Each is an annotation said through the one way in from outside, so a writing carries what its reader did as it carries what was written, and what was written never changes. A highlight is drawn with the browser's own highlights, over the words and never in them.
        </Paragraph>
        <Paragraph>
            What a reader said is kept in the browser by the Interactions atom, under the place a <Means>$[[ Margin ]]( ./On Margins )</Means> knows, with every step taken, so a reader can go back through them. A note is the reader's own writing and is kept apart, by the Notes atom.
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
