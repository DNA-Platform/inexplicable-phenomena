import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Listing } from './12-the-reference-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Tools</Part>
        <Title>[[ The Theme ]]</Title>
        <Section>
            <Heading>1. The values and the parts of a theme</Heading>
            <Paragraph>
                <List />
                <Line>1.1 A theme is a set of values and the parts that use them. The values are the font, the size, the label's size, the leading, the measure, the space, the named colours, 1.8, and the four a page is drawn in: the ink, 1.10, the slate the headings wear since 19 November 2026 on my word for subtlety, the paper and the link. The parts are the page, the levels of a book, the labels, the links, the apparatus, the figures, the front, the plate, the navigation, the listing and the insets.</Line>
                <Line>1.2 The file beside this chapter is the one the book registers, <Means>$[[ ./The Book ]]</Means> 1.2. It began as the test library's theme as borrowed, a serif on warm paper, and has been rewritten part by part as the sketches said what this library's own looks like: white paper, Georgia at one rem, one hairline under the running head, the link's colour on the links, the one accent on a page of text.</Line>
                <Line>1.3 A theme is composed of parts so that a subclass changes one and keeps the rest; every selector in it is a mark of what a writing is.</Line>
                <Line>1.4 Hofstadter's black is a dedication. It is the black of the cover of the twentieth anniversary edition of Douglas Hofstadter's Gödel, Escher, Bach, which I was almost certain was not pure black, and it is not: the field of that cover is rgb(6, 7, 9), measured on 7 December 2026 off the publisher's own cover file. It is darker than the ink, so it is what a line of a book's front darkens to when it is pointed at, and it is the outline of my signature.</Line>
                <Line>1.5 No weight says a depth, and nothing is bold, on my words of 7 December 2026: "We shouldn't use bold ANYWHERE to specify header depth", and then, "no bold. The file tree top can be slightly bold. Subtle". A title, a heading, a cover's title, the title on a book's front and the header row of a table stand at the text's own weight, told apart from each other and from the text by their size and by the slate the headings wear, and a table's header row by the heavier rule under it. The one exception is the label at the head of the content tree, slightly and subtly, <Means>$[[ ./The Reference Manual ]]</Means> 5.7. A listing keeps the dress measured off my own manual, 2.1.</Line>
                <Line>1.6 The size is one rem, the reader's own, where it had been seventeen pixels, on my word of 7 December 2026 for a "more standard font size".</Line>
                <Line>1.7 A label has a size of its own, thirteen sixteenths of a rem, which the labels, the running head and an example's number take. They had been seven tenths of the text until my word of 7 December 2026: "Look how ridiculously small that THE PUBLIC LIBRARY looks compared to the rest."</Line>
                <Line>1.8 A colour has a name, and the names are values of the theme, on my word of 7 December 2026: "Find a place to keep track of colors and name that one something like: no2-pencil-gray hofstadters-black dougs-tiffany-blue", the opalescent colours after them, "And have them accessible in the place that is like a theme". They are pencil grey, Hofstadter's black, Doug's Tiffany blue, and Doug's opalescent turquoise, ice, seafoam, mint, mist, sky, lilac, rose and honey, the nine colours of my teaser of May 2026. No value is named black or turquoise, or for a grade of pencil.</Line>
                <Line>1.9 Each colour carries a comment in the theme's file, one or two lines saying what it is and where it came from, on my word the same day, offered a name for each grade of pencil: "Just call it pencil grey and express the meaning in comments. Add a comment for all the colors." They are the only comments in a book's code, <Means>$[[ ./The Form ]]</Means> 3.4.</Line>
                <Line>1.10 The ink is pencil grey mixed in oklch with fifteen parts in a hundred of Doug's Tiffany blue: the grey of a 9B pencil laid down firmly, a No. 2 being too light to read as text, with the least blue that can be seen, on my word of 7 December 2026. It is written from the two names and holds no value of its own.</Line>
                <Line>1.11 There is one font. The library is set in the theme's font and code in the listing's own, <Means>$[[ ./The Reference Manual ]]</Means> 3.3. A second was tried in the content tree and struck the same day, on my word of 7 December 2026: "no!! We are not having random fonts..." The theme keeps one font among its values.</Line>
                <Line>1.12 A chapter title's anchor carries a scroll margin of a whole screen, so a turn lands at the top of the page, on my word of 7 December 2026: "Check for that janky hop - I think it has to do with placement of anchors." The browser had scrolled to that anchor after every turn and stopped 75 pixels down. Measured that day: 75 before, 0 after, on every press. Every other referent keeps a margin of one space.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. The theme's listing part</Heading>
            <Paragraph>
                <List />
                <Line>2.1 The listing part dresses the reference manual's listing in the numbers measured off my own library's manual on 17 November 2026, <Means>$[[ ./The Reference Manual ]]</Means> 3.1: JetBrains Mono at 12px on a 20.4px line, the ink pale on a night of deep teal, keywords sky, strings amber, names mint, comments dimmed, the numbers in a 44px column of brass, and the light palette when the book wears the light switch.</Line>
                <Line>2.2 The same part lets the sheet's measure go while the book is editing, so the editor's layer may grid the window. The appendix section of a table takes no rule of its own: it is a section of the table like any other, in the same voice, <Means>$[[ ./The Reference Manual ]]</Means> 6.3, on my word of 19 November 2026 against a faded smaller section behind a divider.</Line>
            </Paragraph>
        </Section>
        <Listing />
        <Append
            identifier="code"
            type=".tsx"
        >
            ![[ code.tsx ]]
        </Append>
    </Chapter>
);
