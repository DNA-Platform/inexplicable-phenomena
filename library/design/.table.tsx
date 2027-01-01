import { Content, Heading, Paragraph, Parenthetical, Section, Title, Word } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { TableOfContents } from '../reference/1.1-on-contents~code.tsx';
import { Fold } from '../reference/1.4-on-parts~code.tsx';
import { Appendix } from '../reference/2.4.1-on-appendices~code.tsx';
import { Index } from '../reference/2.4.10-on-indexes~code.tsx';

export const chapter = () => (
    <Chapter>
        <TableOfContents />
        <Title>
            [[ Table of Contents ]]
        </Title>
        <Section>
            <Heading>
                <Content>$[[ Cover ]]( Public Design )</Content>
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
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./Designs )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Manuals ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./Manuals )</Content>
                </Word>
                <Word>
                    <Content>$[[ design.html ]]( ./Manuals )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Libraries ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./Libraries )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Biographies ]]</Content>
            </Paragraph>
        </Section>
        <Section>
            <Appendix />
            <Fold>$[[ ./Appendix ]]</Fold>
            <Paragraph>
                <Content>$[[ ./Files ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ books-abstraction.txt ]]( ./Files )</Content>
                </Word>
                <Word>
                    <Content>$[[ books-design.html ]]( ./Files )</Content>
                </Word>
                <Word>
                    <Content>$[[ books-interactives.html ]]( ./Files )</Content>
                </Word>
                <Word>
                    <Content>$[[ books-regions.json ]]( ./Files )</Content>
                </Word>
                <Word>
                    <Content>$[[ content.html ]]( ./Files )</Content>
                </Word>
                <Word>
                    <Content>$[[ design.ts ]]( ./Files )</Content>
                </Word>
                <Word>
                    <Content>$[[ model.json ]]( ./Files )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Tests ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ promises-tests.mjs ]]( ./Tests )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Templates ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ template.html ]]( ./Templates )</Content>
                </Word>
            </Paragraph>
        </Section>
    </Chapter>
);
