import { Append, Heading, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Viewer } from '../reference/2.3-on-designs~code.tsx';
import { Abstraction } from '../reference/2.3.3-on-abstractions~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Reference Manuals</Part>
        <Title>[[ The Manual's Parts ]]</Title>
        <Paragraph>
            Where every part and chapter of the reference manual goes, read out of what was said about the manual.
        </Paragraph>
        <Section>
            <Heading>The Patterns in What Was Said</Heading>
            <Paragraph>
                A part is a type, and its chapters are the types of it: "Perhaps we have On Chapters, On Books, On Annotations, etc… and then it's still just the two level thing, but we have a lot more parts", since the manual is "representing something like type systems in a component library".
            </Paragraph>
            <Paragraph>
                The abstract holds the specific. A type that has types of its own grows into a part inside its part: "if you talk about something in the abstract and then talk about specific versions of it, you could ask one with respect to the other". So "Autobiography is a type of Biography", and On Autobiographies stands in On Biographies. The growth is bounded: "We want some nesting as a way of growing, but make sure the leaves are chapters and make sure not to runaway with nesting."
            </Paragraph>
            <Paragraph>
                Everything stands in a part: "if there are parts, everything is a part", and in a book with parts that is everything but "the three basic chapters", the cover, the synopsis and the table of contents. A part reads like a chapter, "with a parenthetical catalogue for navigating the parts and chapters it has, like a little microcosm of subjects and books", and its cover is "something like a cover and a synopsis" with "an example piece of code".
            </Paragraph>
            <Paragraph>
                Every part and every chapter is titled On and a plural. The parts stand "in order by hand and chapters in alphabetical order in the part", and "On Chapters is first, then On Books".
            </Paragraph>
            <Paragraph>
                The manual holds code: "The reference manual is where we put the code that we use across the library", and each type keeps its code in its chapter, as "the code for the design book should be in a chapter in On Books part called On Design. The code goes in there." What the package already holds is not copied: "Most of that exists already." And the organization "has to adapt to holding lots of code."
            </Paragraph>
            <Paragraph>
                A subject is a type of book that catalogues books, "a subject is a subject catalogue", and the library is a subject, "because the library is the first subject", so On Libraries stands in On Subjects. A subject's table of contents is a catalogue of cards, each card linking to a book and its synopsis, so On Cards stands there too.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Where the Code Goes</Heading>
            <Paragraph>
                A chapter's file is its number and its title. A part's cover is numbered 2, a chapter of it 2.5, and a chapter of a part inside it 2.5.1, which the binder orders number by number. The library's own code stands beside its chapter as its code file. A type the package already holds keeps its code in the package, and its chapter holds its specification. A class that only draws a piece of another stands in that other's chapter, as the words of the front stand in On Covers. Where a chapter keeps more than one piece of code, the tree shows each. The manual holds only what the library has, and the tools are named for what they do to a book, so On Organization holds On Bindings, On Moves and On Proofs.
            </Paragraph>
        </Section>
        <Section>
            <Heading>Where the Illustrations Go</Heading>
            <Paragraph>
                An Abstraction is true of any book, and the manual files its illustrations in two places, Listings under On Manuals and the rest under On Designs. Two placements are drawn beside: On Abstractions and On Code Abstractions under On Designs, where nothing else moves, or a part of their own, On Illustrations, for everything a book shows beside its Page. Which should it be?
            </Paragraph>
        </Section>
        <Viewer />
        <Abstraction />
        <Append
            identifier="sketch"
            type=".html"
        >
            ![[ sketch.html ]]
        </Append>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
    </Chapter>
);
