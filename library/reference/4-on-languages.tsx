import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { PartCover } from './1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>On Languages</Part>
        <Title>
            [[ On Languages ]]
            <Subtitle>The Two Languages of This Library</Subtitle>
        </Title>
        <Code
            identifier="both"
            type=".tsx"
        />
        <Paragraph>
            This library is written in two languages, one on top of the other. $Chemistry is the language of <Means>$[[ Chemicals ]]( ./On Chemistry )</Means>. .Public is the language of <Means>$[[ Writings ]]( ./On Public )</Means>, and it is written in $Chemistry.
        </Paragraph>
        <Paragraph>
            In both, the dollar sign is the token of representation. $Book is the class that represents a Book, and Book is the Book itself, as it is written in a Chapter. A Chemical represents what renders itself, and a Writing represents what is written. Every Writing is a Chemical, so the code of the library is closed under Books in the same way that its content is.
        </Paragraph>
        <Paragraph>
            The file above is both at once: a Chemical whose view renders a Paragraph.
        </Paragraph>
        <Append
            identifier="both"
            type=".tsx"
        >
            ![[ both.tsx ]]
        </Append>
    </Chapter>
);
