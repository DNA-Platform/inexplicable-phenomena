import { Append, Code, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Switches ]]
            <Subtitle>Buttons That Set an Annotation on a Book</Subtitle>
        </Title>
        <Code
            identifier="switch"
            type=".tsx"
        />
        <Paragraph>
            A Switch is <Mention>[[[ a word shown as a button ]]]</Mention>. It is on while its <Means>$[[ Annotation ]]( ./On Public )</Means> is on its Book. Clicking a Switch sets the Annotation on the Book, and clicking it again removes the Annotation. The Switch shown above, from the bar of a <Means>$[[ Listing ]]( ./On Listings )</Means>, sets the Annotation that wraps long lines of code.
        </Paragraph>
        <Paragraph>
            A Tab is <Mention>[[[ a Switch in a family ]]]</Mention>: clicking it sets its own Annotation and removes the others of its family.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="switch"
            type=".tsx"
        >
            ![[ switch.tsx ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);
