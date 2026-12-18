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
            A Margin is said of a title, a heading, a paragraph or a figure, and gives its writing its <Means>$[[ Interactives ]]( ./On Interactives )</Means>, the list a reader presses in. It <Mention>[[[ keeps a note's square in its writing's Interactives ]]]</Mention>, in the Tiffany blue every note's square wears, standing below the switches. A press on the square opens a note, a square within the square while it is open, and a second press keeps the note and shuts it, drawn just under the writing in the margin's colour and twelve lines high at most, so writing a long note never moves the page. Any number may be open at once, and the Notes atom keeps which, so an open note stays open across a refresh. A margin knows its place: the book, the chapter, the writing's position in it and its first words. The Navigator's head and the Illustrator's bar say one too, for a note on the region as a whole.
        </Paragraph>
        <Paragraph>
            The notes are kept in the browser by <Mention>[[[ the Notes atom ]]]</Mention>, so a refresh keeps them, until they are harvested by the tool in the design book's <Means>$[[ appendix ]]( Public Designs / The Tools of This Book )</Means>. Every <Means>$[[ Book ]]( ./On Books )</Means> <Mention>[[[ says a margin of every writing ]]]</Mention> of every chapter when it is bound, and the notes switch in every list of Interactives shows them or hides them everywhere at once: two squares, one before the other, the front one filling with Doug's Annotation Light Blue while they show, and no list holds a note's square while they are hidden. It starts off, and the Notes atom keeps it beside the notes, so a reader finds it as they left it.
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
