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
            Name the kind and the writing it would be said of, both in the library's words, and ask in order. The first yes decides.
        </Paragraph>
        <Paragraph>
            <List />
            <Line>Any: could it stand on writings of more than one class, or of any subject? A margin is said of a title, a heading, a paragraph or a figure. Then it is a type.</Line>
            <Line>Many: can the writing be it and another kind of the same rank at once? A part's cover also stands in its part. Then it is a type.</Line>
            <Line>Late: is it said or taken back after the writing is made, by a reader, by the book when it is bound, or one at a time among its kind? Then it is a type: an Option if a reader presses it, one of a family if one holds at a time, a type the book confers if the book decides.</Line>
            <Line>Of: is it a relation of the writing to something else, what a book is about, who wrote it, which result a proof proves? Then it is a type, said where the relation is written, on the cover for a book.</Line>
            <Line>Is: otherwise it is what the writing is in its subject, fixed when it is written, and it is a class if it needs what only a class gives: a member, its own write(), its own specification of what it holds, or for a book its own defaults and theme.</Line>
            <Line>Check: say the sentence, a sprint is a Chapter, with the kind's own name. If it is false, if the class would stand only one annotation, or if another class would have to be written again under it, it is a type; if it needs nothing at all, it is a Book or a Chapter as it is.</Line>
        </Paragraph>
        <Paragraph>
            The test never asks how many subjects use a kind today, which decides only <Means>$[[ where its class lives ]]( ./Where a Class Lives )</Means>. So a verdict does not change as subjects arrive, and no base is designed from the subclasses in front of it.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
