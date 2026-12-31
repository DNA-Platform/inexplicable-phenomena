import { Content, Paragraph, Parenthetical, Section, Title, Word } from '@dna-platform/public';
import { Chapter } from './1-on-chapters~code.tsx';
import { TableOfContents } from './1.1-on-contents~code.tsx';
import { Fold } from './1.4-on-parts~code.tsx';

export const chapter = () => (
    <Chapter>
        <TableOfContents />
        <Title>
            [[ Table of Contents ]]
        </Title>
        <Section>
            <Fold>$[[ ./On Chapters ]]</Fold>
            <Paragraph>
                <Content>$[[ ./On Contents ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Covers ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Interactions ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Margins ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Navigations ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Parts ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Presentations ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Running Heads ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Summaries ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Synopses ]]</Content>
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
        <Section>
            <Fold>$[[ ./On Books ]]</Fold>
            <Paragraph>
                <Content>$[[ ./On Autobiographies ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Biographies ]]</Content>
            </Paragraph>
            <Section>
                <Fold>$[[ ./On Designs ]]</Fold>
                <Paragraph>
                    <Content>$[[ ./On Object Models ]]</Content>
                </Paragraph>
                <Paragraph>
                    <Content>$[[ ./On Wireframes ]]</Content>
                </Paragraph>
                <Paragraph>
                    <Content>$[[ ./On Abstractions ]]</Content>
                </Paragraph>
                <Paragraph>
                    <Content>$[[ ./On Code Abstractions ]]</Content>
                </Paragraph>
            </Section>
            <Section>
                <Fold>$[[ ./On Manuals ]]</Fold>
                <Paragraph>
                    <Content>$[[ ./On Annotation Catalogues ]]</Content>
                </Paragraph>
                <Paragraph>
                    <Content>$[[ ./On Appendices ]]</Content>
                </Paragraph>
                <Paragraph>
                    <Content>$[[ ./On Content Catalogues ]]</Content>
                </Paragraph>
                <Paragraph>
                    <Content>$[[ ./On Editors ]]</Content>
                </Paragraph>
                <Paragraph>
                    <Content>$[[ ./On Listings ]]</Content>
                </Paragraph>
                <Paragraph>
                    <Content>$[[ ./On Section Catalogues ]]</Content>
                </Paragraph>
                <Paragraph>
                    <Content>$[[ ./On Specifications ]]</Content>
                </Paragraph>
                <Paragraph>
                    <Content>$[[ ./On Switches ]]</Content>
                </Paragraph>
                <Paragraph>
                    <Content>$[[ ./On Tests ]]</Content>
                </Paragraph>
            </Section>
            <Paragraph>
                <Content>$[[ ./On Subject Catalogues ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Subjects ]]</Content>
            </Paragraph>
        </Section>
        <Section>
            <Fold>$[[ ./On Libraries ]]</Fold>
            <Paragraph>
                <Content>$[[ ./On Journeys ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On References ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Interactives ]]</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ ./On Themes ]]</Content>
            </Paragraph>
        </Section>
        <Section>
            <Fold>$[[ ./On Languages ]]</Fold>
            <Paragraph>
                <Content>$[[ On $Chemistry ]]( ./On Chemistry )</Content>
            </Paragraph>
            <Paragraph>
                <Content>$[[ On .Public ]]( ./On Public )</Content>
            </Paragraph>
        </Section>
    </Chapter>
);
