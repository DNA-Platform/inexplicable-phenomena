import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ An Abstract Kind Is a Type Said of a Writing ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A cover is not a kind of chapter that subclasses it; it is a type said of one Chapter, as a synopsis and a table of contents are. Code asks a chapter whether it carries the type and keeps no flag. The manual's chapters are each <Means>$[[ a type said of one Chapter ]]( Public Reference Manual / a type said of one Chapter )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
