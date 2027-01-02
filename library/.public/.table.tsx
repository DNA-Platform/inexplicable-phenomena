import { Append, Content, Paragraph, Parenthetical, Section, Title, Word } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { TableOfContents } from '../reference/1.1-on-contents~code.tsx';
import { Fold } from '../reference/1.4-on-parts~code.tsx';
import { Index } from '../reference/2.4.10-on-indexes~code.tsx';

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
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./Subclassing and Composition )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Test ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./The Test )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Where a Class Lives ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./Where a Class Lives )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./How a Subject Customises ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./How a Subject Customises )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Three Subjects, Worked ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./Three Subjects, Worked )</Content>
                </Word>
            </Paragraph>
        </Section>
        <Section>
            <Fold>$[[ ./The Conventions ]]</Fold>
            <Paragraph>
                <Content>$[[ ./An Abstract Kind Is a Type on a Writing ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./An Abstract Kind Is a Type on a Writing )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Subclass Once, at the Base ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./Subclass Once, at the Base )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Layout Reads Types ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./The Layout Reads Types )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Book Confers Types at Bind ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./The Book Confers Types at Bind )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Type Draws Through a Layer or Its Note ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Type Draws Through a Layer or Its Note )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Face Is a Subclass of a Type ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Face Is a Subclass of a Type )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Family Regulates by Expression ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Family Regulates by Expression )</Content>
                </Word>
            </Paragraph>
        </Section>
        <Section>
            <Fold>$[[ ./The Gaps ]]</Fold>
            <Paragraph>
                <Content>$[[ ./A Type Cannot Change What Its Writing Writes ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Type Cannot Change What Its Writing Writes )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Type Cannot Give Its Writing a Member ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Type Cannot Give Its Writing a Member )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Two Looks on One Element Resolve by Order ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./Two Looks on One Element Resolve by Order )</Content>
                </Word>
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
