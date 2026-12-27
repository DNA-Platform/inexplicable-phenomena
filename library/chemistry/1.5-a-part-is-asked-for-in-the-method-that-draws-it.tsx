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
            A view asks $ for each part in the method that draws it. $ answers from what is registered for the asking chemical and then for each chemical holding it, so an ask made at the top of a module, where nothing is asking, gets the bare component.
        </Paragraph>
        <Code
            identifier="pendant"
            type=".tsx"
        />
        <Paragraph>
            A chemical already held is drawn as $(chemical), the same instance, its bond constructor not run again.
        </Paragraph>
        <Paragraph>
            The manual's <Means>$[[ Book renders its Running Head itself ]]( Public Reference Manual / A Book renders its Running Head itself )</Means>, asking for it as it renders.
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
