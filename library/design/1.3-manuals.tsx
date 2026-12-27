import { Append, Heading, Line, List, Means, Paragraph, Section, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Viewer } from '../reference/2.3-on-designs~code.tsx';
import { Hierarchy, ObjectModel } from '../reference/2.3.1-on-object-models~code.tsx';
import { Abstraction } from '../reference/2.3.3-on-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Title>
            [[ Manuals ]]
            <Subtitle>Parts, Specifications and Code</Subtitle>
        </Title>
        <Hierarchy root="manual/$ReferenceManual" />
        <Paragraph>
            A <Means>$[[ Reference Manual ]]( Public Reference Manual / On Manuals )</Means> is a <Means>$[[ Book ]]( ./Books )</Means> with Parts. It opens at its first Part, as every Book opens at its first Chapter. Every numbered Chapter is in a Part, each Chapter opens with a <Means>$[[ Specification ]]( Public Reference Manual / On Specifications )</Means>, and its Illustrations are Listings, one for every text file beside a Chapter. Everything that is read today is unchanged, and only what shows it changes.
        </Paragraph>
        <Hierarchy root="manual/$PartCover manual/$Fold manual/$Appendix manual/$Specification manual/$Listing" />
        <Paragraph>
            Parts nest, and the model has no nesting: a Part has only its name, so a Part's cover carries the Part it is in and its Title names the Part it covers, and the Navigator shows the nesting as it shows everything else. The Appendix is every Book's, designed here because the Manual has one. Whether a chapter's index belongs in the model is open.
        </Paragraph>
        <Section>
            <Heading>The Manual's Parts</Heading>
            <Paragraph>
                Where every part and chapter of the reference manual goes, read out of what was said about the manual.
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Patterns in What Was Said</Heading>
            <Paragraph>
                A part is a type, and its chapters are the types of it: "Perhaps we have On Chapters, On Books, On Annotations, etc… and then it's still just the two level thing, but we have a lot more parts", since the manual is "representing something like type systems in a component library".
            </Paragraph>
            <Paragraph>
                The abstract contains the specific. A type that has types of its own grows into a part inside its part: "if you talk about something in the abstract and then talk about specific versions of it, you could ask one with respect to the other". So "Autobiography is a type of Biography", and On Autobiographies is in On Biographies. The growth is bounded: "We want some nesting as a way of growing, but make sure the leaves are chapters and make sure not to runaway with nesting."
            </Paragraph>
            <Paragraph>
                Everything stands in a part: "if there are parts, everything is a part", and in a book with parts that is everything but "the three basic chapters", the cover, the synopsis and the table of contents. A part reads like a chapter, "with a parenthetical catalogue for navigating the parts and chapters it has, like a little microcosm of subjects and books", and its cover is "something like a cover and a synopsis" with "an example piece of code".
            </Paragraph>
            <Paragraph>
                Every part and every chapter is titled On and a plural. The parts stand "in order by hand and chapters in alphabetical order in the part", and "On Chapters is first, then On Books".
            </Paragraph>
            <Paragraph>
                The manual contains code: "The reference manual is where we put the code that we use across the library", and each type's code is in its chapter, as "the code for the design book should be in a chapter in On Books part called On Design. The code goes in there." What is already in the package is not copied: "Most of that exists already." And the organization "has to adapt to holding lots of code."
            </Paragraph>
            <Paragraph>
                A subject is a type of book that catalogues books, "a subject is a subject catalogue", and the library is a subject, "because the library is the first subject", so On Libraries stands in On Subjects. A subject's table of contents is a catalogue of cards, each card linking to a book and its synopsis, so On Cards stands there too.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Where the Code Goes</Heading>
            <Paragraph>
                A chapter's file is its number and its title. A part's cover is numbered 2, a chapter of it 2.5, and a chapter of a part inside it 2.5.1, which the binder orders number by number. The library's own code is beside its chapter as its code file. A type already in the package has its code in the package, and its chapter has its specification. A class that only renders a piece of another is in that other's chapter, as the words of the front are in On Covers. Where a chapter has more than one piece of code, the tree shows each. The manual contains only what the library has, and the utilities are named for what they do to a book, so On Organization contains On Bindings, On Moves and On Proofs.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Where the Illustrations Go</Heading>
            <Paragraph>
                An Abstraction is true of any book, and the manual has its illustrations in two places, Listings under On Manuals and the rest under On Designs. Two placements are shown beside: On Abstractions and On Code Abstractions under On Designs, where nothing else moves, or a part of their own, On Illustrations, for everything a book shows beside its Page. Which should it be?
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Manual's Questions</Heading>
            <Paragraph>
                <List />
                <Line>Are the parts in alphabetical order too, or only the chapters in each?</Line>
                <Line>On Subjects and On Subject Catalogues specify one type of book from two sides, its cover and a chapter for each book it catalogues. Are they one chapter?</Line>
                <Line>Two classes are named $Turn: the package's annotation, and the word that turns a part in a Content Catalogue.</Line>
                <Line>Specification names two things: the figure a chapter opens with, and the clauses of a type. On Specifying is the second.</Line>
                <Line>The package's collection, identifier, reflection and html are not a writer's, and have no chapter here.</Line>
                <Line>What the sign between two types means on a Type line, and what the comma means.</Line>
            </Paragraph>
        </Section>
        <ObjectModel />
        <Viewer />
        <Abstraction />
        <Append
            identifier="model"
            type=".json"
        >
            ![[ model.json ]]
        </Append>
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
    </Chapter>
);
