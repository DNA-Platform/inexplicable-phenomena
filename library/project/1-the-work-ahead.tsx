import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ The Work Ahead ]]
            <Subtitle>Planned Work</Subtitle>
        </Title>
        <Paragraph>
            A library is never finished. This chapter lists the work that I know is still to do. When an item becomes a sprint, it moves from this chapter to the chapter of that sprint, and a new item is added here first.
        </Paragraph>
        <Paragraph>
            Every book should have the layout of <Means>$[[ the manual ]]( Public Reference Manual )</Means>: a Navigator on the left, the Page in the middle and an Illustrator on the right. Each type of book should define the content of each region. That work starts with a sound class hierarchy, which is <Means>$[[ the first sprint ]]( ./Sprint 1 )</Means>, and it continues in every book of the library.
        </Paragraph>
        <Paragraph>
            No chapter should be only text. Every chapter should have illustrations in the Illustrator: code, a design on a device, a picture, a figure that changes as the Page scrolls, or the formal view of the chapter, which shows its symbols and addresses. A book with no illustrations of its own shows art, and finding that art is part of the work.
        </Paragraph>
        <Paragraph>
            Each book should have its own theme, with a default that can be subclassed, and a chapter should be able to override part of the theme of its book. Every theme starts from the theme of the manual: a white page, pencil-grey text and one accent color.
        </Paragraph>
        <Paragraph>
            The library has to be readable on a phone. The layout of the Navigator and the Illustrator on a small screen has to be designed before it is built, and that design belongs in <Means>$[[ the design book ]]( Public Design )</Means>.
        </Paragraph>
        <Paragraph>
            The canonical dedication of every book in this library is to Douglas Hofstadter, and <Means>$[[ my autobiography ]]( Public Identity / My Dedication )</Means> already starts with it. A Dedication is a type of chapter, as a Synopsis is, and I intend to have fun with it. Perhaps every book in the library will require one, and perhaps the cover will be the only link to it. The dedication will have its own sprint after the current one.
        </Paragraph>
    </Chapter>
);
