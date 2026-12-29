import { Append, Code, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Hierarchy } from './2.3.1-on-object-models~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Designs</Part>
        <Title>
            [[ On Object Models ]]
            <Subtitle>The Classes of a Codebase</Subtitle>
        </Title>
        <Code
            identifier="class"
            type=".json"
        />
        <Paragraph>
            An Object Model is a <Means>$[[ Design ]]( ./On Designs )</Means> of a codebase: the classes in their hierarchy, each with its members and its specification. An Object Model is built from a model, which is a file beside the Chapter. Every class is an entry in the model, like the entry above. A utility beside this chapter generates the model from the code. The utility takes a Book, parses the code with the parser of the language, and writes a model beside every Chapter of that Book that appends one, so the Object Model shows the code as it is. A class that a design plans and the code does not have yet is read from a design file in the same way, and it is marked as planned.
        </Paragraph>
        <Hierarchy margin />
        <Paragraph>
            A Hierarchy is the figure for a model. It has a card for each class, placed under the class that it extends. A card has an arrow that collapses its subclasses, a name that shows the members of the class when clicked, and a square in its margin that opens a note. The browser stores the notes, and a developer harvests them with a utility. In the text a Hierarchy starts from one class, and in the Object Model it starts from every root class. The Hierarchy above shows the model of this chapter.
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
