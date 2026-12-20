import { Content, Heading, Paragraph, Parenthetical, Section, Title, Word } from '@dna-platform/public';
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
            <Heading>
                <Content>$[[ Cover ]]( Public Designs )</Content>
            </Heading>
            <Paragraph>
                <Parenthetical />
                <Word>
                    <Content>$[[ ./Synopsis ]]</Content>
                </Word>
                <Word>
                    <Content>$[[ Contents ]]( ./Table of Contents )</Content>
                </Word>
            </Paragraph>
        </Section>
        <Section>
            <Heading>
                <Content>$[[ Chapters ]]( ./Books )</Content>
            </Heading>
            <Paragraph>
                <Content>$[[ ./Books ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Designs ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Manuals ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Libraries ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Biographies ]]</Content>
            </Paragraph>
        </Section>
        <Section>
            <Appendix />
            <Fold>$[[ Appendix ]]( ./The Tools of This Book )</Fold>
            <Paragraph>
                <Content>$[[ ./The Tools of This Book ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Tests of This Book ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Template of This Book ]]</Content>
            </Paragraph>
        </Section>
    </Chapter>
);
