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
            The library is a closed set of four books on one base. <Means>$[[ The Book ]]( ./The Book )</Means> is the base, everything every Book is made of. <Means>$[[ The Design ]]( ./The Design )</Means> and <Means>$[[ The Manual ]]( ./The Manual )</Means> have their own versions of it. <Means>$[[ The Library ]]( ./The Library )</Means> and <Means>$[[ The Biography ]]( ./The Biography )</Means> use it as it is, with a theme and an illustration of their own. Each chapter is a walk through its classes, one figure at a time, with the decision beside each, and the whole model beside the words to browse and annotate.
        </Paragraph>
        <Append
            identifier="books"
            type=".svg"
        >
            ![[ books.svg ]]
        </Append>
    </Chapter>
);
