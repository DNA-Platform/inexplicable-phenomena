import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ The Illustrated Book ]]( Sprint 1 )</Title>
        <Paragraph>
            The manual was the best-read book in the library, and the reason was its form: a tree that shows where you are, the words in the middle, and the real code beside them. This sprint gave that form to every book, and took away the idea that it was ever a mode. A book has a Navigator, words and an Illustrator, and a type of book sets what fills each.
        </Paragraph>
        <Paragraph>
            Before any of it was written, the classes were designed as a hierarchy, with what each one is, what it has and what it does, in <Means>$[[ the design book ]]( Public Design )</Means>. Names came first. A viewer became an Illustrator the moment it was clear that what it shows is not files but the act of illustrating a point, and the Content Catalogue took its place inside a Navigator for the same reason. The hierarchy was a puzzle, and solving it well was most of the work. Its solution is the chapter called <Means>$[[ Books ]]( Public Design / Books )</Means>, where every class and every type is set in characters and checked against the code by a utility that reads the classes off the source.
        </Paragraph>
        <Paragraph>
            Reading became interactive. Every title, heading, paragraph and figure has a margin, and in the margin stands a short column of <Means>$[[ interactives ]]( Public Reference Manual / On Interactives )</Means>, each one a square, a triangle or a line a single pixel wide: a note, a highlight, a summary that shows for as long as it is held, a fold, a bookmark. A person is not kept in the library, only what the person leaves behind, and books had words for all of it centuries ago: a bookmark, a journey, an option and a note. What a reader leaves in a chapter is listed in the Navigator, right beneath the contents.
        </Paragraph>
        <Paragraph>
            I wanted a way to think in the margin, and it turned out to have a name already. A note can be written on any title, paragraph or figure. It survives a refresh, and it reaches the people I write with, who answer inside it the way a reply is written into an email. Most of the review of this design happened there.
        </Paragraph>
        <Paragraph>
            What I approved is written down. A promise is one sentence about what a reader sees, written in the chapter beside what it protects, and <Means>$[[ the tests ]]( Public Design / Tests )</Means> in the design book's appendix hold the library to them. Twenty-seven views of the library are photographed and kept as well, so a change to the code that changes what a reader sees is either approved or taken back.
        </Paragraph>
        <Paragraph>
            On 20 December 2026, with the sprint still open, this version of the library took the first one's place.
        </Paragraph>
        <Paragraph>
            The sprint closes with every book reading this way, the manual reading as it always did by the new classes, and a note that survives a refresh. What it leaves is the writing. The design is in the code and in front of the reader, and the chapter that documents it is still a draft, which is the work of <Means>$[[ the next sprint ]]( ./Sprint 2 )</Means>.
        </Paragraph>
    </Chapter>
);
