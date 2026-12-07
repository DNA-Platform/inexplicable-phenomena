import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Listing } from './12-the-reference-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Tools</Part>
        <Title>[[ The Book ]]</Title>
        <Section>
            <Heading>1. What a book is here</Heading>
            <Paragraph>
                <List />
                <Line>1.1 Every book in this library extends the library's own, so what a book is here is decided once and a change to it reaches all of them.</Line>
                <Line>1.2 The book class is the layout: the running head, the front drawn from what the book's cover says, then the chapters, and after them the file's page the editor shows. Its file is where the library's theme is registered, once, on the class every book extends.</Line>
                <Line>1.3 A cover's route opens at the top of the page; every other bookmark turns as the framework does, and a page opens at its top, never scrolled down, on my word of 16 November 2026. The theme holds the browser to it, <Means>$[[ ./The Theme ]]</Means> 1.12.</Line>
                <Line>1.4 Every chapter but the cover is navigated, said by the book at its bond before the bond reaches the chapters: the arrow looking back, the square to the table, the arrow looking on, above and below. On the table itself, on my word of 19 November 2026, the arrow looking back names the cover, and the square is a self the theme keeps in place, grey and unpressable, a door is never a door to the room it stands in.</Line>
                <Line>1.5 A special chapter is a base chapter wearing a word. The cover, the table of contents and the synopsis say what they are; the saying is a format said of the chapter, the book finds each by asking the chapter what it is, and its specification demands exactly one of each. Everything said of chapters, the drawn title and the navigation among it, reaches them because they are chapters first, and a book writes no special layout for any of them: where the editor leaves the three as plain pages it asks each what it is, <Means>$[[ ./The Reference Manual ]]</Means> 5.11. On my word of 16 November 2026: "Table of contents can be an attribute to capture polymorphism."</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. The book's class and what it says of every book</Heading>
            <Paragraph>
                <List />
                <Line>2.1 The class stands beside this chapter as its code, borrowed on 30 October 2026 from the binder's own test library, whose manual the team wrote, and rebuilt from here by sketches rather than kept.</Line>
                <Line>2.2 The theme it registers is <Means>$[[ ./The Theme ]]</Means>; the running head it draws is <Means>$[[ ./The Running Head and the Byline ]]</Means>; the front and the navigation are <Means>$[[ ./The Faces ]]</Means>.</Line>
                <Line>2.3 It says of every book the editor, the paging and the page mode, in that order, so the editor's layer is the book's nearest and a book opens on the page, on my word of 7 December 2026: "Yes reference manuals are special. They get their own parts. Every other book is normal." A manual says the editor mode after it, <Means>$[[ ./The Form ]]</Means> 1.4. The modes are <Means>$[[ ./The Reference Manual ]]</Means>'s, section 4.</Line>
                <Line>2.4 At its bond it hangs a branch on every entry of the table of contents, so no table writes one. A branch finds the chapter its entry means and the files that chapter's listing names, <Means>$[[ ./The Reference Manual ]]</Means> 5.5. The content tree is not said here. It is a manual's, said by the manual's own class, <Means>$[[ ./The Form ]]</Means> 1.4, as my word of 7 December 2026 had asked: "the table needs to be specified for all reference manuals in the reference manual". It stood here, on every book, for part of that day, and came off on my word that every other book is normal, 2.3.</Line>
                <Line>2.5 A book has a start, the chapter its front and its running head open it at, <Means>$[[ ./The Faces ]]</Means> 2.3 and <Means>$[[ ./The Running Head and the Byline ]]</Means> 1.1. A book's start is its table of contents. A manual overrides it with its first part, <Means>$[[ ./The Form ]]</Means> 1.4.</Line>
                <Line>2.6 While a book is editing, <Means>$[[ ./The Reference Manual ]]</Means> 5.11, it draws the open chapter and the table of contents and no other chapter, on my word of 7 December 2026: "The component is far too slow". Measured that day in this manual: a turn took from 1.4 to 3.5 seconds, the book redrawing all seventeen of its chapters and highlighting each chapter's code twice, and takes a median of 270 milliseconds since. A book on the page draws every chapter, as it always has.</Line>
            </Paragraph>
        </Section>
        <Listing />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
