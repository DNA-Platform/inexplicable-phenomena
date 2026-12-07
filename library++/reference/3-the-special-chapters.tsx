import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Example, Inset } from './2-the-chapter~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Books</Part>
        <Title>[[ The Special Chapters ]]</Title>
        <Section>
            <Heading>1. A chapter wearing a word</Heading>
            <Paragraph>
                A cover is a chapter. So is a synopsis, and so is a table of contents. None of them is a kind of chapter in the type hierarchy: each is a plain chapter that says what it is, and the saying is a word said of the chapter.
            </Paragraph>
            <Paragraph>
                <List />
                <Line>1.1 Everything said of chapters reaches them. The drawn title and the navigation: they are chapters first, and a book writes no special layout for any of them. The editor's grid alone passes over the three, by asking each what it is, <Means>$[[ ./The Reference Manual ]]</Means> 5.11.</Line>
                <Line>1.2 A book's specification may demand exactly one of each, because a book asks its chapters what they are rather than being handed three slots to fill.</Line>
                <Line>1.3 A special chapter replaces the chapter's Definition and nothing else. Its Rule and its Writings are the chapter's, unchanged.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. The grammar of the three</Heading>
            <Inset
                identifier="grammar"
                type=".txt"
                language="ebnf"
            />
            <Paragraph>
                Of is a proxy name and is flagged: a synopsis knows the book it summarizes, and nothing in the library has yet had to say so in a line.
            </Paragraph>
        </Section>
        <Section>
            <Heading>3. The change, stated as a change</Heading>
            <Paragraph>
                A grammar says what a thing is. It does not say what moved. Three operations are enough to say that, and they are written as a plus, a tilde and a minus.
            </Paragraph>
            <Inset
                identifier="changes"
                type=".txt"
                language="plaintext"
            />
            <Paragraph>
                <List />
                <Line>3.1 Add puts a new field after the fields it inherits. Replace puts a field in the place the base gave it, so an overridden Type is still read third. Remove takes a field out, and nothing prints in its place.</Line>
                <Line>3.2 The three are not invented for the page. A specification collects its fields by walking the chain it extends, base first, keyed by name, so adding is a new name, replacing is the same name, and removing is a name answered with nothing.</Line>
                <Line>3.3 All three remove Index, and the removal is not a matter of taste. Each takes the canonical mark off its chapter when it defines it, and that mark is what the theme's counter keys on, so all three are already uncounted on the page. A reader arriving at a cover is not anywhere in a book yet, and a number would tell them they were.</Line>
                <Line>3.4 Author, Subject, About and Tagline are written in the cover file and nowhere else, because each is said of a cover and a specification refuses it anywhere else. They are not fields of a book: a book has no voice of its own, and everything a reader learns about a book is said by its cover.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>4. The cover of this library</Heading>
            <Paragraph>
                The source of the cover of <Means>$[[ Public Library ]]</Means>, and the definition it prints. Read it against the chapter's own definition in <Means>$[[ ./The Chapter ]]</Means>: no Index line stands, Type reads Cover, and five fields have arrived under it.
            </Paragraph>
            <Example
                source="source-1"
                prints="prints-1"
            />
        </Section>
        <Section>
            <Heading>5. The names of the files</Heading>
            <Paragraph>
                <List />
                <Line>5.1 A book is a folder. The four files that begin with a dot are the book itself and its three special chapters: .book is the class every page of it is drawn by, and .cover, .synopsis and .table are the three chapters that say what they are.</Line>
                <Line>5.2 Every other chapter is a numbered file named for the thing it is, as this one is, and the number is the order the chapters stand in rather than anything the chapter holds.</Line>
                <Line>5.3 A file beside a chapter carries a tilde and is named for what it holds, one concern each: a chapter's own code, a document it keeps, a specimen it shows. It is reached by its name and never by its position.</Line>
            </Paragraph>
        </Section>
        <Append
            identifier="grammar"
            type=".txt"
        >
            ![[ grammar.txt ]]
        </Append>
        <Append
            identifier="changes"
            type=".txt"
        >
            ![[ changes.txt ]]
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
    </Chapter>
);
