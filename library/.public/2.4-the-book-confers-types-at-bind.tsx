import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ The Book Confers Types at Bind ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            When a book is bound it says types of its own writings: a content catalogue of its table and a branch of each entry, while each chapter says navigated of itself. The manual's Book <Means>$[[ says a margin of every writing ]]( Public Reference Manual / says a margin of every writing )</Means> the same way.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
