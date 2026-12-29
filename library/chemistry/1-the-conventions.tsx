import { Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { PartCover } from '../reference/1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>The Conventions</Part>
        <Title>[[ The Conventions ]]</Title>
        <Paragraph>
            This part lists the conventions for using $Chemistry. Each chapter states one convention, illustrates it with a text diagram, and links to the place in the <Means>$[[ manual ]]( Public Reference Manual )</Means> whose code is an example of it.
        </Paragraph>
    </Chapter>
);
