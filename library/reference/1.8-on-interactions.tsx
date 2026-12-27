import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Interactions ]]
            <Subtitle>What a Reader Adds to a Writing</Subtitle>
        </Title>
        <Paragraph>
            An Interaction is a type a reader adds to a writing by reading it: a highlight on the words a reader chose, a <Means>$[[ summary ]]( ./On Summaries )</Means> shown while a paragraph is held. Each is an annotation added through the one way in from outside, so a writing carries what its reader did as it carries what was written, and what was written never changes. A highlight is shown with the browser's own highlights, over the words and never in them.
        </Paragraph>
        <Paragraph>
            What a reader added is stored in the browser by the Interactions atom, under the place of its <Means>$[[ Margin ]]( ./On Margins )</Means>, with every step taken, so a reader can go back through them. A note is the reader's own writing and is stored apart, by the Notes atom. Three ways of reading are shown with no annotation added: a Trace on a chapter names the ideas a reader may follow from paragraph to paragraph, the rest fading while one is followed; Focus dims a paragraph's other sentences around the one pointed at; and Lighting lights a name wherever it is while it is pointed at, in the figures and the words. Each is shown with the browser's own highlights, so the writing never changes.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="browser-tests" />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="browser-tests"
            type=".mjs"
        >
            ![[ browser-tests.mjs ]]
        </Append>
    </Chapter>
);
