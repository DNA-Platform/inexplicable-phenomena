import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ The Illustrated Book ]]( Sprint 1 )</Title>
        <Paragraph>
            The manual was the most readable book in the library because of its layout: a tree that shows the current chapter, the text in the middle, and the code beside the text. This sprint gave that layout to every book and stopped treating it as a mode of one type of book. Every book now has a Navigator, a Page and an Illustrator, and each type of book defines the content of each region.
        </Paragraph>
        <Paragraph>
            Before I wrote any code, I designed the classes as a hierarchy in <Means>$[[ the design book ]]( Public Design )</Means>, with the superclass, the members and the behavior of each class. I chose the names first. The Viewer became the Illustrator when it was clear that its purpose is to illustrate the chapter and not to list files, and for the same reason the Content Catalogue became one part of a Navigator. Designing the hierarchy well was most of the work. The result is the chapter <Means>$[[ Books ]]( Public Design / Books )</Means>, which shows every class and every type in text diagrams. A utility parses the source code and checks the diagrams against the classes.
        </Paragraph>
        <Paragraph>
            Reading became interactive. Every title, heading, paragraph and figure has a margin, and the margin has a short column of <Means>$[[ interactives ]]( Public Reference Manual / On Interactives )</Means>. Each interactive is a shape made of a square, a triangle or a line one pixel wide: a note, a highlight, a summary that is visible while a person holds the pointer down, a fold and a bookmark. The library stores no information about a person. It stores only the state that a person adds, and each kind of state has a name that comes from books: a bookmark, a journey, an option and a note. The Navigator lists the annotations of a book in the Annotations pane, below the contents.
        </Paragraph>
        <Paragraph>
            I wanted to write my thoughts in the margin of a chapter, and books already have a name for that: a note. I can write a note on any title, heading, paragraph or figure. A note persists after a refresh. The people I work with read each note and write their answers inside it, as in a reply to an email. Most of the review of this design took place in notes.
        </Paragraph>
        <Paragraph>
            Each decision that I approved is recorded as a promise. A promise is one sentence about the rendered page, written in the chapter next to the design that it protects, and <Means>$[[ the tests ]]( Public Design / Tests )</Means> in the appendix of the design book check every promise. A test also photographs twenty-six views of the library and compares each with an approved photograph, so a code change that alters the rendered page must be either approved or reverted.
        </Paragraph>
        <Paragraph>
            On 20 December 2026, while the sprint was still open, this version of the library replaced the first version.
        </Paragraph>
        <Paragraph>
            At the end of the sprint, every book has this layout, the manual looks the same as before with the new classes, and a note persists after a refresh. The documentation is not finished. The design is implemented and visible in the library, but the chapter that documents it is still a draft, and finishing that chapter is the work of <Means>$[[ the next sprint ]]( ./Sprint 2 )</Means>.
        </Paragraph>
    </Chapter>
);
