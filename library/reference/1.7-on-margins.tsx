import { Append, Means, Mention, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Chapters</Part>
        <Title>
            [[ On Margins ]]
            <Subtitle>Interactives and Notes Beside a Writing</Subtitle>
        </Title>
        <Paragraph>
            A Margin is an Annotation on a title, a heading, a paragraph or a figure. It adds a list of <Means>$[[ Interactives ]]( ./On Interactives )</Means> to its Writing. It <Mention>[[[ renders a note's square in its writing's Interactives ]]]</Mention>, below the switches, and the square has an Opalescent Lilac fill after a person writes the note. Clicking the square opens a note directly below the Writing, in the color of the Margin and at most twelve lines high, so a long note never changes the layout of the page. While the note is open, a second square is inside the first, and clicking the square again saves the note and closes it. Any number of notes can be open at the same time, and the Notes atom stores which notes are open, so an open note stays open after a refresh. A Margin is identified by its place: the book, the chapter, the position of the Writing in the chapter and its first words. The head of the Navigator and the bar of the Illustrator each have a Margin too, for a note about the whole region.
        </Paragraph>
        <Paragraph>
            In the browser, <Mention>[[[ the Notes atom ]]]</Mention> stores the notes, so they survive a refresh until they are harvested. Every <Means>$[[ Book ]]( ./On Books )</Means> <Mention>[[[ adds a margin to every writing ]]]</Mention> of every chapter when it is bound. The notes switch in every list of Interactives shows or hides the notes of the whole library at once. Its icon is two squares, one in front of the other, and it is Tiffany Blue while the notes are shown. While the notes are hidden, no list of Interactives has a square for a note. The switch is off by default, and the Notes atom stores its state with the notes, so the state persists between visits.
        </Paragraph>
        <Paragraph>
            Two utilities are beside this chapter. Harvest prints the answers and choices made in the designs and the notes stored in the review browser. It prints every note, or only the notes at the places passed to it, and it lists the library tabs that are open in that browser. It can also clear the notes, or move the notes and the bookmarks, folds and highlights stored with them to the new name of a renamed chapter or book. Answer writes a short reply into a note, on a new line after the sentence that it answers, or writes a question at a place that has no note yet. It then turns the notes on with every note that it wrote expanded, so each can be read without a click, and it opens the page at a chapter when one is passed to it. Before writing, both utilities save any note that is still being edited, because a reload would discard it. After writing, they reload every library tab, because each tab has its own copy of the notes and saves the whole copy whenever it writes.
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
