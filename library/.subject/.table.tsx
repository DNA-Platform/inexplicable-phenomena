import { Append, Content, Heading, Paragraph, Parenthetical, Section, Title, Word } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { TableOfContents } from '../reference/1.1-on-contents~code.tsx';
import { Index } from '../reference/2.4.10-on-indexes~code.tsx';

export const chapter = () => (
    <Chapter>
        <TableOfContents />
        <Title>
            [[ Table of Contents ]]
        </Title>
        <Section>
            <Heading>Contents</Heading>
            <Paragraph>
                <Word>
                    <Content>$[[ .Doug ]]( ./Public Identity )</Content>
                </Word> <Word>
                    <Content>[[ ▷ ]]( Public Identity )**</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Content>$[[ The .Public Reference Manual ]]( ./Public Reference Manual )</Content>
                </Word> <Word>
                    <Content>[[ ▷ ]]( Public Reference Manual )**</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Content>$[[ The .Public Project ]]( ./Public Project )</Content>
                </Word> <Word>
                    <Content>[[ ▷ ]]( Public Project )**</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Content>$[[ .Public Design ]]( ./Public Design )</Content>
                </Word> <Word>
                    <Content>[[ ▷ ]]( Public Design )**</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Content>$[[ Inexplicable .Publication ]]( ./Public )</Content>
                </Word> <Word>
                    <Content>[[ ▷ ]]( Public )**</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Word>
                    <Content>$[[ Inexplicably $Reactive ]]( ./Chemistry )</Content>
                </Word> <Word>
                    <Content>[[ ▷ ]]( Chemistry )**</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                <Word>
                    <Content>$[[ Public Library ]]</Content>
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
