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
            A class is what a writing is made as, and a type is an annotation on it. A writing has one class, named once, by the one line of a book's .book.tsx or by the element a chapter's file returns, and it carries any number of types, applied again at every render.
        </Paragraph>
        <Paragraph>
            Types of book, and the types of chapter a subject has, are classes. The library subclasses Book and Chapter once: <Means>$[[ Book and Chapter are subclassed once, at the base ]]( Public Reference Manual / subclassed once, at the base )</Means>. A type of book extends that Book, as a Reference Manual and a Design both do, or a type of book it truly is. A type of chapter extends that Chapter as a final class, which no other class extends: an entry in a textbook, a sprint in a project, a post in a blog.
        </Paragraph>
        <Paragraph>
            The abstract types any book of any subject may have are types, composed onto a writing: a cover, a synopsis, a table of contents, a part, a part cover, an appendix, and an index when one is built. Each checks the writing it is on. The first five are each <Means>$[[ a type on one Chapter ]]( Public Reference Manual / a type on one Chapter )</Means>, and an appendix is an annotation on a part of the table of contents. So every class of chapter a subject writes carries them all, classes not yet written included, and no hierarchy is written twice.
        </Paragraph>
        <Paragraph>
            Inheritance stays on its own side. A class extends a class. A type extends a type as a face that gives it a look, the way the manual's Cover is <Means>$[[ a face of the package's Cover ]]( Public Reference Manual / a face of the package's Cover )</Means>, as a type of that type, or as one of a family set <Means>$[[ one at a time ]]( Public Reference Manual / one at a time )</Means>. Code tests what a writing is with instanceof and what it carries with is(), and no flag is stored.
        </Paragraph>
        <Paragraph>
            Each new abstraction is put to <Means>$[[ The Test ]]( ./The Test )</Means> and placed by <Means>$[[ Where a Class Lives ]]( ./Where a Class Lives )</Means>, and what a subject changes, and where, is in <Means>$[[ How a Subject Customises ]]( ./How a Subject Customises )</Means>. <Means>$[[ The Conventions ]]( ./The Conventions )</Means> are this strategy in use, and <Means>$[[ The Gaps ]]( ./The Gaps )</Means> are where a type cannot yet do what a class would.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
