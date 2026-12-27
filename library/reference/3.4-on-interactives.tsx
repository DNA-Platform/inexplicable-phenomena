import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Drawing } from './2.3.3-on-abstractions~code.tsx';
import { CodeAbstraction } from './2.3.4-on-code-abstractions~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Libraries</Part>
        <Title>
            [[ On Interactives ]]
            <Subtitle>What a Reader Presses</Subtitle>
        </Title>
        <Paragraph>
            An Interactive is what a reader presses: a word shown as a button, with a label for anyone who cannot see it. Every control of a book is one.
        </Paragraph>
        <Paragraph>
            The Canonical Interactive is the one this library repeats, its canonical signifier, and where interaction is spoken of it is called the canonical: an open square, and a second open square inside it while what it opens is open. A <Means>$[[ Margin ]]( ./On Margins )</Means> renders one in its writing's Interactives and a card of an <Means>$[[ Object Model ]]( ./On Object Models )</Means> after its row, and the same sign is beside a file in the <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means>, around the book's name in the <Means>$[[ Running Head ]]( ./On Running Heads )</Means>, and in the turns. What a press does is set by the writing that renders it, so a reader who has learned the canonical once knows it everywhere, and one press does the most obvious thing.
        </Paragraph>
        <Drawing name="Shapes">
            Every Interactive a shape, with a state on it
        </Drawing>
        <Paragraph>
            Every Interactive is a shape made of a square, a triangle or a line, all of one size in a line of one pixel, since a control that is only a glyph does not feel like something to press. Its outline shows what it is and its inside shows its state: empty while it is off, and once it is on the whole of it changes, part of it to its own color and the rest to the same color, seen through. The switch is a square cut from corner to corner; the notes are two squares, one before the other; Summarize is a paragraph with its last line short, on while it is held; the bookmark is a square with a notch, Doug's Tiffany Blue to its edge; the fold is a square with a minus, a plus once folded; the figures are a square with a line near its foot; the arrows are triangles and always hollow, since moving never stays on; and Reset is a triangle against a line, filling across its three presses. A tooltip names what each does, after a moment's pause.
        </Paragraph>
        <Drawing name="Interactives">
            The Interactives, and where each type of them goes
        </Drawing>
        <Paragraph>
            The Interactives are the list a writing's Interactives stand in, and where they go depends on the writing. Paragraph Interactives stand in the margin at a paragraph's top right corner: the switch, the notes, the note, Summarize where the paragraph has a summary, the turns and Reset. Figure Interactives stand in the same margin beside a figure, the bookmark first, then the notes, the note, the turns and Reset, and the fold stands alone inside the figure, in its corner, level with the bookmark. A figure folds to a band with its caption on it, or its first line where it has no caption, the fold staying where it was, and the paragraphs after the figure fold with it. Heading Interactives and Title Interactives stand at the end of their line, with the notes, the note, a heading's fold, a fold for every figure beneath them, the turns and Reset; Navigator Interactives stand in the Navigator's head and Illustrator Interactives in the Illustrator's bar, with the notes and the note. A list shows while its writing is pointed at, its margins included, and Reset is always the last of it.
        </Paragraph>
        <Listing identifier="code" />
        <Listing identifier="unit-tests" />
        <CodeAbstraction />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="unit-tests"
            type=".ts"
        >
            ![[ unit-tests.ts ]]
        </Append>
    </Chapter>
);
