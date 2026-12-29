import { Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { PartCover } from '../reference/1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>The Strategy</Part>
        <Title>[[ The Strategy ]]</Title>
        <Paragraph>
            This part explains how to decide whether an abstraction is a class or a type, where the code of each class belongs, and how a subject customises the library.
        </Paragraph>
    </Chapter>
);
