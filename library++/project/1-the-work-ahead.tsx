import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ The Work Ahead ]]
            <Subtitle>Kept Here, and Revised as It Is Done</Subtitle>
        </Title>
        <Paragraph>
            A library is never finished, and this chapter is where I keep what I know is still to come. When a thing is done it leaves this page for a sprint of its own, and when a new one appears it is written here first.
        </Paragraph>
        <Paragraph>
            Every book should read the way <Means>$[[ the manual ]]( Public Reference Manual )</Means> reads, with a Navigator on one side, an Illustrator on the other and the words between, and each book should be free to say what fills each of them. That begins with a class hierarchy worth building on, which is <Means>$[[ the first sprint ]]( ./Sprint 1 )</Means>, and it continues into every book the library holds.
        </Paragraph>
        <Paragraph>
            No chapter should be only text. A chapter illustrates its point, and the Illustrator is where it does so: with code, with a design on a device, with a picture, with a figure that moves as the reader does, or with the chapter shown formally, as the symbols and addresses it is made of. Where a book has nothing of its own to show, it shows art, and finding that art is part of the work.
        </Paragraph>
        <Paragraph>
            Each book should have a theme of its own, a default it is born with that can be subclassed, and a chapter should be able to weigh in without losing its book's. The manual's white page, pencil ink and one accent stay the ground every theme stands on.
        </Paragraph>
        <Paragraph>
            I want to think in the margin. A thought is an annotation I add where I read, on a title or a paragraph, kept until it has been read and acted on. It is the first of many ways this library and the people who write with me will become one working surface.
        </Paragraph>
        <Paragraph>
            The library has to read on a phone. The Navigator and the Illustrator have to agree about a small screen before anything about it is built, and the place they agree is <Means>$[[ the design book ]]( Public Designs )</Means>.
        </Paragraph>
        <Paragraph>
            The canonical dedication of every book in this library is to Douglas Hofstadter, which is how <Means>$[[ my autobiography ]]( Public Identity / My Dedication )</Means> already opens. A dedication is a special chapter, the way a synopsis is, and I intend to have fun with it: perhaps every book here has to have one, and perhaps it is reached from the cover rather than from anywhere else. It gets a sprint of its own, after this one.
        </Paragraph>
        <Paragraph>
            And when this version is ready it takes the first one's place, with $Chemistry's own books beside it.
        </Paragraph>
    </Chapter>
);
