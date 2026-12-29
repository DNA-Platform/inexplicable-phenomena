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
            A library subclasses Book and Chapter once. Every type of book in a subject extends that Book class, every type of chapter extends that Chapter class as a final class, and the abstract types are composed onto it. A second base class, for the chapters of one subject, would have to be duplicated under the Chapter class of every library. The Book and the Chapter of the manual are <Means>$[[ subclassed once, at the base ]]( Public Reference Manual / subclassed once, at the base )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
