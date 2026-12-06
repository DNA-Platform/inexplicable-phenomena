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
                <Line>3.1 A part's cover is a section of the table of contents: its name, a synopsis of what the part holds, and then the chapters of the part.</Line>
                <Line>3.2 The synopsis is written in the table and nowhere else, because a part's name is said in every chapter of the part and a synopsis said eight times is eight synopses.</Line>
                <Line>3.3 Nothing else is written twice. The chapters a part holds are the chapters that wear its name, and the table lists them in the order they stand.</Line>
            </Paragraph>
            <Example
                source="source-1"
                prints="prints-1"
            />
        </Section>
        <Section>
            <Heading>4. The parts fold</Heading>
            <Paragraph>
                Doug, 5 December 2026: "They start collapsed and when you click on another one, it is more like a chapter transition."
            </Paragraph>
            <Paragraph>
                <List />
                <Line>4.1 A table of contents whose sections are parts is Folded. One section stands open and the rest are shut, which is what makes opening one read as a turn rather than as a disclosure.</Line>
                <Line>4.2 A fold is the part's name, and it is pressed to open the part. It is a word whose element is a button, which is how this library has made a thing pressable since the bar's switches. It is not a heading: a heading mints a referent and wears a self-reference, and a button inside an anchor is neither valid nor pressable.</Line>
                <Line>4.3 Folded keeps only the name of the open part. The sections are marked the way a paginated book marks its pages, by moving one class rather than by building anything, so a press costs a paint and never a remount.</Line>
                <Line>4.4 Where nothing has been pressed, the part holding the open chapter stands open. That is one step from what he asked for and it is deliberate: a reader is never shown a table that does not say where they are. It is his to change.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>5. What is not built</Heading>
            <Paragraph>
                <List />
                <Line>5.1 The example resource a part might show. His "perhaps an example resource for what's in the part" is not built. A part's cover carries a name, a synopsis and its chapters, and nothing beside them.</Line>
                <Line>5.2 The manual is the only book with parts. The other three keep the one section their tables already have, which the grammar's second form allows, and neither is Folded. See <Means>$[[ ./The Reference Manual ]]</Means> for the tree the editor draws from this same table.</Line>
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
