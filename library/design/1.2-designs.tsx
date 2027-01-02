import { Append, Heading, Means, Paragraph, Reminder, Section, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';
import { Diagram } from '../reference/2.3.3-on-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ Designs ]]
            <Subtitle>A Book Seen on Every Device</Subtitle>
        </Title>
        <Hierarchy root="manual/$Design manual/$Device" />
        <Paragraph>
            A Design is a Book that adds one feature: the device that shows the Book. A Device is an Annotation on the Book. The default Device is a desktop, and a Book has one Device at a time. The keys 1, 2 and 3 select the phone, the tablet and the desktop. The F key shows the design of a chapter without the chapter, and Escape shows the chapter again.
            <Reminder>
                A chapter that documents a design is one chapter divided into sections. A design has two sides, Design and Abstraction, named like the two tabs of the Illustrator, and the selected tab is planned to control which side the chapter documents. The order of such a chapter is not decided. Books was once written as two parts in sequence, and that version was reverted because its first part had two figures for about twenty paragraphs.
            </Reminder>
            <Reminder>
                Every section has the same structure: text, with a summary for each paragraph; an interactive figure that shows the interface; and an abstraction that shows the code. A figure is next to the text that discusses it.
            </Reminder>
            <Reminder>
                A design book is a technical book about the reasons for a design. It is a little stylish, because its subject is design, and it is never written as a story. Questions that come up while a part is planned are not printed in the chapter as a list of questions.
            </Reminder>
        </Paragraph>
        <Hierarchy root="manual/$Listing" />
        <Paragraph>
            A chapter of a design book has three types of illustration, and each is a <Means>$[[ Listing ]]( Public Reference Manual / On Listings )</Means> in the Illustrator. The Viewer shows the design of the chapter, which is one HTML file beside the chapter, on a desktop, a tablet and a phone. Clicking a device opens the design in a new tab at the size of that device. The <Means>$[[ Object Model ]]( Public Reference Manual / On Object Models )</Means> shows the classes of a codebase as a hierarchy. Clicking a class expands it to show its members and its specification, and each class has a square in its margin for a note. The <Means>$[[ Code Abstraction ]]( Public Reference Manual / On Code Abstractions )</Means> shows the same classes as a diagram made of text characters, with every name checked against the code.
            <Reminder>
                Every illustration in the Illustrator is also a figure in the text, in the section that discusses it, so the Illustrator lists the illustrations of a chapter in the order of the chapter.
            </Reminder>
            <Reminder>
                The set of interactives is a separate design beside Books, and it is the figure of the section on interactive reading.
            </Reminder>
            <Reminder>
                An abstraction shows the structure of the code: its classes and types, and what each is, has, contains and annotates. An arrangement of words set as an abstraction is writing, and it stands in the words.
            </Reminder>
            <Reminder>
                A page that designs the content of one chapter was tried for Books, outside the book, and abandoned. The content of a chapter is judged in the chapter itself, read in the page. A design the chapter documents is general, and is in the chapter's figures.
            </Reminder>
            <Reminder>
                Each change to a chapter is small, and the author checks the rendered page before reporting the change. A look counts as unchanged only when its photograph matches the approved photograph and every promise still passes. The author counts the words of a chapter before and after a change, and rejects a change that adds words without a figure.
            </Reminder>
            <Reminder>
                The name of an abstraction is in Title Case when the abstraction is meant, and a relation between abstractions is stated in plain English: extends, is composed of, is a type on. A heading names its subject. A heading is never a question, and it never directly follows a title or another heading.
            </Reminder>
        </Paragraph>
        <Hierarchy root="package/$Figure" />
        <Paragraph>
            Figure is the base class of every illustration that appears in the text. The same illustration often appears in the Illustrator too, which is the more immersive space. This chapter uses the Hierarchy figure, which shows the classes of a codebase in the text, starting from one class or from every root class. A utility generates the Hierarchy from the code.
        </Paragraph>
        <Section>
            <Heading>How a Design Is Ordered</Heading>
            <Diagram name="Order">
                The parts of a design file, in order
            </Diagram>
            <Paragraph>
                A design is one HTML file beside the chapter that it designs. The file is ordered so that one feature can be finished, merged into the design or removed without a change to any other feature. The page is first: it is captured from the library and is never edited. The core and the notes follow, then one block for each feature in the order in which the features were added, and finally the stage with its devices, its panel and its preview. The <Means>$[[ design of Books ]]( ./Books )</Means> has this structure and is the model for other designs. A design for a part of the library that does not exist yet has no page to capture, so it starts from <Means>$[[ the template ]]( ./Templates )</Means> in the appendix, which includes a page.
            </Paragraph>
            <Diagram name="Feature">
                A feature, one block that can be withheld or deleted as a unit
            </Diagram>
            <Paragraph>
                A feature is applied to the page in the way that <Means>$[[ an Annotation is applied to its Writing ]]( Public / A Type Draws Through a Layer or Its Note )</Means>, and its code is never written into the page. A feature adds every attribute, class, element and listener through the core, and the core records each addition. When a feature is <Means>$[[ withheld ]]( Public / A Family Regulates by Expression )</Means>, the core removes everything that the feature added, and a deleted feature leaves no trace in the page. The style rules of a feature depend on a value that the feature sets on the page, and never on an off state, because a rule that hides content only in an off state shows the content again once the element that sets the off state is removed. A feature listens for events at the document or below it, and the stage listens at the window, so a feature always receives a key press before the stage does.
            </Paragraph>
            <Diagram name="Life">
                The states of a feature, from trial to deletion
            </Diagram>
            <Paragraph>
                A feature has a state. In the trial state, the panel beside the page lists the feature with its choices below it. The first choice is always the page as it is today, and clicking a choice scrolls to the relevant place and shows the choice working. Discussion of the feature goes in a note below its choices, and both the author and the reviewer can write there. When a choice is agreed, the state of the feature becomes in: the panel removes the choices and the page always shows the agreed choice. No other part of the design changes. After the feature is built in the library, the next capture of the page includes it, and the block of the feature is deleted from the design. A design is never retired. Its features are removed one at a time as they are built, and a small amount of dormant code is acceptable where a feature cannot be removed cleanly.
            </Paragraph>
            <Paragraph>
                Features compose. Any set of features can be on at the same time, so a choice changes only its own feature. A feature that conflicts with the others is resolved before a new feature is added. Each feature has a note that describes how the abstractions of the library would implement it, so implementation starts from a plan. Features are implemented and tested one at a time, each against the same pages, before the next feature is started.
                <Reminder>
                    A promise is a test. The sentence of a promise is on the page that shows the code of its test, in the appendix of the book, and a section links to that page.
                </Reminder>
                <Reminder>
                    Every part of a design is reviewed with three questions. Is the interface right? Is the abstraction right? Is the part documented well? The third question comes first, because the answers to the other two are read from the chapter.
                </Reminder>
                <Reminder>
                    An appendix contains only code that its own book uses. A utility that any book can use is in the Reference Manual, beside the chapter that it supports.
                </Reminder>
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
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);
