import { Append, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Strategy</Part>
        <Title>
            [[ Three Subjects, Worked ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            The test, worked through three subjects before any of them is built, every name a proxy until it is ruled.
        </Paragraph>
        <Paragraph>
            Mathematics keeps one type of book and one type of chapter, in its own manual: a textbook, and an entry that specifies one mathematical object. A result is the package's Result and a definition its Formalism, types said of writings, since a notebook and a paper state results too, and an equation is the package's Equation. Its cover, synopsis, table and parts are the library's, as they are.
        </Paragraph>
        <Paragraph>
            The project keeps a project and a sprint, in the library's manual, since every subject may keep one. A sprint's number and days become its own, placed by its write() and read by the running head as Sprint 1, and a month is a part whose cover is a plain chapter titled as the month.
        </Paragraph>
        <Paragraph>
            A subject's identity is a blog of posts, written once for every subject. A post is a class, so it draws its dateline where it belongs and is not counted, and Biography stays a type said on the cover, so the same book is a blog by its class and a biography by its cover. Mathematics and physics differ by accents, said as data.
        </Paragraph>
        <Paragraph>
            None of them writes a cover, a table or an appendix of its own, and each of their books names its class on the one line of its .book.tsx.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
