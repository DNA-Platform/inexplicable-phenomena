import { Append, Heading, Line, List, Means, Paragraph, Section, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Viewer } from '../reference/2.3-on-designs~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';
import { Abstraction, Diagram } from '../reference/2.3.3-on-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ Manuals ]]
            <Subtitle>Parts, Specifications and Code</Subtitle>
        </Title>
        <Hierarchy root="manual/$ReferenceManual" />
        <Paragraph>
            A <Means>$[[ Reference Manual ]]( Public Reference Manual / On Manuals )</Means> is a <Means>$[[ Book ]]( ./Books )</Means> whose Chapters are grouped into Parts. It opens at its first Part, as every Book opens at its first Chapter. Every numbered Chapter is in a Part, each Chapter starts with a <Means>$[[ Specification ]]( Public Reference Manual / On Specifications )</Means>, and the Illustrations of a Chapter are Listings, one for each text file beside the Chapter. This design does not change the content of the manual. It changes only the presentation of the content.
        </Paragraph>
        <Hierarchy root="manual/$PartCover manual/$Fold manual/$Appendix manual/$Specification manual/$Listing" />
        <Paragraph>
            Parts can be nested, but the model has no nesting. A Part has only a name. The cover of a Part has the Part Annotation of the Part that contains it, and the Title of that cover is the name of the Part that it covers. The Navigator shows the nesting. Every Book can have an Appendix, and this chapter designs it because the Manual has one. Whether the index of a chapter belongs in the model is an open question.
        </Paragraph>
        <Section>
            <Heading>The Manual's Parts</Heading>
            <Paragraph>
                The position of every part and chapter of the Reference Manual
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Patterns in What Was Said</Heading>
            <Paragraph>
                The Reference Manual is organized like the type system of a component library. Each part documents one type, such as Chapter or Book, and each chapter of the part documents a specific type of it. The manual has two levels and many parts.
            </Paragraph>
            <Paragraph>
                The chapter for a general type contains the chapters for its specific types. A type that has specific types of its own becomes a part inside its part. An Autobiography is a type of Biography, so On Autobiographies is in On Biographies. Nesting is limited: every leaf is a chapter, and a part inside a part is the deepest level.
            </Paragraph>
            <Paragraph>
                In a book that has parts, every chapter is in a part except the three required chapters: the Cover, the Synopsis and the Table of Contents. A part has the layout of a chapter, with a catalogue of the parts and chapters that it contains. The cover of a part combines a cover and a synopsis, and it has an example piece of code.
            </Paragraph>
            <Paragraph>
                The title of every part and every chapter is On followed by a plural noun. The author sets the order of the parts, and the chapters of a part are in alphabetical order. On Chapters is the first part, and On Books is the second.
            </Paragraph>
            <Paragraph>
                The Reference Manual contains the code that more than one book of the library uses. The code of each type is in the chapter for that type: the code of the design book is in On Designs, a chapter of the part On Books. The manual does not copy code that is already in the package. The organization of the manual must work for a large amount of code.
            </Paragraph>
            <Paragraph>
                A Subject is a type of book that catalogues books. The Library is the first Subject, so On Libraries is in On Subjects. The table of contents of a Subject is a catalogue of cards, and each card links to a book and its synopsis, so On Cards is also in On Subjects.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Where the Code Goes</Heading>
            <Paragraph>
                The file name of a chapter is its number followed by its title. The cover of a part has a number such as 2, a chapter of that part 2.5, and a chapter of a part inside it 2.5.1, and the binder orders the files by these numbers. Code that the library defines is in a code file beside its chapter. A type that the package defines has its code in the package, and its chapter has its specification. A class that renders only a piece of another class is in the chapter of that other class. For example, the classes that render the text of the Front are in On Covers. Where a chapter has more than one code file, the Content Catalogue lists each file. The manual contains only what the library has, and the utilities are named for what they do to a book, so On Organization contains On Bindings, On Moves and On Proofs.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Where the Illustrations Go</Heading>
            <Paragraph>
                Any book can use an Abstraction. The manual documents its illustrations in two places: Listings in On Manuals, and the other types in On Designs. The two figures below show two options. In the first, On Abstractions and On Code Abstractions are in On Designs, and no other chapter moves. In the second, a new part, On Illustrations, contains every type of illustration that a book shows beside its Page. The choice between the two is open.
            </Paragraph>
            <Diagram name="On Designs">
                On Abstractions and On Code Abstractions under On Designs
            </Diagram>
            <Diagram name="On Illustrations">
                A new part for every type of illustration beside the Page
            </Diagram>
        </Section>
        <Section>
            <Heading>The Manual's Questions</Heading>
            <Paragraph>
                <List />
                <Line>Are the parts in alphabetical order too, or only the chapters in each?</Line>
                <Line>On Subjects and On Subject Catalogues specify one type of book from two sides, its cover and a chapter for each book it catalogues. Are they one chapter?</Line>
                <Line>Two classes are named $Turn: the Annotation in the package, and the Word in a Content Catalogue that expands and collapses a part.</Line>
                <Line>Specification names two things: the figure a chapter opens with, and the clauses of a type. On Specifying is the second.</Line>
                <Line>The package's collection, identifier, reflection and html are not used by an author, and have no chapter here.</Line>
                <Line>What the sign between two types means on a Type line, and what the comma means.</Line>
            </Paragraph>
        </Section>
        <ObjectModel />
        <Viewer />
        <Abstraction />
        <Append
            identifier="design"
            type=".html"
        >
            ![[ design.html ]]
        </Append>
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
