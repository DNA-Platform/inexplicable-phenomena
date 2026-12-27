import { Means, Paragraph, Parenthetical, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Synopsis } from '../reference/1.6-on-synopses~code.tsx';

export const chapter = () => (
    <Chapter>
        <Synopsis />
        <Parenthetical />
        <Title>
            <Parenthetical />
            [[ Synopsis ]]
        </Title>
        <Paragraph>
            This is the second version of the library. It was written beside the first until it was ready, and on 20 December 2026 it took the first one's place. The first is in the archive, and everything new happens here.
        </Paragraph>
        <Paragraph>
            Seven books stand so far. The library's own catalogue. <Means>$[[ The reference manual ]]( Public Reference Manual )</Means>, which contains every piece of code the library runs on, each in the chapter for its type, and which was rebuilt in December: four parts, one piece of code a chapter, a specification at the head of each as an annotated example. <Means>$[[ My own book ]]( Public Identity )</Means>. This one, which is the record of the work. And <Means>$[[ the designs ]]( Public Design )</Means>, where a look is tried before the library wears it. The last two are the frameworks all of it is written in, <Means>$[[ Inexplicable .Publication ]]( Public )</Means> and <Means>$[[ Inexplicably $Reactive ]]( Chemistry )</Means>, each with its package beside it.
        </Paragraph>
        <Paragraph>
            Every book now reads in the manual's image, with a Navigator on one side, the words in the middle and, where a chapter has something to show, an Illustrator on the other, and there is room in the margin for a reader's notes. What is being written now is the chapter that documents that design, the work of <Means>$[[ the second sprint ]]( ./Sprint 2 )</Means>. What comes after is in <Means>$[[ The Work Ahead ]]( ./The Work Ahead )</Means>, and each sprint has a chapter of its own.
        </Paragraph>
    </Chapter>
);
