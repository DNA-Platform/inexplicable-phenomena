import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ An Abstract Kind Is a Type on a Writing ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A cover is not a subclass of Chapter; it is a type on one Chapter, as a synopsis and a table of contents are. Code tests whether a chapter carries the type and stores no flag. The manual's chapters are each <Means>$[[ a type on one Chapter ]]( Public Reference Manual / a type on one Chapter )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
