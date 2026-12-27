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
            An abstraction and its writing are named, both in the library's words, and the questions are asked in order. The first yes settles it.
        </Paragraph>
        <Paragraph>
            <List />
            <Line>Any: could it be on writings of more than one class, or of any subject? A margin is an annotation on a title, a heading, a paragraph or a figure. Then it is a type.</Line>
            <Line>Many: can the writing be it and another of the same rank at once? A part's cover is also in its part. Then it is a type.</Line>
            <Line>Late: is it added or removed after the writing is made, by a reader, by the book when it is bound, or one at a time among its family? Then it is a type: an Option if a reader presses it, one of a family if only one applies at a time, a type the book adds if it is added at bind.</Line>
            <Line>Of: is it a relation of the writing to something else, what a book is about, who wrote it, which result a proof proves? Then it is a type, declared where the relation is written, on the cover for a book.</Line>
            <Line>Is: otherwise it is what the writing is in its subject, fixed when it is written, and it is a class if it needs what only a class provides: a member, its own write(), its own specification of what it contains, or for a book its own defaults and theme.</Line>
            <Line>Check: the sentence is said with the abstraction's own name, a sprint is a Chapter. If it is false, if the class would carry only one annotation, or if another class would have to be written again under it, it is a type; if it needs nothing at all, it is a Book or a Chapter as it is.</Line>
        </Paragraph>
        <Paragraph>
            The test never asks how many subjects use an abstraction today, which determines only <Means>$[[ where its class lives ]]( ./Where a Class Lives )</Means>. So a result does not change as subjects arrive, and no base is designed from the subclasses in front of it.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
