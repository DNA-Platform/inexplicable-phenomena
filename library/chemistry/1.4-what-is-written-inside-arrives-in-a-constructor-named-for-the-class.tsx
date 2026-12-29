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
            The children of a chemical are passed to its bond constructor, which is a method with the same name as the class. The bond constructor receives them as instances.
        </Paragraph>
        <Code
            identifier="chandelier"
            type=".tsx"
        />
        <Paragraph>
            In a subclass, the bond constructor first calls the bond constructor of its parent by name, and $Chemistry throws an error if any bond constructor in the chain was not called. The bond constructor then assigns the objects that each instance must own. A field initializer runs only once, so an object created in a field initializer would be shared by every instance.
        </Paragraph>
        <Paragraph>
            In the manual, the lamps inside a chandelier <Means>$[[ arrive in a constructor named for its class ]]( Public Reference Manual / arrive in a constructor named for its class )</Means>.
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
