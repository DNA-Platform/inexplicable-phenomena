import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { PartCover } from './1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>On Languages</Part>
        <Title>
            [[ On Languages ]]
            <Subtitle>In Which This Library Is Written</Subtitle>
        </Title>
        <Code
            identifier="both"
            type=".tsx"
        />
        <Paragraph>
            This library is written in two languages, one on top of the other. $Chemistry is the language of <Means>$[[ Chemicals ]]( ./On Chemistry )</Means>. .Public is the language of <Means>$[[ Writings ]]( ./On Public )</Means>, and it is written in $Chemistry.
        </Paragraph>
        <Paragraph>
            In both, the dollar sign is the token of representation. $Book is the class that represents a Book, and Book is the Book itself, the thing a Chapter writes. A Chemical represents a thing that draws itself, and a Writing represents a thing that is written. Every Writing is a Chemical, so the library is closed under Books in its code as it is on its shelves.
        </Paragraph>
        <Paragraph>
            The file above is both at once: a Chemical whose view writes a Paragraph.
        </Paragraph>
        <Append
            identifier="both"
            type=".tsx"
        >
            ![[ both.tsx ]]
        </Append>
    </Chapter>
);
