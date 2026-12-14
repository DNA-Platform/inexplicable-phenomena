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
            A Code Abstraction is an <Means>$[[ Abstraction ]]( ./On Abstractions )</Means> of code, kept by a design book beside the chapter that designs it. A box is a class, read from the glossary captured off the code beside this chapter, and a press on it opens the place that documents the class in a tab of its own: its chapter in this manual, its design, or On .Public for a class of the package.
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
            type=".json"
        >
            ![[ glossary.json ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
