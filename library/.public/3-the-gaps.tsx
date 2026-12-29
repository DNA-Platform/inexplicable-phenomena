import { Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { PartCover } from '../reference/1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>The Gaps</Part>
        <Title>[[ The Gaps ]]</Title>
        <Paragraph>
            This part lists the cases where a type cannot yet do what a subclass does, and the adapter that the library uses in each case. Each gap is to be designed in .public or proposed as a feature.
        </Paragraph>
    </Chapter>
);
