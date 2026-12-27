import { Append, Line, List, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Strategy</Part>
        <Title>
            [[ How a Subject Customises ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A subject writes classes only for its own types of book and chapter, and uses everything else as it is written, or varies it with a face or a type of a type. It customises in six places, each with one home.
        </Paragraph>
        <Paragraph>
            <List />
            <Line>A type of book is a subclass of the library's Book, named on the one line of each book's .book.tsx. Its defaults are in its $Define, the types it adds to its writings in its $Bound, and what it requires of its chapters in its specification.</Line>
            <Line>A type of chapter is a final subclass of the library's one Chapter, returned by the subject's chapter files. Its structure is a property, the order of what it renders is its write(), and it carries every abstract type with no line written.</Line>
            <Line>Inside a chapter, an element that renders something different extends the writing it is, as the package's Code is a Figure, and a role or a mark is a type, as a Result or a Thought is.</Line>
            <Line>An abstract type is used as it is, with the library's faces, and a variant a subject needs, an index of notation or a table by date, is a face of the type or a type of that type, in the subject's own manual.</Line>
            <Line>A look is a theme registered on the type of book, as a Book that needs a look of its own <Means>$[[ has a Theme of its own ]]( Public Reference Manual / has a Theme of its own )</Means>, or a face of an abstract type, imported by the chapter file. A subject's accents, or one book's, are data and never a class.</Line>
            <Line>An option is a subclass of Option, an annotation on the book, set by a Switch, <Means>$[[ a word a reader presses ]]( Public Reference Manual / a word a reader presses )</Means>, and it is beside the type of book that offers it.</Line>
        </Paragraph>
        <Paragraph>
            A subject never writes a base for its chapters. A post or a sprint written once for every subject could not extend it, and the same class would be written again for each.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
