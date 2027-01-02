import { Append, Means, Paragraph, Part, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from './1-on-chapters~code.tsx';
import { Diagram } from './2.3.3-on-abstractions~code.tsx';
import { CodeAbstraction } from './2.3.4-on-code-abstractions~code.tsx';
import { Listing } from './2.4.4-on-listings~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>On Libraries</Part>
        <Title>
            [[ On Interactives ]]
            <Subtitle>The Buttons of a Book</Subtitle>
        </Title>
        <Paragraph>
            A book has two types of button, and each has a label for screen readers. A button drawn as a shape is an Interactive. A button written as a word is a <Means>$[[ Switch ]]( ./On Switches )</Means>, which turns an option on and off. An <Means>$[[ Interaction ]]( ./On Interactions )</Means> is an Annotation that a person adds to a Writing while reading it: a highlight, a fold or a bookmark. An Interactive acts when the mouse button is let go on it, and does nothing when the mouse button is let go beside it.
        </Paragraph>
        <Paragraph>
            The Canonical Interactive is the Interactive that the library uses most often and its canonical signifier, and it is also called the canonical. It is an open square, with a second open square inside it while the content that it opens is open. A <Means>$[[ Margin ]]( ./On Margins )</Means> renders one in the Interactives of its Writing, and a card of an <Means>$[[ Object Model ]]( ./On Object Models )</Means> renders one after its row. The same sign is beside each file in the <Means>$[[ Content Catalogue ]]( ./On Content Catalogues )</Means>, around the name of the book in the <Means>$[[ Running Head ]]( ./On Running Heads )</Means>, and in the previous and next links. The Writing that renders a Canonical Interactive defines its action, and the action is always the most obvious one for that Writing, so the sign has the same meaning everywhere.
        </Paragraph>
        <Diagram name="Shapes">
            The shape and the states of each Interactive
        </Diagram>
        <Paragraph>
            Every Interactive is a shape made of a square, a triangle or a line. All are the same size and have a line one pixel wide, because a button that is only a text glyph does not look clickable. The outline of an Interactive identifies it, and its fill shows its state. Every kind of interactive changes as the pointer arrives and again while the button is held down. The fill is empty while the Interactive is off. When it is on, the whole icon changes color: one part is filled with the color of the Interactive, and the rest with the same color, partly transparent. The switch is a square divided from corner to corner. The notes icon is two squares, one in front of the other. Summarize is a paragraph with a short last line, and it is on while a person holds the pointer down. The bookmark is a square with a notch, and when it is set its fill and its outline are Tiffany Blue. The fold is a square with a minus sign, which becomes a plus sign when the figure is folded. The figures icon is a square with a line near its bottom edge. The arrows are triangles and are never filled, because navigation has no on state. Reset is a triangle against a line, and its fill has three states. A tooltip names the action of each Interactive after a short delay.
        </Paragraph>
        <Diagram name="Interactives">
            The types of Interactives and the position of each
        </Diagram>
        <Paragraph>
            Each Writing has its own list of Interactives, named for the class of the Writing, and the position of the list depends on that class. Paragraph Interactives are in the margin at the top right corner of a paragraph: the switch, the notes, the note, Summarize if the paragraph has a summary, the arrows and Reset. Figure Interactives are in the same margin beside a figure: the bookmark first, then the notes, the note, the arrows and Reset. The fold is the only Interactive inside the figure, in its corner, and it lines up with the bookmark. A figure folds to a band that shows its caption, or its first line if it has no caption. The fold does not move, and the paragraphs after the figure fold with the figure. Heading Interactives and Title Interactives are at the end of the line of the heading or the title: the notes, the note, the fold of a heading, a fold for every figure below it, the arrows and Reset. Navigator Interactives are in the head of the Navigator, and Illustrator Interactives are in the bar of the Illustrator, and each of these lists has the notes and the note. A list is visible while the pointer is on its Writing or on the margins of that Writing, and Reset is always the last item.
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
        <Append
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);
