import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Interactions ]]
            <Subtitle>Annotations Added While Reading</Subtitle>
        </Title>
        <Paragraph>
            An Interaction is a type that a person adds to a Writing while reading it: a highlight on selected words, or a <Means>$[[ summary ]]( ./On Summaries )</Means> shown while a person holds the pointer down on a paragraph. Each Interaction is an Annotation that is added to a Writing from outside it, so a Writing carries its Interactions in the same way that it carries the types that its author wrote, and the authored text never changes. The Margin of a paragraph draws its highlights, one band for each line, over the text and without a change to the words. A highlight covers exactly what the selection covered, and a selection has the color of a highlight and not the blue of the browser.
        </Paragraph>
        <Paragraph>
            The Interactions atom stores each Interaction in the browser, under the place of its <Means>$[[ Margin ]]( ./On Margins )</Means>, together with the history of steps, so each step can be undone. A note is text that a person writes, and the Notes atom stores it separately. Three reading aids add no Annotation. A Trace on a chapter names phrases that recur from paragraph to paragraph, and while one phrase is followed, the rest of the text fades. Focus dims the other sentences of a paragraph around the sentence under the pointer, after the pointer has rested on it. Lighting highlights every occurrence of a name, in the figures and in the text, while the pointer is on that name. Each aid uses the highlight feature of the browser, so the markup of the Writing never changes.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="unit-tests"
            type=".ts"
        >
            ![[ unit-tests.ts ]]
        </Append>
        <Append
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);
