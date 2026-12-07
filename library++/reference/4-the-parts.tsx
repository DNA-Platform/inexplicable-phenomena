import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Example, Inset } from './2-the-chapter~code.tsx';
import { Listing } from './12-the-reference-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Books</Part>
        <Title>[[ The Parts ]]</Title>
        <Section>
            <Heading>1. What a part is</Heading>
            <Paragraph>
                A part is a name a chapter wears to stand with others. It is written in every chapter of the part and in no other place, so the parts of a book and their order are what the chapters say rather than a second list that can disagree with them.
            </Paragraph>
            <Paragraph>
                <List />
                <Line>1.1 A part has a name and nothing else. It carries no address, so it is never a link.</Line>
                <Line>1.2 The parts of a book stand in the order their first chapters do.</Line>
                <Line>1.3 A chapter may wear no part. A book whose chapters wear none has no parts.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. The grammar of a part</Heading>
            <Inset
                identifier="grammar"
                type=".txt"
                language="ebnf"
            />
        </Section>
        <Section>
            <Heading>3. A part has a little cover</Heading>
            <Paragraph>
                Doug, 5 December 2026: "I always think of the way The Once and Future King had four parts and each one had a little tiny cover. In this case I would include a synopsis of the part in the part."
            </Paragraph>
            <Paragraph>
                <List />
                <Line>3.1 A part's cover is a chapter. It wears the part, it is titled as the part is named, and it says in its own words what the part holds.</Line>
                <Line>3.2 A part's cover is not counted. It is where a reader of the part begins and not a chapter they are anywhere in, so the numbering passes over it.</Line>
                <Line>3.3 The cover keeps an example beside it, which is the file a reader of the part reads before any chapter of it.</Line>
                <Line>3.4 Nothing is written twice. The chapters a part holds are the chapters that wear its name, the table lists them in the order they stand, and what the part is is said on its cover and nowhere else.</Line>
            </Paragraph>
            <Example
                source="source-1"
                prints="prints-1"
            />
        </Section>
        <Section>
            <Heading>4. The fold</Heading>
            <Paragraph>
                Doug, 7 December 2026: "The table has no indent. It should list the part as the root node."
            </Paragraph>
            <Paragraph>
                <List />
                <Line>4.1 A fold is the part's name at the head of the part's section of the table of contents, the root the part's chapters stand under. A table writes a fold over each part's chapters and nothing else for its parts.</Line>
                <Line>4.2 A fold is a heading whose words are a reference to the part's cover, so pressing a fold's name is an ordinary chapter turn, on my word of 5 December 2026: "when you click on another one, it is more like a chapter transition." The theme takes the press away from every other heading's link and leaves a fold's, since a fold's goes to its part's cover and its toggle stands inside it.</Line>
                <Line>4.3 A fold is anonymous. A heading whose words are a reference takes the target's own address for itself, and two elements answering to one address is a page the binder refuses, so the fold keeps the link and gives up the address.</Line>
                <Line>4.4 A fold holds whether it is shut, and starts open. Before its name it writes a toggle, a word with the role of a button, handed the fold as its folder, whose press shuts or opens that folder and never turns the page. The state is the fold's own field, so a fold shut stays shut across a turn. On my word of 7 December 2026: "Drive the app and check every arrow of the tree... The tree needs to work."</Line>
                <Line>4.5 A folder is whatever holds whether it is shut, and a toggle is handed any folder. A fold is one; the other is a chapter that keeps several files, <Means>$[[ ./The Reference Manual ]]</Means> 5.3.</Line>
                <Line>4.6 What a table makes of its folds is not this chapter's. In a manual the table is a content tree and a part is a folder of it, <Means>$[[ ./The Reference Manual ]]</Means>, section 5. On a table's own page, and in a book that is not a manual, a fold is the part's name over its chapters and its toggle is not drawn, <Means>$[[ ./The Faces ]]</Means> 1.5.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>5. What is not built</Heading>
            <Paragraph>
                <List />
                <Line>5.1 The manual is the only book with parts. The other three keep the one section their tables already have, which the grammar's second form allows. See <Means>$[[ ./The Reference Manual ]]</Means>, section 5, for the content tree drawn from this same table.</Line>
                <Line>5.2 A part's section of the table holds its chapters and no synopsis. The synopsis the grammar once required was struck when the cover became a chapter, since what a part is is said there.</Line>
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
    </Chapter>
);
