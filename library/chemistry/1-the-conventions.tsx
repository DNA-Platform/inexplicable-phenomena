import { Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { PartCover } from '../reference/1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>The Conventions</Part>
        <Title>[[ The Conventions ]]</Title>
        <Paragraph>
            How $Chemistry is meant to be used, one convention a chapter, each drawn in characters and each reaching the place in the <Means>$[[ manual ]]( Public Reference Manual )</Means> whose code shows it.
        </Paragraph>
    </Chapter>
);
