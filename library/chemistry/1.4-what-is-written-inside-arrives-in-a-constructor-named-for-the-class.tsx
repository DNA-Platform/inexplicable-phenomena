import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ What Is Written Inside Arrives in a Constructor Named for the Class ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            What is written inside a chemical arrives in its bond constructor, a method named for its class, as the instances they are.
        </Paragraph>
        <Code
            identifier="chandelier"
            type=".tsx"
        />
        <Paragraph>
            In a subclass the bond constructor calls its parent's by name first, and $Chemistry raises if one on the chain was not called. Then it sets what the instance must own, since a value written beside a field is made once, and an object made there would be shared by every instance.
        </Paragraph>
        <Paragraph>
            In the manual, the lamps written inside a chandelier <Means>$[[ arrive in a constructor named for its class ]]( Public Reference Manual / arrive in a constructor named for its class )</Means>.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="chandelier"
            type=".tsx"
        >
            ![[ chandelier.tsx ]]
        </Append>
    </Chapter>
);
