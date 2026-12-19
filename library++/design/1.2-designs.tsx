import { Append, Heading, Means, Paragraph, Section, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';
import { Drawing } from '../reference/2.3.3-on-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ Designs ]]
            <Subtitle>A Type of Illustration, of Two Interfaces</Subtitle>
        </Title>
        <Hierarchy root="manual/$DesignBook manual/$Device" />
        <Paragraph>
            The book of designs reads as a <Means>$[[ Reference Manual ]]( ./Manuals )</Means> does, with Designs where the Manual has Listings, so it takes another name, Design Book, and frees Design for the illustration. A Device is said of the Book, one at a time.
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
            An Abstraction is an illustration drawn in characters, light on dark, and any book may have one; a Code Abstraction is the kind a design book keeps of its code. Its drawings go down the Illustrator, each on a plate of its own; a press on one takes the Page to the Drawing that discusses it, the same drawing set as a figure in the words, and a press on a box opens the place that documents the class, in a tab of its own. Both are built, in <Means>$[[ On Abstractions ]]( Public Reference Manual / On Abstractions )</Means> and <Means>$[[ On Code Abstractions ]]( Public Reference Manual / On Code Abstractions )</Means>.
        </Paragraph>
        <Paragraph>
            A Figure on the Page holds an illustration, with its caption and its controls, and the same illustration stands in the Illustrator, the more immersive space, so a page often shows one in both.
        </Paragraph>
        <Paragraph>
            A Sketch is drawn in HTML and a Code Abstraction in characters, and both are designs. Is Design a class they both extend, or a type said of either in a design book, carrying its versions and its devices? Both are drawn beside.
        </Paragraph>
        <Paragraph>
            Design Book or Sketchbook, Sketch or Screen, Object Model or Class Hierarchy are open.
        </Paragraph>
        <Section>
            <Heading>How a Sketch Is Ordered</Heading>
            <Drawing name="Sketch">
                A Sketch, in the order it is written
            </Drawing>
            <Paragraph>
                A Sketch is one HTML file beside the chapter it designs, ordered so that a feature can be finished, folded into the design or dropped without touching any other. The page comes first, captured from the library and never edited; then the core and the notes; then one block for each feature, in the order the features came; and last the stage, with its devices, its panel and its preview. The <Means>$[[ design of Books ]]( ./Books )</Means> is written this way and is the one to copy. A design of something the library doesn't have yet has no page to capture, so it begins from <Means>$[[ the template ]]( ./The Template of This Book )</Means> in the appendix, which has the page already.
            </Paragraph>
            <Drawing name="Feature">
                A feature, one block that can be withheld or deleted whole
            </Drawing>
            <Paragraph>
                A feature is said of the page the way <Means>$[[ an annotation is said of its writing ]]( Public / A Type Draws Through a Layer or Its Note )</Means>, and never written into it. Every attribute, class, element and listener it adds goes through the core, which keeps a note of each, so a feature that is <Means>$[[ withheld ]]( Public / A Family Regulates by Expression )</Means> takes back all it said, and one that is deleted leaves nothing behind. Its rules are gated on what it says of the page, never on an off, since a rule that hides only on an off shows again the moment its control is gone. A feature listens at the document or below and the stage at the window, so a feature always hears a key first.
            </Paragraph>
            <Drawing name="Life">
                A feature from its trial to its deletion
            </Drawing>
            <Paragraph>
                A feature has a state. On trial, it asks one question, in words a reader would use. Its choices are drawn small beside their names, the first of them always the page as it is today, and a press on one goes to the place and shows it working. Once a choice is agreed its state becomes in, the question goes, and the page is drawn with it, which is all that agreeing changes. Built in the library, it reaches the design when the page is captured again, and its block is deleted. A Sketch is never retired: its features leave one by one as they are built, and where one cannot be taken out cleanly a little dormant code is tolerated.
            </Paragraph>
            <Paragraph>
                Features compose. Any of them can be on at once, so a choice changes its own feature and leaves the others as they stand, and a feature that cannot be laid over the rest is resolved before a new one is added. Each feature is written with a note on how the library's abstractions would build it, so building begins from a plan rather than a guess; and features are built and tested one at a time, each driven against the same pages before the next is begun, which is far easier than finishing several at once.
            </Paragraph>
        </Section>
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
    </Chapter>
);
