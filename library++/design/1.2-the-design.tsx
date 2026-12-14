import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';
import { Specification } from '../reference/2.4.5-on-specifications~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Class Hierarchy</Part>
        <Title>
            [[ The Design ]]
            <Subtitle>A Type of Illustration, of Two Interfaces</Subtitle>
        </Title>
        <Hierarchy root="manual/$DesignBook manual/$Device" />
        <Paragraph>
            The book of designs reads as a <Means>$[[ Reference Manual ]]( ./The Manual )</Means> does, with Designs where the Manual has Listings, so it takes another name, Design Book, and frees Design for the illustration. A Device is said of the Book, one at a time.
        </Paragraph>
        <Hierarchy root="planned/$Design" />
        <Paragraph>
            A Design is an Illustration of an interface, and there are two interfaces, so two kinds. A Sketch is the design of a user interface: a page on the Book's device, opened in a tab of its own by a press, where it can be seen at every size. An Object Model is the design of a coder interface, a codebase: its classes as a hierarchy a reader presses open, each with its members and what it says, and a square in its margin for a note. The Object Model is built, in <Means>$[[ On Object Models ]]( Public Reference Manual / On Object Models )</Means>, and this book is the first to use it.
        </Paragraph>
        <Hierarchy root="manual/$Hierarchy" />
        <Paragraph>
            The Hierarchy is the figure an Object Model draws and the words draw, starting at one class or at every root; what it shows is captured off the code and off the design file, never remembered.
        </Paragraph>
        <Hierarchy root="manual/$Abstraction" />
        <Paragraph>
            An Abstraction is an illustration drawn in characters, light on dark, and any book may have one; a Code Abstraction is the kind a design book keeps of its code. Its drawings go down the Illustrator, each a plate of its own with a lighter border; a press on one takes the Page to the section that discusses it, and a press on a box opens the place that documents the class, in a tab of its own. Both are built, in <Means>$[[ On Abstractions ]]( Public Reference Manual / On Abstractions )</Means> and <Means>$[[ On Code Abstractions ]]( Public Reference Manual / On Code Abstractions )</Means>.
        </Paragraph>
        <Paragraph>
            A Figure on the Page holds an illustration, with its caption and its controls, and the same illustration stands in the Illustrator, the more immersive space, so a page often shows one in both.
        </Paragraph>
        <Paragraph>
            A Sketch is drawn in HTML and a Code Abstraction in characters, and both are designs. Is Design a class they both extend, or a type said of either in a design book, carrying its versions and its devices? Both are drawn beside.
        </Paragraph>
        <Specification />
        <Paragraph>
            Design Book or Sketchbook, Sketch or Screen, Object Model or Class Hierarchy are open.
        </Paragraph>
        <CodeAbstraction />
        <ObjectModel />
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="model"
            type=".json"
        >
            ![[ model.json ]]
        </Append>
        <Append
            identifier="specification"
            type=".md"
        >
            ![[ specification.md ]]
        </Append>
    </Chapter>
);
