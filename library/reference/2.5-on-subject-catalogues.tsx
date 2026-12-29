import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Specification } from './2.4.5-on-specifications~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Books</Part>
        <Title>
            [[ On Subject Catalogues ]]
            <Subtitle>A Chapter for Each Book of a Subject</Subtitle>
        </Title>
        <Specification />
        <Paragraph>
            A Subject Catalogue has one <Means>$[[ Chapter ]]( ./On Chapters )</Means> for every Book of its <Means>$[[ Subject ]]( ./On Subjects )</Means>, named for that Book and containing its <Means>$[[ Synopsis ]]( ./On Synopses )</Means>.
        </Paragraph>
        <Append
            identifier="specification"
            type=".md"
        >
            ![[ specification.md ]]
        </Append>
    </Chapter>
);
