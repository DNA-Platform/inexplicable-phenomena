import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Hierarchy } from './2.3.1-on-object-models~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Designs</Part>
        <Title>
            [[ On Object Models ]]
            <Subtitle>The Design of a Codebase, Read and Annotated</Subtitle>
        </Title>
        <Code
            identifier="class"
            type=".json"
        />
        <Paragraph>
            An Object Model is a <Means>$[[ Design ]]( ./On Designs )</Means> of a codebase: its classes in their hierarchy, each with its members and its specification. It is built from a model, a file beside the Chapter in which every class is an entry like the one above, captured off the code by a utility beside this chapter, which is given a Book, reads the code with the language's own parser and writes the model beside every Chapter of that Book that appends one, so what it shows is what is in the code and not what was remembered of it. A class the design plans and the code does not yet have is read off a design file the same way, and marked.
        </Paragraph>
        <Hierarchy margin />
        <Paragraph>
            A Hierarchy is the figure: a card for each class, under the class it extends, with an arrow that folds the classes under it, a press on the name that shows its members, and a square in its margin that opens a note. What is noted is kept in the browser and harvested by hand. In the words a Hierarchy starts at one class, and in the Object Model it starts at every root. The one above is this chapter's own model.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="capture" />
        <Append
            identifier="capture"
            type=".mjs"
        >
            ![[ capture.mjs ]]
        </Append>
        <Append
            identifier="class"
            type=".json"
        >
            ![[ class.json ]]
        </Append>
        <Append
            identifier="model"
            type=".json"
        >
            ![[ model.json ]]
        </Append>
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
