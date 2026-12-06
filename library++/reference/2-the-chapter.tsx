import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Example, Inset } from './2-the-chapter~code.tsx';
import { Listing } from './12-the-reference-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Books</Part>
        <Title>[[ The Chapter ]]</Title>
        <Section>
            <Heading>1. Preliminaries</Heading>
            <Paragraph>
                A book is a composition of parts. A chapter is the canonical part of a book. A cover and a table of contents are not generally thought of as chapters, and here they are expressed as special types of chapter, which is the subject of <Means>$[[ ./The Special Chapters ]]</Means>.
            </Paragraph>
            <Paragraph>
                <List />
                <Line>1.1 A definition is what a chapter is, printed: the fields said of it, in order, above a rule.</Line>
                <Line>1.2 A field is one line of a definition: a name, a colon, a space, and what the chapter holds for it.</Line>
                <Line>1.3 A writing is anything a chapter holds below the rule.</Line>
                <Line>1.4 A link is a display text in brackets followed by an address in parentheses, and it is clickable where it stands.</Line>
                <Line>1.5 A mark is a number in brackets standing after a writing, naming an entry in the Annotations block that closes its section.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. The grammar of a chapter</Heading>
            <Paragraph>
                This grammar describes what a chapter prints and never what it is written in. A chapter is written in the words of the package; what follows is the form it takes when it is printed rather than drawn.
            </Paragraph>
            <Inset
                identifier="grammar"
                type=".txt"
                language="ebnf"
            />
        </Section>
        <Section>
            <Heading>3. The definition</Heading>
            <Paragraph>
                <List />
                <Line>3.1 A chapter must hold exactly one title, and that title holds the address the chapter answers to.</Line>
                <Line>3.2 A necessary field is printed always, with nothing after its name where the chapter holds nothing for it. Title, Book, Type and Index are necessary.</Line>
                <Line>3.3 An optional field is printed only where the chapter holds it. Part is optional.</Line>
                <Line>3.4 Fields must be printed in the order the specification gives, and a specification that changes an inherited field keeps the place that field was given.</Line>
                <Line>3.5 Title and Book are printed as links. A title's address is the chapter's own; a book's is the book that holds the chapter, which the chapter never writes down and reaches through the composition it stands in.</Line>
                <Line>3.6 Type is the most specific thing the chapter is.</Line>
                <Line>3.7 Index is the chapter's place among the chapters of its book, counted from one.</Line>
                <Line>3.8 The rule must stand, even where a chapter holds no writings at all.</Line>
            </Paragraph>
            <Paragraph>
                A chapter with a title and one paragraph. Every example below gives the source a writer writes and the definition it prints, and the pair is a conformance test.
            </Paragraph>
            <Example
                source="source-1"
                prints="prints-1"
            />
            <Paragraph>
                A reference in a paragraph is printed as a link, inline, where it stands:
            </Paragraph>
            <Example
                source="source-2"
                prints="prints-2"
            />
            <Paragraph>
                A chapter that wears a part and keeps a file beside it:
            </Paragraph>
            <Example
                source="source-3"
                prints="prints-3"
            />
        </Section>
        <Section>
            <Heading>4. The writings</Heading>
            <Paragraph>
                <List />
                <Line>4.1 A section is printed as a heading at its level and then its blocks. A chapter may hold no sections at all, as the first example above does.</Line>
                <Line>4.2 A paragraph is printed as its text and a blank line.</Line>
                <Line>4.3 A resource is printed as the file it names and is never drawn, so an appended document is one line and not its contents.</Line>
                <Line>4.4 A writing in parentheses is hidden in the book and printed here. Nothing is elided from a definition; what this form drops is the styling, never the content.</Line>
                <Line>4.5 A mark stands after the writing it is said of, and its entry stands in the Annotations block that closes the section.</Line>
                <Line>4.6 A chapter's own marks are its fields. They stand at the head and carry no number, because a number exists so that a mark can point at an entry, and nothing in a chapter points at its title.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>5. Where the library does not yet conform</Heading>
            <Paragraph>
                <List />
                <Line>5.1 Index. A chapter's number lives in the theme as a counter and nowhere in the object, and a counter counts the chapters it draws, so on a page that opens one chapter at a time every chapter is the first: measured 5 December 2026, The Theme reads Chapter 1, and so does The Books, which is the tenth. The examples above print the index this form requires. The library prints the line blank, which is honest, and it holds until a chapter holds its own number.</Line>
                <Line>5.2 Annotations. The twenty-one marking sorts of the package draw nowhere since the rail was struck on 21 November 2026, so no section of this library closes with an Annotations block. The production stands; nothing yet emits it.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>6. How the insets and examples on this page are drawn</Heading>
            <Paragraph>
                <List />
                <Line>6.1 An inset is a code block set into the prose, where a listing lists a file of the book's own. It takes the listing's night rather than a second palette, and it is a face: it writes nothing a code block does not already write.</Line>
                <Line>6.2 An example is a source and what it prints, numbered by the book, which is the form a markdown specification uses. The CommonMark specification says why of its own: "It contains many examples with side-by-side Markdown and HTML. These are intended to double as conformance tests."</Line>
                <Line>6.3 Every specimen is a file beside this chapter rather than a string inside it, so the form can be read, copied and checked without the chapter being opened.</Line>
            </Paragraph>
        </Section>
        <Listing
            identifier="code"
            type=".tsx"
        />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="grammar"
            type=".txt"
        >
            ![[ grammar.txt ]]
        </Append>
        <Append
            identifier="source-1"
            type=".txt"
        >
            ![[ source-1.txt ]]
        </Append>
        <Append
            identifier="prints-1"
            type=".md"
        >
            ![[ prints-1.md ]]
        </Append>
        <Append
            identifier="source-2"
            type=".txt"
        >
            ![[ source-2.txt ]]
        </Append>
        <Append
            identifier="prints-2"
            type=".md"
        >
            ![[ prints-2.md ]]
        </Append>
        <Append
            identifier="source-3"
            type=".txt"
        >
            ![[ source-3.txt ]]
        </Append>
        <Append
            identifier="prints-3"
            type=".md"
        >
            ![[ prints-3.md ]]
        </Append>
    </Chapter>
);
