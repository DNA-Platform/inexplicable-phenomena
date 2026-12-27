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
            A Margin is an annotation on a title, a heading, a paragraph or a figure, and gives its writing its <Means>$[[ Interactives ]]( ./On Interactives )</Means>, the list a reader presses in. It <Mention>[[[ renders a note's square in its writing's Interactives ]]]</Mention>, below the switches and filled with Doug's Opalescent Lilac once the note is written. A press on the square opens a note, a square within the square while it is open, and a second press saves the note and shuts it, set just under the writing in the margin's colour and twelve lines high at most, so writing a long note never moves the page. Any number may be open at once, and the Notes atom stores which, so an open note stays open across a refresh. A margin has its place: the book, the chapter, the writing's position in it and its first words. The Navigator's head and the Illustrator's bar have one too, for a note on the region as a whole.
        </Paragraph>
        <Paragraph>
            The notes are stored in the browser by <Mention>[[[ the Notes atom ]]]</Mention>, so they survive a refresh, until they are harvested. Every <Means>$[[ Book ]]( ./On Books )</Means> <Mention>[[[ adds a margin to every writing ]]]</Mention> of every chapter when it is bound, and the notes switch in every list of Interactives shows them or hides them everywhere at once: two squares, one before the other, turning Doug's Tiffany Blue while they show, and no list has a note's square while they are hidden. It starts off, and the Notes atom stores it beside the notes, so it is as the reader left it.
        </Paragraph>
        <Paragraph>
            Two utilities are beside this chapter. Harvest prints what was answered and chosen in the designs and the notes stored in the review browser, every note or those at the places it is given, with the tabs of the library open in it, and clears them, or moves them, and the bookmarks, folds and highlights stored beside them, to the new name of a renamed chapter or book. Answer writes a short reply into a note, on its own line after the sentence it answers, or asks a question where there is no note yet, and turns the notes on with every note it wrote expanded, so either is read without a press, and opens the page at a chapter when it is given one. Both first save a note still being written, which a reload would throw away, and reload every tab of the library after they write, since each tab has its own copy of the notes and saves the whole of it whenever it writes.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="browser-tests" />
        <Listing identifier="harvest" />
        <Listing identifier="answer" />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="browser-tests"
            type=".mjs"
        >
            ![[ browser-tests.mjs ]]
        </Append>
        <Append
            identifier="harvest"
            type=".mjs"
        >
            ![[ harvest.mjs ]]
        </Append>
        <Append
            identifier="answer"
            type=".mjs"
        >
            ![[ answer.mjs ]]
        </Append>
    </Chapter>
);
