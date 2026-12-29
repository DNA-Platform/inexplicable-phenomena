import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Conventions</Part>
        <Title>
            [[ A Part Is Asked For in the Method That Draws It ]]
        </Title>
        <CodeAbstraction />
        <Paragraph>
            A view calls $ for each part inside the method that renders the part. $ resolves the part from the registrations for the calling chemical, and then from the registrations for each chemical that contains it. A call to $ at the top level of a module has no calling chemical, so it returns the component with no registration applied.
        </Paragraph>
        <Code
            identifier="pendant"
            type=".tsx"
        />
        <Paragraph>
            A chemical instance that already exists is rendered with $(chemical). The call renders the same instance and does not run its bond constructor again.
        </Paragraph>
        <Paragraph>
            In the manual, a <Means>$[[ Book renders its Running Head itself ]]( Public Reference Manual / A Book renders its Running Head itself )</Means>, and it calls $ for the Running Head during the render.
        </Paragraph>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="pendant"
            type=".tsx"
        >
            ![[ pendant.tsx ]]
        </Append>
    </Chapter>
);
