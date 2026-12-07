import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Listing } from './12-the-reference-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Tools</Part>
        <Title>[[ The Form ]]</Title>
        <Section>
            <Heading>1. What this chapter is for</Heading>
            <Paragraph>
                <List />
                <Line>1.1 A chapter of a manual has a form, and until now it was only a habit. The chapter that held it was struck on 21 November 2026 to be specified again from nothing, and this is that specification.</Line>
                <Line>1.2 It is written as a refusal and not as advice, on my word of 6 December 2026: "we need to specify the reference manual more specifically, guess and check isn't working." A form that is only described is a form each writer guesses at and I correct; a form the binder holds is a form nobody has to remember.</Line>
                <Line>1.3 The rules stand on the book and not on each chapter, because the book is the layout and because a rule said in every chapter is a rule its chapters can disagree about. Nothing is written in a chapter to opt in: standing in this manual is the opting in.</Line>
                <Line>1.4 The class of a manual's book stands beside this chapter, in its code, and a manual registers it by exporting it from its own book file, as this one does, so a second manual extends it and does not write it again. It holds this form, and it holds what makes a manual special among the library's books, on my word of 7 December 2026: "Yes reference manuals are special. They get their own parts. Every other book is normal." It says the editor mode after the page mode the library says, so a manual opens in the editor, <Means>$[[ ./The Reference Manual ]]</Means> 4.4. At its bond it says the content tree of its table, where the table wears none, <Means>$[[ ./The Reference Manual ]]</Means> 5.1. And its start is its first chapter that is not a cover, a synopsis or a table of contents, here the cover of the first part, where a book's is its table, <Means>$[[ ./The Book ]]</Means> 2.5, on my word the same day: "It should go to the wide screen first part!" Everything else a manual is, it is by being a book of the library, <Means>$[[ ./The Book ]]</Means>, section 2.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. The form, held by the binder</Heading>
            <Paragraph>
                <List />
                <Line>2.1 Every chapter of a manual stands in a part. A chapter that wears none is refused, and the part it names must be one a section of the table is headed for, which <Means>$[[ ./The Parts ]]</Means> holds it to.</Line>
                <Line>2.2 A manual numbers its sections from one, in order. The heading of the first section opens "1. ", the second "2. ", and a heading standing out of order is refused by its own number.</Line>
                <Line>2.3 A manual numbers its clauses within their section. The first clause of section three opens "3.1 ", the next "3.2 ", counting across every paragraph of the section rather than within one, so a list broken by prose keeps counting.</Line>
                <Line>2.4 A special chapter is exempt from the numbering. A cover, a synopsis, a table of contents and a part's cover are not written as specifications and hold no numbered sections, and the rule finds them by the word they wear rather than by a list of names.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>3. The form, followed by hand</Heading>
            <Paragraph>
                <List />
                <Line>3.1 A clause states what the thing does. Where a ruling made it so, the clause carries whose words those were and on what day, in the clause and not in a comment beside the code.</Line>
                <Line>3.2 A clause cites rather than repeats. What another chapter states is named with a mention, so a change is made once.</Line>
                <Line>3.3 A paragraph that is not a clause stands only to introduce what follows it: a specimen, an example, or a list. Prose that states a rule belongs in a clause where it can be cited.</Line>
                <Line>3.4 The code a chapter governs stands beside it, named by an append and drawn by a listing. The code carries no comment the chapter could carry instead. The colours of a theme are the one exception, each carrying a comment on my word of 7 December 2026, <Means>$[[ ./The Theme ]]</Means> 1.9.</Line>
                <Line>3.5 A name that is still a stand-in is marked PROXY where I will read it, so nothing settles by my not having objected.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>4. What is not held and why</Heading>
            <Paragraph>
                <List />
                <Line>4.1 Section 3 is followed by hand because none of it can be checked by reading the writing: whether a clause states a rule or introduces a specimen is a judgement, and a checker that guessed at it would refuse good chapters.</Line>
                <Line>4.2 The register of a specification, which is to say the grammar and the worked examples that <Means>$[[ ./The Chapter ]]</Means> is written in, is a form of its own and is that part's, not this one's. This chapter holds the shape a manual's chapter takes; that one holds what a specification says.</Line>
            </Paragraph>
        </Section>
        <Listing
            identifier="code"
            type=".tsx"
        />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
