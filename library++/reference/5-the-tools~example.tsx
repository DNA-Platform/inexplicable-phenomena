import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Listing } from './12-the-reference-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Tools</Part>
        <Title>[[ An Example Tool ]]</Title>
        <Section>
            <Heading>1. What a tool chapter is</Heading>
            <Paragraph>
                <List />
                <Line>1.1 A tool chapter documents one word the library draws its books with, and the word's code stands beside the chapter in a file named for what it holds.</Line>
                <Line>1.2 The clauses are numbered by hand, section first and clause second, so a clause can be cited from another chapter and keep its number when a paragraph moves.</Line>
                <Line>1.3 A clause states what the thing does and, where a ruling made it so, whose words those were and on what day. The code carries no comment that the chapter could carry instead.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. How it names its code</Heading>
            <Paragraph>
                <List />
                <Line>2.1 The chapter appends its file and lists it. The append names the file so the binder knows the chapter keeps it; the listing draws it, in the pane beside these words while the book is editing and under the chapter otherwise.</Line>
                <Line>2.2 A chapter that keeps a file and does not name it is refused, which is the binder saying that a file nobody claims is a file nobody maintains.</Line>
                <Line>2.3 The word this chapter would document is exported from that file and imported by the chapters that write it, never by a barrel, because a book's bundle is the closure of what it imports.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>3. Where it points</Heading>
            <Paragraph>
                A tool chapter cites the chapters it depends on rather than repeating them, as this sentence cites <Means>$[[ The Chapter ]]</Means> for the form every book here is printed in.
            </Paragraph>
        </Section>
        <Listing
            identifier="example"
            type=".tsx"
        />
        <Append
            identifier="example"
            type=".tsx"
        >
            ![[ example.tsx ]]
        </Append>
    </Chapter>
);
