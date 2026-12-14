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
            Two formats said of one writing cannot both style it when it is drawn; the one in front wins. <Means>$[[ On Themes ]]( Public Reference Manual / On Themes )</Means> keeps a book's look in one theme for that reason.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
