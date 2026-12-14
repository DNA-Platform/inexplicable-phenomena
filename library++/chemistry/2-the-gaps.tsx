import { Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { PartCover } from '../reference/1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>The Gaps</Part>
        <Title>[[ The Gaps ]]</Title>
        <Paragraph>
            Where $Chemistry cannot yet do what the library needs, and what the library does in its place, each a pitch to $Chemistry.
        </Paragraph>
    </Chapter>
);
