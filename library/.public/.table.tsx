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
            <Fold>$[[ ./The Strategy ]]</Fold>
            <Paragraph>
                <Content>$[[ ./Subclassing and Composition ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Test ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Where a Class Lives ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./How a Subject Customises ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Three Subjects, Worked ]]</Content>
            </Paragraph>
        </Section>
        <Section>
            <Fold>$[[ ./The Conventions ]]</Fold>
            <Paragraph>
                <Content>$[[ ./An Abstract Kind Is a Type Said of a Writing ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Subclass Once, at the Base ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Layout Reads Types ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Book Confers Types at Bind ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Type Draws Through a Layer or Its Note ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Face Is a Subclass of a Type ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Family Regulates by Expression ]]</Content>
            </Paragraph>
        </Section>
        <Section>
            <Fold>$[[ ./The Gaps ]]</Fold>
            <Paragraph>
                <Content>$[[ ./A Type Cannot Change What Its Writing Writes ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Type Cannot Give Its Writing a Member ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Two Looks on One Element Resolve by Order ]]</Content>
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                <Word>
                    <Content>$[[ Public ]]</Content>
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
