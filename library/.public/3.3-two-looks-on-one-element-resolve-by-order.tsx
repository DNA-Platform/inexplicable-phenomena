import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Gaps</Part>
        <Title>
            [[ Two Looks on One Element Resolve by Order ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            Two Formats on one Writing cannot both style it when it renders, and the Format in front takes precedence. For that reason, <Means>$[[ On Themes ]]( Public Reference Manual / On Themes )</Means> defines the look of a book in one theme.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
