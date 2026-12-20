import { Append, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Covers ]]
            <Subtitle>Which Name Their Books</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            A Cover is the <Means>$[[ Chapter ]]( ./On Chapters )</Means> a Book opens on: its title, its author, its subject and, if it has one, a tagline of a single line. A Cover that says what its Book is About makes that Book a <Means>$[[ Subject ]]( ./On Subjects )</Means>. The manual's Cover is <Mention>[[[ a face of the package's Cover ]]]</Mention>, and the Book draws it as a front, <Mention>[[[ in place of what the cover writes ]]]</Mention>. A press on the front opens the first Chapter.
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
    </Chapter>
);
