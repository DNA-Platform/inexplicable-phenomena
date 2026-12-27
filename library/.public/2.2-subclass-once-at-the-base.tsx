import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ Subclass Once, at the Base ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A library subclasses Book and Chapter once. Every type of book a subject has extends that Book, every type of chapter extends that Chapter as a final class, and the abstract types are composed onto it. A second base, one for a subject's chapters, would have to be written again under every library's. The manual's Book and Chapter are <Means>$[[ subclassed once, at the base ]]( Public Reference Manual / subclassed once, at the base )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
