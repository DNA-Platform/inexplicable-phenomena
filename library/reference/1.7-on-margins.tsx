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
            A Margin is an Annotation on a title, a heading, a paragraph or a figure. It adds a list of <Means>$[[ Interactives ]]( ./On Interactives )</Means> to its Writing. It <Mention>[[[ renders a note's square in its writing's Interactives ]]]</Mention>, below the switches, and the square has an Opalescent Lilac fill after a person writes the note. Clicking the square opens a note directly below the Writing, in the color of the Margin and at most twelve lines high, so a long note never changes the layout of the page. While the note is open, a second square is inside the first, and clicking the square again saves the note and closes it. Any number of notes can be open at the same time, and the Notes atom stores which notes are open, so an open note stays open after a refresh. A Margin is identified by its place: the book, the chapter, the position of the Writing in the chapter and its first words. The head of the Navigator and the bar of the Illustrator each have a Margin too, for a note about the whole region. When a note opens near the foot of the window, the Page scrolls until the whole note is visible. On a touch screen the browser scrolls the Page, and the line that a person writes stays above the keyboard.
        </Paragraph>
        <Paragraph>
            In the browser, <Mention>[[[ the Notes atom ]]]</Mention> stores the notes, so they survive a refresh. Every <Means>$[[ Book ]]( ./On Books )</Means> <Mention>[[[ adds a margin to every writing ]]]</Mention> of every chapter when it is bound. The notes switch in every list of Interactives shows or hides the notes of the whole library at once. Its icon is two squares, one in front of the other, and it is Tiffany Blue while the notes are shown. While the notes are hidden, no list of Interactives has a square for a note. The switch is on by default, and the Notes atom stores its state with the notes, so the state persists between visits.
        </Paragraph>
        <Listing identifier="code" />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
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
