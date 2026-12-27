import { Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { PartCover } from '../reference/1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>The Conventions</Part>
        <Title>[[ The Conventions ]]</Title>
        <Paragraph>
            How .public is meant to be used, one convention a chapter, each illustrated in characters and each linked to the place in the <Means>$[[ manual ]]( Public Reference Manual )</Means> whose code shows it.
        </Paragraph>
    </Chapter>
);
