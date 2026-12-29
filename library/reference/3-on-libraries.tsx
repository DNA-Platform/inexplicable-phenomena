import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { PartCover } from './1.4-on-parts~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>On Libraries</Part>
        <Title>
            [[ On Libraries ]]
            <Subtitle>The Subject at the Top of Every Catalogue</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            A Library is a <Means>$[[ Subject ]]( ./On Subjects )</Means> filed under itself and About itself, the one at the top of every catalogue.
        </Paragraph>
        <Append
            identifier="specification"
            type=".md"
        >
            ![[ specification.md ]]
        </Append>
    </Chapter>
);
