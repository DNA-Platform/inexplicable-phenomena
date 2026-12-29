import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Strategy</Part>
        <Title>
            [[ Subclassing and Composition ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A Writing is an instance of one class, and a type is an Annotation on a Writing. The class of a Writing is declared once: the one line of the .book.tsx file declares the class of a Book, and the element that a chapter file returns declares the class of a Chapter. A Writing can have any number of types, and the types are applied again on every render.
        </Paragraph>
        <Paragraph>
            The types of book, and the types of chapter that belong to one subject, are classes. The library subclasses Book and Chapter once: <Means>$[[ Book and Chapter are subclassed once, at the base ]]( Public Reference Manual / subclassed once, at the base )</Means>. A type of book extends the Book class of the library, as Reference Manual and Design do, or extends another type of book when it is a true subtype of that type. A type of chapter extends the Chapter class of the library and is final, which means that no other class extends it. Examples are an entry in a textbook, a sprint in a project and a post in a blog.
        </Paragraph>
        <Paragraph>
            The abstract types that a book of any subject can have are Annotations, composed onto a Writing: a cover, a synopsis, a table of contents, a part, a part cover, an appendix, and an index when one is built. Each of these types validates the Writing that has it. The first five are each <Means>$[[ a type on one Chapter ]]( Public Reference Manual / a type on one Chapter )</Means>, and an appendix is an Annotation on a part of the table of contents. Every class of chapter in a subject can therefore carry all of these types, including classes that do not exist yet, and no class hierarchy is duplicated.
        </Paragraph>
        <Paragraph>
            A class extends only a class, and a type extends only a type. A type extends another type in one of three ways. The first is as a face, which gives the type a look, as the Cover of the manual is <Means>$[[ a face of the package's Cover ]]( Public Reference Manual / a face of the package's Cover )</Means>. The second is as a subtype. The third is as one member of a family whose members are set <Means>$[[ one at a time ]]( Public Reference Manual / one at a time )</Means>. Code tests the class of a Writing with instanceof and tests its types with is(), and it does not store a flag.
        </Paragraph>
        <Paragraph>
            <Means>$[[ The Test ]]( ./The Test )</Means> decides whether a new abstraction is a class or a type, and <Means>$[[ Where a Class Lives ]]( ./Where a Class Lives )</Means> decides where its code belongs. <Means>$[[ How a Subject Customises ]]( ./How a Subject Customises )</Means> lists the changes that a subject makes and the location of each. <Means>$[[ The Conventions ]]( ./The Conventions )</Means> apply this strategy, and <Means>$[[ The Gaps ]]( ./The Gaps )</Means> list the cases where a type cannot yet do what a class does.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
