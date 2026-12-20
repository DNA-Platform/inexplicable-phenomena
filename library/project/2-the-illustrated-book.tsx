import { Means, Paragraph, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>[[ The Illustrated Book ]]( Sprint 1 )</Title>
        <Paragraph>
            The manual is the best-read book in the library, and the reason is its form: a tree that says where you are, the words in the middle, and the real code beside them. This sprint gives that form to every book, and takes away the idea that it was ever a mode. A book has a Navigator, words and an Illustrator, and a type of book says what fills each.
        </Paragraph>
        <Paragraph>
            Before any of it is written, the classes are designed as a hierarchy, with what each one is, what it has and what it does, in <Means>$[[ the design book ]]( Public Designs )</Means>. Names come first. A viewer became an Illustrator the moment it was clear that what it holds is not files but the act of illustrating a point, and the Content Catalogue took its place inside a Navigator for the same reason. The hierarchy is a puzzle, and solving it well is most of the work.
        </Paragraph>
        <Paragraph>
            The sprint also gives each book a theme of its own, and gives me a way to think in the margin: a Thought, added where I read, kept until it is answered. It ends when my own book reads with a Navigator and a picture beside its words, when the manual reads exactly as it does today by the new classes, and when a thought I type survives a refresh and reaches the people I write with.
        </Paragraph>
        <Paragraph>
            On 20 December 2026, with the sprint still open, this version of the library took the first one's place.
        </Paragraph>
    </Chapter>
);
