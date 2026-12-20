import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Gaps</Part>
        <Title>
            [[ A Component Written Over Another Is Not Seen as a Change ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            $Chemistry compares functions by their source, and every component it makes is the same arrow, so a component written over another is not a change: an accessor takes the new value and draws nothing, and a plain field keeps the old.
        </Paragraph>
        <Paragraph>
            The manual's Design shows its devices <Means>$[[ one at a time ]]( Public Reference Manual / one at a time )</Means>, and to change one it writes its Book's annotations twice, first without the devices and then with the one chosen. Whether $Chemistry should see the change is a pitch still open.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
