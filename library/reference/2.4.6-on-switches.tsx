import { Append, Code, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Manuals</Part>
        <Title>
            [[ On Switches ]]
            <Subtitle>Which a Reader Presses</Subtitle>
        </Title>
        <Code
            identifier="switch"
            type=".tsx"
        />
        <Paragraph>
            A Switch is <Mention>[[[ a word a reader presses ]]]</Mention>. It says an <Means>$[[ Annotation ]]( ./On Public )</Means> of its Book, and a second press takes it back. The one above, from the bar of a <Means>$[[ Listing ]]( ./On Listings )</Means>, wraps long lines of code.
        </Paragraph>
        <Paragraph>
            A Tab is <Mention>[[[ a Switch in a family ]]]</Mention>, so pressing one takes back the others.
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
    </Chapter>
);
