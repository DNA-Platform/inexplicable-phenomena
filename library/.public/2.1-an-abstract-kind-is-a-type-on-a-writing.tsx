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
            Cover is not a subclass of Chapter. It is a type on one Chapter, as Synopsis and Table of Contents are. Code tests whether a chapter has the type and does not store a flag. In the manual, each of the three is <Means>$[[ a type on one Chapter ]]( Public Reference Manual / a type on one Chapter )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
