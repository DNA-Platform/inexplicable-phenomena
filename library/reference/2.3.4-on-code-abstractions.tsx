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
            A Code Abstraction is an <Means>$[[ Abstraction ]]( ./On Abstractions )</Means> of code, in a design book beside the chapter that designs the code. Each box is a class. The class comes from the glossary beside this chapter, which a utility generates from the code. In the glossary each class has a reference, checked by the binder, to the place that documents the class: its chapter in this manual, its design, or On .Public for a class of the package. Clicking a name opens that class in the figure of the Page, and Escape closes it. Ctrl and a click open that place instead. A name that the figure does not have is an ordinary reference to its own place. One square for a note stands beside the class under the pointer, on an empty part of the figure, so it covers no letter and no line of a box.
        </Paragraph>
        <Paragraph>
            A Code Abstraction is the worked example of subclassing Abstraction. It gives the classes of the library as its glossary, makes a name in a diagram something a reader can click, and draws the diagram of a class that a reader opens. It takes the types of file it reads and the controls of its bar from Abstraction unchanged. An engineer whose Subject has its own glossary of names gives that alone and inherits the rest. Where a chapter has no model, a Code Abstraction gives its names nothing to click, so a reader never follows a name to nothing.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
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
        <Append
            identifier="unit-tests"
            type=".ts"
        >
            ![[ unit-tests.ts ]]
        </Append>
        <Append
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);
