import { Chapter, Content, Paragraph, Parenthetical, Section, Title, Word } from '@dna-platform/public';
import { TableOfContents } from './9-the-faces~code.tsx';
import { Fold, Folded } from './4-the-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <TableOfContents />
        <Folded />
        <Title>
            [[ Table of Contents ]]
        </Title>
        <Section>
            <Fold>$[[ ./On Books ]]</Fold>
            <Paragraph>
                <Content>$[[ ./The Chapter ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Special Chapters ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Parts ]]</Content>
            </Paragraph>
        </Section>
        <Section>
            <Fold>$[[ ./The Tools ]]</Fold>
            <Paragraph>
                <Content>$[[ ./The Book ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Theme ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Running Head and the Byline ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Faces ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Developing the Library ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Paper ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Reference Manual ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Form ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Books ]]</Content>
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                <Word>
                    <Content>$[[ Public Reference Manual ]]</Content>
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
