import { Append, Content, Heading, Paragraph, Parenthetical, Section, Title, Word } from '@dna-platform/public';
import { Chapter } from '../../reference/1-on-chapters~code.tsx';
import { TableOfContents } from '../../reference/1.1-on-contents~code.tsx';
import { Index } from '../../reference/2.4.10-on-indexes~code.tsx';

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
                <Index />
                <Word>
                    <Content>$[[ code.tsx ]]( ./My Signature )</Content>
                </Word>
                <Word>
                    <Content>$[[ Signature ]]( ./My Signature )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./My Voice ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./My Sense of Organization ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ chapters.png ]]( ./My Sense of Organization )</Content>
                </Word>
                <Word>
                    <Content>$[[ said.md ]]( ./My Sense of Organization )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./My Semantics ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ said.md ]]( ./My Semantics )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./My Sense of Aesthetics ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ metamer.png ]]( ./My Sense of Aesthetics )</Content>
                </Word>
                <Word>
                    <Content>$[[ the-book.png ]]( ./My Sense of Aesthetics )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Vision ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./My Lexicon ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ primitives.txt ]]( ./My Lexicon )</Content>
                </Word>
                <Word>
                    <Content>$[[ reasons.txt ]]( ./My Lexicon )</Content>
                </Word>
                <Word>
                    <Content>$[[ writing.txt ]]( ./My Lexicon )</Content>
                </Word>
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
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ assurances.md ]]( ./Table of Contents )</Content>
                </Word>
                <Word>
                    <Content>$[[ unit-tests.ts ]]( ./Table of Contents )</Content>
                </Word>
            </Paragraph>
        </Section>
        <Append
            identifier="unit-tests"
            type=".ts"
        >
            ![[ unit-tests.ts ]]
        </Append>
        <Append
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);
