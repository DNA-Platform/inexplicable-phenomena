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
            When a book is bound it adds types to its own writings: a content catalogue to its table and a branch to each entry, while each chapter adds navigated to itself. The manual's Book <Means>$[[ adds a margin to every writing ]]( Public Reference Manual / adds a margin to every writing )</Means> the same way.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
