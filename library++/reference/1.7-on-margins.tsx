import { Append, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Margins ]]
            <Subtitle>Where a Reader Writes</Subtitle>
        </Title>
        <Paragraph>
            A Margin is said of a title, a heading, a paragraph or a figure. It <Mention>[[[ draws a square at the writing's right ]]]</Mention> that shows under the pointer; a press on the square opens a note, a square within the square while it is open, and a second press keeps the note and shuts it, drawn under the writing in the margin's colour. Any number may be open at once. A margin knows its place: the book, the chapter, the writing's position in it and its first words.
        </Paragraph>
        <Paragraph>
            The notes are kept in the browser by <Mention>[[[ the Notes atom ]]]</Mention>, so a refresh keeps them, until they are harvested by the tool beside <Means>$[[ The Book ]]( Public Designs / The Book )</Means>. Today a <Means>$[[ Design ]]( ./On Designs )</Means> <Mention>[[[ says a margin of every writing ]]]</Mention> of every chapter, and a switch in the head of its navigator shows them or hides them. While they are hidden the switch is a square with two short lines in it, the slightest sense of a note, and no margin draws its square; pressed, it is a plain square in the margin's colour. It starts off, and the Notes atom keeps it beside the notes, so a reader finds it as they left it. Every other book will say margins when Reviewing is an option a reader can turn on.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
