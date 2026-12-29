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
            This chapter applies the test to three subjects before any of them is built. Every name in it is provisional.
        </Paragraph>
        <Paragraph>
            Mathematics has one type of book and one type of chapter, both in its own manual: a textbook, and an entry that specifies one mathematical object. A result uses Result from the package, and a definition uses Formalism from the package. Both are types on Writings, because a notebook and a paper also state results. An equation uses Equation from the package. Mathematics uses the cover, the synopsis, the table of contents and the parts of the library unchanged.
        </Paragraph>
        <Paragraph>
            The project has a Project and a Sprint, both in the manual of the library, because every subject can have a project. The number and the days of a sprint become members of Sprint. The write() method of Sprint places them, and the running head reads the number as Sprint 1. A month is a part, and its cover is a plain chapter whose title is the name of the month.
        </Paragraph>
        <Paragraph>
            The identity of a subject is a Blog of Posts, and both classes are written once for all subjects. Post is a class, so it renders its dateline in the correct position and is not counted. Biography remains a type that the cover declares, so the same book is a Blog through its class and a Biography through its cover. Mathematics and physics differ in their accents, which are data.
        </Paragraph>
        <Paragraph>
            None of the three subjects needs its own cover, table of contents or appendix, and each of their books declares its class in the one line of its .book.tsx file.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
