import { Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { PartCover } from '../reference/1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>The Gaps</Part>
        <Title>[[ The Gaps ]]</Title>
        <Paragraph>
            This part lists the cases where $Chemistry cannot yet do what the library needs, and the workaround that the library uses in each case. Each gap is a proposal for a feature of $Chemistry.
        </Paragraph>
    </Chapter>
);
