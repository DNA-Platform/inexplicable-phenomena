import { Content, Heading, Paragraph, Parenthetical, Section, Title, Word } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { TableOfContents } from '../reference/1.1-on-contents~code.tsx';

export const chapter = () => (
    <Chapter>
        <TableOfContents />
        <Title>
            [[ Table of Contents ]]
        </Title>
        <Section>
            <Heading>Contents</Heading>
            <Paragraph>
                <Content>$[[ ./The Work Ahead ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ The Illustrated Book ]]( ./Sprint 1 )</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ The Final Draft ]]( ./Sprint 2 )</Content>
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                <Word>
                    <Content>$[[ Public Project ]]</Content>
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
