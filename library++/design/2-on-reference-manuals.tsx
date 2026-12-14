import { Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { PartCover } from '../reference/1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>On Reference Manuals</Part>
        <Title>[[ On Reference Manuals ]]</Title>
        <Paragraph>
            The designs of <Means>$[[ The .Public Reference Manual ]]( Public Reference Manual )</Means>: how its parts are organized, and the questions they leave.
        </Paragraph>
    </Chapter>
);
