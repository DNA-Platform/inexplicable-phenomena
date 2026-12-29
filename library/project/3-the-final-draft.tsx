import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ The Final Draft ]]( Sprint 2 )</Title>
        <Paragraph>
            <Means>$[[ The first sprint ]]( ./Sprint 1 )</Means> designed and built the layout of every book in this library, and <Means>$[[ Books ]]( Public Design / Books )</Means> is the chapter that documents that design. This sprint finishes the text and the illustrations of that chapter while I review the design.
        </Paragraph>
        <Paragraph>
            The review asks three questions about the design. Is the user interface right? Does the code have the right abstractions? Is the design documented well? The review starts with the third question, because good documentation makes it possible to answer the other two from the chapter.
        </Paragraph>
        <Paragraph>
            The chapter documents three subjects: the design of books, the code abstractions and the user interface. Documentation needs more structure than an essay, and the first task of the sprint is to find that structure. Each promise about the design remains in the text of the chapter as one sentence about the rendered page, and <Means>$[[ the tests ]]( Public Design / Tests )</Means> that check the promises are in the appendix of the book.
        </Paragraph>
        <Paragraph>
            This sprint also tries one new feature. A word that names a part of a figure has a border one pixel wide, which is the line width of every interactive in the library. Clicking the word changes the figure to show that part, so the text and a figure one or two paragraphs away stay in sync. On a desktop, the border appears when the pointer enters the paragraph. A tablet and a phone have no pointer, so tapping a paragraph or a figure selects it and shows its interactives. This feature is a proposal. It is tried first on the three regions in Books, and then in the first figure of the Introduction of the design book.
        </Paragraph>
        <Paragraph>
            The sprint ends when a person who has never seen the library can read Books from start to end and answer each of the three questions from the chapter.
        </Paragraph>
    </Chapter>
);
