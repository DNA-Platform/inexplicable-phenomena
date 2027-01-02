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
            <Fold>$[[ ./The Conventions ]]</Fold>
            <Paragraph>
                <Content>$[[ ./A Chemical Is a Class, and a Page Writes Its Component ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Chemical Is a Class, and a Page Writes Its Component )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./The Spelling of a Field Says Who May Write It ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./The Spelling of a Field Says Who May Write It )</Content>
                </Word>
                <Word>
                    <Content>$[[ lamp.tsx ]]( ./The Spelling of a Field Says Who May Write It )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Press Assigns a Fresh Value ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Press Assigns a Fresh Value )</Content>
                </Word>
                <Word>
                    <Content>$[[ switchboard.tsx ]]( ./A Press Assigns a Fresh Value )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./What Is Written Inside Arrives in a Constructor Named for the Class ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./What Is Written Inside Arrives in a Constructor Named for the Class )</Content>
                </Word>
                <Word>
                    <Content>$[[ chandelier.tsx ]]( ./What Is Written Inside Arrives in a Constructor Named for the Class )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Part Is Asked For in the Method That Draws It ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Part Is Asked For in the Method That Draws It )</Content>
                </Word>
                <Word>
                    <Content>$[[ pendant.tsx ]]( ./A Part Is Asked For in the Method That Draws It )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Stand-In Is Registered Once, Before Anything Draws ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Stand-In Is Registered Once, Before Anything Draws )</Content>
                </Word>
                <Word>
                    <Content>$[[ candle.tsx ]]( ./A Stand-In Is Registered Once, Before Anything Draws )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./Work on the Page Waits for a Phase, Not a Hook ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./Work on the Page Waits for a Phase, Not a Hook )</Content>
                </Word>
                <Word>
                    <Content>$[[ night-light.tsx ]]( ./Work on the Page Waits for a Phase, Not a Hook )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./State Shared Across a Page Is an Atom Made Once ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./State Shared Across a Page Is an Atom Made Once )</Content>
                </Word>
                <Word>
                    <Content>$[[ lights.tsx ]]( ./State Shared Across a Page Is an Atom Made Once )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Theme Reaches Every Rule Through the Chemical That Provides It ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Theme Reaches Every Rule Through the Chemical That Provides It )</Content>
                </Word>
                <Word>
                    <Content>$[[ night-theme.tsx ]]( ./A Theme Reaches Every Rule Through the Chemical That Provides It )</Content>
                </Word>
            </Paragraph>
        </Section>
        <Section>
            <Fold>$[[ ./The Gaps ]]</Fold>
            <Paragraph>
                <Content>$[[ ./A Component Written Over Another Is Not Seen as a Change ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Component Written Over Another Is Not Seen as a Change )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Word a Chapter Writes Is Never Asked For ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Word a Chapter Writes Is Never Asked For )</Content>
                </Word>
                <Word>
                    <Content>$[[ chapters.tsx ]]( ./A Word a Chapter Writes Is Never Asked For )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./A Phase Asked in a Handler's Body Answers at Once ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./A Phase Asked in a Handler's Body Answers at Once )</Content>
                </Word>
                <Word>
                    <Content>$[[ drawer.tsx ]]( ./A Phase Asked in a Handler's Body Answers at Once )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./An Atom Keeps Only Strings, Numbers, Booleans and Null ]]</Content>
            </Paragraph>
            <Paragraph>
                <Index />
                <Word>
                    <Content>$[[ abstraction.txt ]]( ./An Atom Keeps Only Strings, Numbers, Booleans and Null )</Content>
                </Word>
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                <Word>
                    <Content>$[[ Chemistry ]]</Content>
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
