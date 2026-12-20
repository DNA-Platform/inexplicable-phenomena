import { Content, Paragraph, Parenthetical, Section, Title, Word } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { TableOfContents } from '../reference/1.1-on-contents~code.tsx';
import { Fold } from '../reference/1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <TableOfContents />
        <Title>
            [[ Table of Contents ]]
        </Title>
        <Section>
            <Fold>$[[ ./The Conventions ]]</Fold>
            <Paragraph>
                <Content>$[[ ./A Chemical Is a Class, and a Page Writes Its Component ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Spelling of a Field Says Who May Write It ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Press Assigns a Fresh Value ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./What Is Written Inside Arrives in a Constructor Named for the Class ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Part Is Asked For in the Method That Draws It ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Stand-In Is Registered Once, Before Anything Draws ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Work on the Page Waits for a Phase, Not a Hook ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./State Shared Across a Page Is an Atom Made Once ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Theme Reaches Every Rule Through the Chemical That Provides It ]]</Content>
            </Paragraph>
        </Section>
        <Section>
            <Fold>$[[ ./The Gaps ]]</Fold>
            <Paragraph>
                <Content>$[[ ./A Component Written Over Another Is Not Seen as a Change ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Word a Chapter Writes Is Never Asked For ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Phase Asked in a Handler's Body Answers at Once ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./An Atom Keeps Only Strings, Numbers, Booleans and Null ]]</Content>
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                <Word>
                    <Content>$[[ Chemistry ]]</Content>
                </Word>
                <Word>
                    <Content>$[[ ./Synopsis ]]</Content>
                </Word>
                <Word>
                    <Content>$[[ ./Table of Contents ]]</Content>
                </Word>
            </Paragraph>
        </Section>
    </Chapter>
);
