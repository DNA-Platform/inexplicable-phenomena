import { Append, Heading, Means, Paragraph, Reminder, Section, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';
import { Drawing } from '../reference/2.3.3-on-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ Designs ]]
            <Subtitle>A Book Seen on Every Device</Subtitle>
        </Title>
        <Hierarchy root="manual/$Design manual/$Device" />
        <Paragraph>
            A Design is a Book, and the one thing it adds is the device it is seen on. A Device is an annotation on the book, a desktop until another is chosen, and only one at a time: 1, 2 and 3 choose the phone, the tablet and the desktop. F shows a chapter's design alone, and Escape brings the chapter back.
            <Reminder>
                A chapter that documents a design is one chapter in sections. Books is outlined as Introduction, Chapters, Layout with The Navigator, The Page and The Illustrator, Theme, and Interactive Reading with Interactives. Two parts are being sketched, the User Interface and the Programmer Interface, with the same sections, each shown with its own tab of the Illustrator, and every section with a figure.
            </Reminder>
            <Reminder>
                Every section is built alike: its words, with a summary to each paragraph; its look, in a figure a reader can press; and its code, in an abstraction.
            </Reminder>
            <Reminder>
                A design book is a technical book. It documents why a design is as it is, it is a little stylish because what it documents is design, and it is never told as a story. What is asked of a part while its writing is planned is never printed as a run of questions.
            </Reminder>
        </Paragraph>
        <Hierarchy root="manual/$Listing" />
        <Paragraph>
            A design book illustrates a chapter in three ways, each a <Means>$[[ Listing ]]( Public Reference Manual / On Listings )</Means> in the Illustrator. The Viewer shows the chapter's design, one HTML file beside it, on a desktop, a tablet and a phone, and a press on one opens the design in a tab of its own at that size. The <Means>$[[ Object Model ]]( Public Reference Manual / On Object Models )</Means> shows the classes of a codebase as a hierarchy a reader presses open, each with its members and its specification, and a square in its margin for a note. The <Means>$[[ Code Abstraction ]]( Public Reference Manual / On Code Abstractions )</Means> shows the same classes in characters, every name checked against the code.
            <Reminder>
                Every illustration in the Illustrator is also in the words, in the section that discusses it, so the Illustrator lists the parts of a chapter in the chapter's own order.
            </Reminder>
            <Reminder>
                The set of interactives is a design of its own beside Books, and it stands as the figure of the section on interactive reading.
            </Reminder>
            <Reminder>
                An abstraction shows the structure of the code: its classes and types, and what each is, has, contains and annotates. An arrangement of words set as an abstraction is writing, and it stands in the words.
            </Reminder>
            <Reminder>
                The content of a chapter is designed in a page of its own, content.html, outside the book. A design the chapter documents is general, and stands in the chapter's figures. The content page is about this one chapter, and nothing of it enters the book until it is integrated.
            </Reminder>
            <Reminder>
                The content page specifies the writing before any of it is written. Each section is given why it stands, each paragraph its subject, its points and why, and each figure why it is drawn. An example of the wording is a note on the specification, shut until opened, and the paragraphs are read in full, as subjects and reasons, or as subjects alone.
            </Reminder>
        </Paragraph>
        <Hierarchy root="package/$Figure" />
        <Paragraph>
            The Figure is the base of everything that stands in the line of reading, and the same illustration often stands in the Illustrator as well, the more immersive place. The Hierarchy is the figure this chapter uses: the classes of a codebase set in the words, starting at one class or at every root, captured off the code and never remembered.
        </Paragraph>
        <Section>
            <Heading>How a Design Is Ordered</Heading>
            <Drawing name="Order">
                A design, in the order it is written
            </Drawing>
            <Paragraph>
                A design is one HTML file beside the chapter it designs, ordered so that a feature can be finished, folded into the design or dropped without touching any other. The page comes first, captured from the library and never edited; then the core and the notes; then one block for each feature, in the order the features came; and last the stage, with its devices, its panel and its preview. The <Means>$[[ design of Books ]]( ./Books )</Means> is written this way and is the one to copy. A design of something the library doesn't have yet has no page to capture, so it begins from <Means>$[[ the template ]]( ./Templates )</Means> in the appendix, which has the page already.
            </Paragraph>
            <Drawing name="Feature">
                A feature, one block that can be withheld or deleted whole
            </Drawing>
            <Paragraph>
                A feature is applied to the page the way <Means>$[[ an annotation is applied to its writing ]]( Public / A Type Draws Through a Layer or Its Note )</Means>, and never written into it. Every attribute, class, element and listener it adds goes through the core, which records each, so a feature that is <Means>$[[ withheld ]]( Public / A Family Regulates by Expression )</Means> has everything it added removed, and one that is deleted leaves nothing behind. Its rules are gated on what it sets on the page, never on an off, since a rule that hides only on an off shows again the moment its control is gone. A feature listens at the document or below and the stage at the window, so a feature always receives a key first.
            </Paragraph>
            <Drawing name="Life">
                A feature from its trial to its deletion
            </Drawing>
            <Paragraph>
                A feature has a state. On trial, it is named beside the page with its choices under it, the first of them always the page as it is today, and a press on one goes to the place and shows it working. What is still to be said about it is said in a note under its choices, and either side may write there. Once a choice is agreed its state becomes in, its choices go, and the page is shown with it, which is all that agreeing changes. Built in the library, it reaches the design when the page is captured again, and its block is deleted. A design is never retired: its features leave one by one as they are built, and where one cannot be taken out cleanly a little dormant code is tolerated.
            </Paragraph>
            <Paragraph>
                Features compose. Any of them can be on at once, so a choice changes its own feature and no other, and a feature that cannot be laid over the rest is resolved before a new one is added. Each feature is written with a note on how the library's abstractions would build it, so building begins from a plan rather than a guess; and features are built and tested one at a time, each driven against the same pages before the next is begun, which is far easier than finishing several at once.
                <Reminder>
                    A promise is a test. Its sentence is on the page that shows the test's code, in the book's appendix, and a section links there for more.
                </Reminder>
                <Reminder>
                    Three questions are asked of every part of a design: is what a reader sees right, is the abstraction right, and is it documented well. The third is asked first, since the other two are answered from the chapter.
                </Reminder>
                <Reminder>
                    An appendix contains only what is its book's alone. A utility any book can use is in the Reference Manual, beside the chapter it serves.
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
            identifier="model"
            type=".json"
        >
            ![[ model.json ]]
        </Append>
    </Chapter>
);
