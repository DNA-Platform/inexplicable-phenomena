import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ A Chemical Is a Class, and a Page Writes Its Component ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A chemical is a class whose fields are its state and whose view draws them, and a page writes the component made from it. $Lamp is the class, Lamp = $($Lamp) is the component, and each Lamp a page writes is a lamp of its own, made from the class by $Chemistry; no author constructs the instance that draws.
        </Paragraph>
        <Paragraph>
            In the manual, $Lamp is the class and <Means>$[[ Lamp is what a page writes ]]( Public Reference Manual / Lamp is what a page writes )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
