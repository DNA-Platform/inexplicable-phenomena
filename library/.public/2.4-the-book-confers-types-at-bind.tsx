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
            When a Book is bound, it adds types to its own Writings: Content Catalogue to its table of contents, and Branch to each entry. Each Chapter adds Navigated to itself. The Book of the manual <Means>$[[ adds a margin to every writing ]]( Public Reference Manual / adds a margin to every writing )</Means> in the same way.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
