import { Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { PartCover } from '../reference/1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>The Strategy</Part>
        <Title>[[ The Strategy ]]</Title>
        <Paragraph>
            How a library decides what is a class and what is a type, where each class lives, and how a subject makes the library its own.
        </Paragraph>
    </Chapter>
);
