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
            $Chemistry compares functions by their source code, and every component that it creates is the same arrow function. It therefore does not detect a change when one component is assigned over another: an accessor stores the new value and renders nothing, and a plain field keeps the old value.
        </Paragraph>
        <Paragraph>
            The Design of the manual shows its devices <Means>$[[ one at a time ]]( Public Reference Manual / one at a time )</Means>. To change the device, it assigns the annotations of its Book twice: first without any device, and then with the selected device. Whether $Chemistry should detect this change is an open proposal.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
