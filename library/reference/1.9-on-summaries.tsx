import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Summaries ]]
            <Subtitle>One-Sentence Summaries of Paragraphs</Subtitle>
        </Title>
        <Paragraph>
            A Summary is an Annotation on a paragraph. It contains a summary of the paragraph in one or two sentences, written by the author of the paragraph. While a person holds the pointer down on a paragraph, the paragraph shows its Summary in place of its text, with the summarized text greyed out after it, and releasing the pointer shows the full text again. This behavior is an <Means>$[[ Interaction ]]( ./On Interactions )</Means>. A paragraph without a Summary shows no summary when held.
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
