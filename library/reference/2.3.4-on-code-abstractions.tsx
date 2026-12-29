import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';
import { CodeAbstraction } from './2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Designs</Part>
        <Title>
            [[ On Code Abstractions ]]
            <Subtitle>Code Designed Beside the Interface</Subtitle>
        </Title>
        <CodeAbstraction
            identifier="example"
            type=".txt"
        />
        <Paragraph>
            A Code Abstraction is an <Means>$[[ Abstraction ]]( ./On Abstractions )</Means> of code, in a design book beside the chapter that designs the code. Each box is a class. The class comes from the glossary beside this chapter, which a utility generates from the code. In the glossary each class has a reference, checked by the binder, to the place that documents the class: its chapter in this manual, its design, or On .Public for a class of the package. Clicking a box opens that place in a new tab, and the box is a Quiet reference.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="example"
            type=".txt"
        >
            ![[ example.txt ]]
        </Append>
        <Append
            identifier="glossary"
            type=".tsx"
        >
            ![[ glossary.tsx ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
