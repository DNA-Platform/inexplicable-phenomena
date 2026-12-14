import { Content, Paragraph, Parenthetical, Section, Title, Word } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { TableOfContents } from '../reference/1.1-on-contents~code.tsx';
import { Fold } from '../reference/1.4-on-parts~code.tsx';
import { Appendix } from '../reference/2.4.1-on-appendices~code.tsx';

export const chapter = () => (
    <Chapter>
        <TableOfContents />
        <Title>
            [[ Table of Contents ]]
        </Title>
        <Section>
            <Fold>$[[ ./The Class Hierarchy ]]</Fold>
            <Paragraph>
                <Content>$[[ ./The Book ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Design ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Manual ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Library ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Biography ]]</Content>
            </Paragraph>
        </Section>
        <Section>
            <Fold>$[[ ./On Reference Manuals ]]</Fold>
            <Paragraph>
                <Content>$[[ ./The Manual's Parts ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Manual's Questions ]]</Content>
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                <Word>
                    <Content>$[[ Public Designs ]]</Content>
                </Word>
                <Word>
                    <Content>$[[ ./Synopsis ]]</Content>
                </Word>
                <Word>
                    <Content>$[[ ./Table of Contents ]]</Content>
                </Word>
            </Paragraph>
        </Section>
        <Section>
            <Appendix />
            <Fold>$[[ Appendix ]]( ./The Tools of This Book )</Fold>
            <Paragraph>
                <Content>$[[ ./The Tools of This Book ]]</Content>
            </Paragraph>
        </Section>
    </Chapter>
);
