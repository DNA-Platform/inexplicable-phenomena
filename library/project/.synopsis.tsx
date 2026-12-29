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
            This is the second version of the library. It was developed alongside the first version and replaced it on 20 December 2026. The first version is in the archive, and all new work is in this version.
        </Paragraph>
        <Paragraph>
            The library has seven books so far. The first is the catalogue of the library. The second is <Means>$[[ the reference manual ]]( Public Reference Manual )</Means>, which contains all the code that the library runs on, with each piece of code in the chapter for its type. The manual was rebuilt in December with four parts, one piece of code in each chapter, and a specification at the start of each chapter in the form of an annotated example. The third is <Means>$[[ my own book ]]( Public Identity )</Means>. The fourth is this book, which records the work. The fifth is <Means>$[[ the designs ]]( Public Design )</Means>, where each change to the look of the library is tried before it is built. The last two are the frameworks that the library is written in, <Means>$[[ Inexplicable .Publication ]]( Public )</Means> and <Means>$[[ Inexplicably $Reactive ]]( Chemistry )</Means>, each with its package beside it.
        </Paragraph>
        <Paragraph>
            Every book now has the layout of the manual: a Navigator on the left, the Page in the middle and, where a chapter has illustrations, an Illustrator on the right. The margin has space for notes. The current work, in <Means>$[[ the second sprint ]]( ./Sprint 2 )</Means>, is the chapter that documents that design. Later work is listed in <Means>$[[ The Work Ahead ]]( ./The Work Ahead )</Means>, and each sprint has its own chapter.
        </Paragraph>
    </Chapter>
);
