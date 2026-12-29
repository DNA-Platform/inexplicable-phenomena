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
            A chemical is a class whose fields are its state and whose view renders that state. A page uses the component that $Chemistry creates from the class. $Lamp is the class, and Lamp = $($Lamp) is the component. Each Lamp element in a page is a separate instance, which $Chemistry constructs from the class. Application code never constructs the instance that renders.
        </Paragraph>
        <Paragraph>
            In the manual, $Lamp is the class and <Means>$[[ Lamp is the component that a page uses ]]( Public Reference Manual / Lamp is the component that a page uses )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
