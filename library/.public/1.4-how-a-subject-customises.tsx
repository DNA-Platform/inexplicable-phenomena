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
            A subject defines classes only for its own types of book and chapter. It uses every other class and type unchanged, or varies a type with a face or a subtype. A subject makes changes in six places, and each change has one location.
        </Paragraph>
        <Paragraph>
            <List />
            <Line>A type of book is a subclass of the Book class of the library, and the one line of the .book.tsx file of each book declares it. Its defaults are in its $Define method, the types that it adds to its Writings are in its $Bound method, and its requirements for its chapters are in its specification.</Line>
            <Line>A type of chapter is a final subclass of the Chapter class of the library, and the chapter files of the subject return it. Its structure is a property, its write() method sets the order of the content that it renders, and it can carry every abstract type with no added code.</Line>
            <Line>Inside a chapter, an element that renders different content extends the class of the Writing that it is, as Code in the package extends Figure. A role or a mark is a type, as Result and Thought are.</Line>
            <Line>A subject uses an abstract type unchanged, with the faces of the library. A variant that a subject needs, such as an index of notation or a table ordered by date, is a face or a subtype of the abstract type, and its code is in the manual of the subject.</Line>
            <Line>A look is either a theme registered on the type of book, as a Book that needs a different look <Means>$[[ has a Theme of its own ]]( Public Reference Manual / has a Theme of its own )</Means>, or a face of an abstract type, which the chapter file imports. The accents of a subject, or of one book, are data and not a class.</Line>
            <Line>An option is a subclass of Option, which is an Annotation on the book. A Switch, <Means>$[[ a word shown as a button ]]( Public Reference Manual / a word shown as a button )</Means>, sets the option, and the code of the option is beside the type of book that provides it.</Line>
        </Paragraph>
        <Paragraph>
            A subject never defines a base class for its chapters. A Post or a Sprint that is written once for all subjects could not extend that base class, so the same class would have to be duplicated for each subject.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
