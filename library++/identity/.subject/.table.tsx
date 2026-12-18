import { Content, Heading, Paragraph, Parenthetical, Section, Title, Word } from '@dna-platform/public';
import { Chapter } from '../../reference/1-on-chapters~code.tsx';
import { TableOfContents } from '../../reference/1.1-on-contents~code.tsx';

export const chapter = () => (
    <Chapter>
        <TableOfContents />
        <Title>
            [[ Table of Contents ]]
        </Title>
        <Section>
            <Heading>Contents</Heading>
            <Paragraph>
                <Content>$[[ ./My Dedication ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./My Signature ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./My Voice ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./My Sense of Organization ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./My Semantics ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./My Sense of Aesthetics ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Vision ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./My Lexicon ]]</Content>
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                <Word>
                    <Content>$[[ Public Identity ]]</Content>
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
