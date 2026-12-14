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
            This is the second version of the library, and it lives in library++ until it is ready to take the first one's place. The first is published and stays published until the swap. Everything new happens here.
        </Paragraph>
        <Paragraph>
            Five books stand so far. The library's own catalogue. <Means>$[[ The reference manual ]]( Public Reference Manual )</Means>, which holds every piece of code the library runs on, each in the chapter for its type, and which was rebuilt in December: four parts, one piece of code a chapter, a specification at the head of each as an annotated example. <Means>$[[ My own book ]]( Public Identity )</Means>. This one, which keeps the work. And <Means>$[[ the designs ]]( Public Designs )</Means>, where a look is tried before the library wears it.
        </Paragraph>
        <Paragraph>
            What is being built now is the rest of the library in the manual's image: every book reading with a Navigator on one side, an Illustrator on the other and the words between, a theme of its own, and room in the margin for a reader's thoughts. <Means>$[[ The Work Ahead ]]( ./The Work Ahead )</Means> says what comes next, and each sprint has a chapter of its own.
        </Paragraph>
    </Chapter>
);
