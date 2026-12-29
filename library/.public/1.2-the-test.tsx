import { Append, Line, List, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Strategy</Part>
        <Title>
            [[ The Test ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            To apply the test, name the abstraction and the Writing that it applies to, in the terms of the library, and ask the questions below in order. The first question with the answer yes gives the result.
        </Paragraph>
        <Paragraph>
            <List />
            <Line>Any: can the abstraction apply to Writings of more than one class, or to Writings of any subject? For example, a margin is an Annotation on a title, a heading, a paragraph or a figure. If yes, the abstraction is a type.</Line>
            <Line>Many: can the Writing be this abstraction and another abstraction of the same rank at the same time? For example, the cover of a part is also in its part. If yes, the abstraction is a type.</Line>
            <Line>Late: is the abstraction added or removed after the Writing is created, either by a person who uses the book, by the Book when it is bound, or as one member of a family at a time? If yes, the abstraction is a type. It is an Option if a Switch sets it, a member of a family if only one member applies at a time, and a type that the Book adds if the Book adds it at bind time.</Line>
            <Line>Of: is the abstraction a relation between the Writing and something else, such as the subject of a book, its author, or the result that a proof proves? If yes, the abstraction is a type. Its declaration is in the place where the relation is written, which for a book is the cover.</Line>
            <Line>Is: otherwise, the abstraction is the identity of the Writing in its subject, and that identity is fixed when the Writing is written. The abstraction is a class if it needs a feature that only a class provides: a member, its own write() method, its own specification of its contents, or, for a book, its own defaults and theme.</Line>
            <Line>Check: state the is-a sentence with the name of the abstraction, for example: a Sprint is a Chapter. The abstraction is a type if the sentence is false, if the class would carry only one Annotation, or if another class would have to be duplicated as a subclass of it. If the abstraction needs no feature of a class, the Writing is a plain Book or a plain Chapter.</Line>
        </Paragraph>
        <Paragraph>
            The test does not ask how many subjects use an abstraction now. That number determines only <Means>$[[ where its class lives ]]( ./Where a Class Lives )</Means>. The result of the test therefore does not change when subjects are added, and no base class is designed from the subclasses that exist at the time.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
