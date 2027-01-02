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
            An Object Model is a <Means>$[[ Design ]]( ./On Designs )</Means> of a codebase: the classes in their hierarchy, each with its members and its specification. An Object Model is built from a model, which is a file beside the Chapter. Every class is an entry in the model, like the entry above. A developer generates the model from the code with the parser of the language, so the Object Model shows the code as it is. A class that a design plans and the code does not have yet is read from a design file in the same way, and it is marked as planned.
        </Paragraph>
        <Hierarchy margin />
        <Paragraph>
            A Hierarchy is the figure for a model. It has a card for each class, placed under the class that it extends. A card has an arrow that collapses its subclasses, a name that shows the members of the class when clicked, and a square in its margin that opens a note. The browser stores the notes. In the text a Hierarchy starts from one class, and in the Object Model it starts from every root class. The Hierarchy above shows the model of this chapter.
        </Paragraph>
        <Paragraph>
            An engineer of another Subject reads the classes of that Subject into a Model, which takes the classes and the places that name them, and answers, for each class, its base, its members and its relations. The terms of a relation are a closed set, and a Subject widens it by one term. The Object Model holds the classes of a book and the Hierarchy is the figure in the page. That is the pair that <Means>$[[ Abstraction ]]( ./On Abstractions )</Means> has for a file of characters.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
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
