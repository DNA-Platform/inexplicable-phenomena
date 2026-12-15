import { Append, Means, Paragraph, Part, Svg, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { PartCover } from '../reference/1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <PartCover />
        <Part>The Class Hierarchy</Part>
        <Title>[[ The Class Hierarchy ]]</Title>
        <Svg
            identifier="books"
            type=".svg"
        />
        <Paragraph>
            The library is a closed set of four books on one base. <Means>$[[ Books ]]( ./Books )</Means> is the base, everything every Book is made of. <Means>$[[ Designs ]]( ./Designs )</Means> and <Means>$[[ Manuals ]]( ./Manuals )</Means> have their own versions of it. <Means>$[[ Libraries ]]( ./Libraries )</Means> and <Means>$[[ Biographies ]]( ./Biographies )</Means> use it as it is, with a theme and an illustration of their own. Each chapter is a walk through its classes, one figure at a time, with the decision beside each, and the whole model beside the words to browse and annotate.
        </Paragraph>
        <Append
            identifier="books"
            type=".svg"
        >
            ![[ books.svg ]]
        </Append>
    </Chapter>
);
