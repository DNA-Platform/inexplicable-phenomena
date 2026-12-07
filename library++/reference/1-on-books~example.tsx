import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';

export const chapter = () => (
    <Chapter>
        <Part>On Books</Part>
        <Title>[[ An Example Chapter ]]</Title>
        <Paragraph>
            This is a paragraph, and because it stands above every heading it belongs to
            the chapter rather than to any section of it. It is the plainest thing a
            chapter holds: a run of words, printed as its text and a blank line.
        </Paragraph>
        <Section>
            <Heading>1. This is a heading, and it opens a section</Heading>
            <Paragraph>
                This is the first paragraph of the first section. The heading above it is
                the section's canonical, which is the library's word for the one writing
                that says what the thing is, and a section without one is refused.
            </Paragraph>
            <Paragraph>
                This is the second paragraph. Nothing marks it as second; it is second
                because it stands second, which is the only way anything here is ordered.
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. This section holds a list</Heading>
            <Paragraph>
                <List />
                <Line>This is a line of a list, and the list is said of the paragraph that holds the lines rather than wrapped around them.</Line>
                <Line>This is a second line. It prints with a dash in front of it and no blank line after it.</Line>
                <Line>This is the last line, and the blank line after the list is the list's, not the line's.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>3. This section points somewhere</Heading>
            <Paragraph>
                This sentence holds a reference, and the reference is
                <Means>$[[ The .Public Reference Manual ]]( Public Reference Manual )</Means>,
                which is the book you are reading. It prints as a link, in brackets with
                its address in parentheses, and it is clickable where it stands.
            </Paragraph>
            <Paragraph>
                A reference is the only writing here that carries an address. A heading
                carries one too, but a heading's address is its own.
            </Paragraph>
        </Section>
        <Section>
            <Heading>4. This section keeps a file beside it</Heading>
            <Paragraph>
                Below this paragraph is a resource. It is the file this chapter is written
                in, named by the chapter and drawn nowhere, which is why you are reading
                it in the pane beside these words and not in the words themselves.
            </Paragraph>
        </Section>
        <Append
            identifier="example"
            type=".tsx"
        >
            ![[ example.tsx ]]
        </Append>
    </Chapter>
);
