import { Append, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Covers ]]
            <Subtitle>The Title, Author and Subject of a Book</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            A Cover is the <Means>$[[ Chapter ]]( ./On Chapters )</Means> that a Book opens on. It contains the title, the author and the subject of the Book, and optionally a tagline of one line. A Book whose Cover has an About is a <Means>$[[ Subject ]]( ./On Subjects )</Means>. The manual's Cover is <Mention>[[[ a face of the package's Cover ]]]</Mention>, and the Book renders it as a front, <Mention>[[[ in place of what the cover renders ]]]</Mention>. Clicking the front opens the first Chapter.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="specification"
            type=".md"
        >
            ![[ specification.md ]]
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
