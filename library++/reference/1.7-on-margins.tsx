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
            A Margin is said of a title, a heading, a paragraph or a figure. It <Mention>[[[ draws a square at the end of its writing ]]]</Mention> that shows under the pointer, in the Tiffany blue every note's square wears, standing after the last word like one more character and taking no room, so it never wraps. When the last line is full the square stands in the margin beside it, a figure's stands in the margin at its foot, and where the interactives already fill that margin it is the last of them. A press on the square opens a note, a square within the square while it is open, and a second press keeps the note and shuts it, drawn just under the writing in the margin's colour and twelve lines high at most, so writing a long note never moves the page. Any number may be open at once, and the Notes atom keeps which, so an open note stays open across a refresh. A margin knows its place: the book, the chapter, the writing's position in it and its first words. The bar of every Illustrator and the head of a design book's Navigator say one too, for a note on the region as a whole.
        </Paragraph>
        <Paragraph>
            The notes are kept in the browser by <Mention>[[[ the Notes atom ]]]</Mention>, so a refresh keeps them, until they are harvested by the tool in the design book's <Means>$[[ appendix ]]( Public Designs / The Tools of This Book )</Means>. Every <Means>$[[ Book ]]( ./On Books )</Means> <Mention>[[[ says a margin of every writing ]]]</Mention> of every chapter when it is bound, and a switch in the head of its navigator shows them or hides them. While they are hidden the switch is a square with two short lines in it, the slightest sense of a note, and no margin draws its square; pressed, it is a plain square in the margin's colour. It starts off, and the Notes atom keeps it beside the notes, so a reader finds it as they left it.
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
