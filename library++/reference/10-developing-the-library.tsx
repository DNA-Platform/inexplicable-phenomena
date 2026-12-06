import { Append, Chapter, Heading, Line, List, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Listing } from './12-the-reference-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Tools</Part>
        <Title>[[ Developing the Library ]]</Title>
        <Section>
            <Heading>1. The loop</Heading>
            <Paragraph>
                <List />
                <Line>1.1 A save shows on an open page in under a second; a bind is the gate at the end of a piece of work and never the way to look during one.</Line>
                <Line>1.2 The workbench beside this chapter is the loop: it serves the library live from its sources, keeps one browser open on it, and answers a look with what it found and a photograph. Borrowed from the librarian's own library on 30 October 2026, its built address this library's.</Line>
                <Line>1.3 It is opened once and left open, node library++/reference/10-developing-the-library~workbench.mjs, and asked from another terminal with look and a book's address, phone for a phone's width, built for the site the last bind made, close at the end.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. The bind and the site</Heading>
            <Paragraph>
                <List />
                <Line>2.1 In the binding beside the site, npm run bind binds every book and leaves the site under the base the configuration names, and npm run preview with its port, 4343 here, serves what the bind left.</Line>
                <Line>2.2 The site is committed as it is bound, and what is published is what was committed.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>3. Where a component goes</Heading>
            <Paragraph>
                <List />
                <Line>3.1 A component lives beside the chapter that specifies it. What the whole library wears — the book, the theme, the running head, the faces — stands in this manual, one chapter and its code each.</Line>
                <Line>3.2 A subject's reference holds what speaks the subject's own language, and nothing a second subject would borrow. The moment a second subject wants a component, it is lifted up to this manual and the subject re-exports it, so its books keep one door. On my word of 19 November 2026: "Yes you need to generalize... Time to bring them up." No subject holds such a component today: mathematics held a theorem and a proof until my word of 21 November 2026 struck them, and this clause states the rule without an instance until one is earned.</Line>
                <Line>3.3 A book's own one-off stands beside its appendix, the way the sketch's tools stand in The Design; it enters no reference until a second book asks for it.</Line>
                <Line>3.4 The dress of a special chapter belongs to its format in the faces, never to a book's hand: a book says what a chapter is, and the format says what that looks like, so saying it is enough in every book at once.</Line>
            </Paragraph>
        </Section>
        <Listing />
        <Append
            identifier="workbench"
            type=".mjs"
        >
            ![[ workbench.mjs ]]
        </Append>
    </Chapter>
);
