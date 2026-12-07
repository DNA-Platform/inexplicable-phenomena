import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Listing } from './12-the-reference-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Tools</Part>
        <Title>[[ The Reference Manual ]]</Title>
        <Section>
            <Heading>1. What a reference manual is</Heading>
            <Paragraph>
                <List />
                <Line>1.1 Every subject carries a reference manual: the specification of that subject in this library. This book is the library's own. I ruled this on 12 November 2026, at the opening of the textbook's sprint.</Line>
                <Line>1.2 A subject's manual keeps only what its own subject makes different. The kinds of book a subject keeps, and the idioms each follows, are this manual's, <Means>$[[ ./The Books ]]</Means>, a subject's manual had held a chapter per book until my word of 21 November 2026 found that the first subject's four such chapters named it only as their first instance and nothing in them was its own, leaving it the one chapter that was.</Line>
                <Line>1.3 Where an idiom is enforced by code, the code stands with the chapter that states it, the way this book's theme and faces stand beside theirs; an idiom followed by hand is stated in the same place and marked so.</Line>
                <Line>1.4 A manual is written the way a specification is: numbered sections of numbered clauses, each clause citing the code it governs. I asked for this on 16 November 2026, this chapter was the first so written, and since 19 November 2026 every chapter of this book is. The form had a chapter of its own here until my word of 21 November 2026 struck it, and has one again since 6 December 2026, <Means>$[[ ./The Form ]]</Means>, which the binder holds every manual to.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. The three shelves</Heading>
            <Paragraph>
                <List />
                <Line>2.1 What is true of every book in the library lives here, in The .Public Reference Manual.</Line>
                <Line>2.2 What is true of a subject's books lives in that subject's manual, and the test is whether a second subject would borrow it.</Line>
                <Line>2.3 What is true of one book alone stays beside that book, never in a manual.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>3. The listing</Heading>
            <Paragraph>
                <List />
                <Line>3.1 A listing looks identical to a listing in my own library's manual, on my word of 17 November 2026, "the code should probably look identical to what's in mine, but the container for the specification might not": JetBrains Mono at 12px on a 20.4px line, the ink pale on a night of deep teal, keywords sky, strings amber, names mint, comments dimmed, the numbers in a column of brass, the light palette behind the bar's light, wrap under its wrap, the numbers away under its lines. The numbers stand in <Means>$[[ ./The Theme ]]</Means>, section 2.</Line>
                <Line>3.2 The listing is the package's Code figure dressed: the highlighter's spans coloured, the lines numbered by the figure, nothing drawn that the figure does not already draw. It stands in a paragraph of its own, written in the chapter where the code figure stood, which shows the chapter's files as tabs on its bar, or the one file it names.</Line>
                <Line>3.3 The face is JetBrains Mono, taken from Google Fonts as my page takes it. It is the library's one monospace: a second had stood in the content's source pane until my word of 21 November 2026 struck that format.</Line>
                <Line>3.4 Code can be written anywhere it is needed, on my word of the same day: a listing stands in any chapter of any book, a manual's or not, and the dress and the modes follow the file beside the chapter, never the book's kind.</Line>
                <Line>3.5 An appended HTML has two faces: the listing of its source, as every file has, and the page itself run in a frame under the bar's run, which in the editor mode is the full screen. The sketches of The Design are the standing case; this manual's own had been a specification's tree, struck with it on my word of 21 November 2026.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>4. The modes</Heading>
            <Paragraph>
                <List />
                <Line>4.1 The reference manual has two modes, as the code has, on my words of 17 November 2026, "a full screen versus page mode for the reference manual like you do for the code", "So it can be book like and editor like": the page, book-like, the chapter at the measure with the listing as a plate in it; and the editor, full screen and editor-like, which still feels bookish and paperly.</Line>
                <Line>4.2 A mode is an annotation said of the book, one at a time; the options, light, wrap, lines and the words put away, are annotations beside it. A word on the bar sets the book's edit, the book wears the mode's class, and the sheet decides what shows, so a flip costs one paint and draws nothing twice.</Line>
                <Line>4.3 The bar stands as drawn: the file tabs, run for a page, light, wrap and lines, then words, the page and the editor, the one in force pressed; its word the page returns the chapter to the book-like mode.</Line>
                <Line>4.4 A reference manual opens in the editor and every other book opens on the page, on my answer of 17 November 2026, "Reference manuals should default to full but maybe appendix authors can choose?", and on my word of 7 December 2026, after the editor had stood as every book's default for part of that day: "Yes reference manuals are special. They get their own parts. Every other book is normal." The library's book class says the page mode of every book, <Means>$[[ ./The Book ]]</Means> 2.3, and a manual's class says the editor mode after it, which suppresses the library's, <Means>$[[ ./The Form ]]</Means> 1.4; an appendix's author chooses by the same line in their book's class. A press on the bar still chooses either.</Line>
                <Line>4.5 The paper is unfinished: no shading, no rule but the running heads' hairlines; the white paper against the editor with its options is the contrast kept, on my words "Not bookish with shading. Paperish as in unfinished" and "The white paper and the vscode with UI options is absolutely breathtaking in contrast".</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>5. The content tree and the file's page</Heading>
            <Paragraph>
                <List />
                <Line>5.1 The table of contents of a reference manual is a content tree, a cross between a file tree and a table of contents, on my word of 7 December 2026: "Why are you calling it a sidebar? Isn't it a table of contents? How about ContentTree". It is a format said of the table by the manual's own class at its bond, <Means>$[[ ./The Form ]]</Means> 1.4, and refused of anything but a table of contents. A branch is said of each entry of every table by the library's book class, <Means>$[[ ./The Book ]]</Means> 2.4, so the written table catalogues chapters and nothing else, and the tree is the view's.</Line>
                <Line>5.2 The tree is drawn in two places and is not the same thing in both. In the first column of the editor, beside whatever chapter is open, it is a file tree, on my word of 17 November 2026, "the editor view does use the table as the file tree". On the table's own page it is the book view, a table of contents that draws nothing of the file tree, <Means>$[[ ./The Faces ]]</Means> 1.5, on my words of 7 December 2026: "we should have a book view for this too but ide view is the default", and of what that view is, "One is a file list and one tree is not." The clauses from 5.3 to 5.8 are the file tree's.</Line>
                <Line>5.3 The file tree starts open, on my word of 7 December 2026: "Start the file tree open. It looks good". A folder is a part, which is a fold, <Means>$[[ ./The Parts ]]</Means>, section 4, or a chapter that keeps two files or more. Each holds whether it is shut and stands behind a toggle, an arrow that points down while its folder is open and to the right while it is shut. A press on the arrow shuts or opens its folder and never turns the page; a press on the folder's name turns to the part's cover or to the chapter, as it would anywhere. A part shut puts its chapters away, a chapter shut puts its files away, and a folder shut stays shut across a turn.</Line>
                <Line>5.4 A chapter that keeps fewer than two files is a file, and so is each file of a chapter that keeps several. A file stands behind a little square, which opens its chapter on the page, turned to that file; the chapter's name beside it is the ordinary link to the chapter. Under a chapter that keeps several, a file's name opens the chapter in the editor at that file, and stands in the ink while it is the open one.</Line>
                <Line>5.5 The files of a chapter are the files its listing names and not every file appended beside it. A listing that names one file makes its chapter a file in the tree whatever else stands beside it, as <Means>$[[ ./The Parts ]]</Means> is, and a listing that names none takes every file the chapter appends.</Line>
                <Line>5.6 The head of the tree carries its label, the word parts, and two turns: to the cover of the part before the one the open chapter stands in, and to the cover of the part after it. A turn with nowhere to go keeps its place, greyed. A book with no part's cover draws no head.</Line>
                <Line>5.7 The tree is set in the theme's one font, thirteen pixels on a line of twenty-two, a shade short of the ink. The open chapter's row, its part's name and the open file stand in the ink, and the open row carries a rule of the link's colour at its edge. Nothing in the tree is bold but the label at its head, in capitals at eleven pixels, grey, and only slightly, <Means>$[[ ./The Theme ]]</Means> 1.5 and 1.11. Code has no dress of its own in it.</Line>
                <Line>5.8 The tree was driven as a reader drives it, on my word of 7 December 2026: "Drive the app and check every arrow of the tree... The tree needs to work." Thirty-one checks of thirty-one that day: every arrow, every row, every file and both turns.</Line>
                <Line>5.9 The chapter's words stand beside the tree at a measure of their own, wider than the page's, since a manual sets specimens of code in its prose and a code block does not reflow. The file's page stands beside the words at the right, the open chapter's listing the height of the window and naming its own file in its bar, which is why nothing is titled above it. The book draws the file's page after its chapters, so every book has one, shown only while editing, and the book's editor holds the open file, so the plate, the file's page and the tree agree on it. The chapter's own listing is not drawn while the book is editing, since the file's page draws it, <Means>$[[ ./The Book ]]</Means> 2.6.</Line>
                <Line>5.10 The bar's word words puts the words away, so the tree and the file stand alone, as my library's words tab does.</Line>
                <Line>5.11 A book is editing while the editor mode is on and the open chapter is not a cover, a synopsis or a table of contents. It had turned on whether the open chapter held a listing, and that made turning a page change the layout under the reader, on my word of 5 December 2026: "the arrow isn't sticky to the view so it switches to the wrong layout." It then turned on for every chapter, and gridded the cover, which is a front and not a page of code: my "whatever this screen is, it's nonsensical" of 6 December. So those three read as the page whatever the mode, and every other chapter keeps the grid whether it holds a file or not, a part's cover among them, because its file is the part's example and it is there to be read beside the words.</Line>
                <Line>5.12 At a phone's width the three stand in one column, the tree put away, the file's page beneath the words with its pane at seven tenths of the window.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>6. The appendix</Heading>
            <Paragraph>
                <List />
                <Line>6.1 An appendix is a special part of a book, written with the reference manual's components, that refers to the code specific to the book, the files beside its chapters, code, tools, documents, pictures, so an appendix catalogues what the book already holds and invents no second place for it; on my answer of 17 November 2026, "it uses reference manual components, and is like a special part of a book that can refer to code that is specific to the book".</Line>
                <Line>6.2 The appendix is another part of the table of contents, on my answer "By default yeah it can be another part of the table, since it's kind of different": a section of the table wearing Appendix, headed with the part's name, its rows the part's chapters, each of which says the part at its head.</Line>
                <Line>6.3 That section reads as any section of the table, the same heading, the same rows, the same voice, standing last because it is written last and taking no rule, no divider and no fade of its own, on my word of 19 November 2026; what marks it is its part alone. In a manual its rows are rows of the content tree as every row is, 5.1, and a press on a file opens the chapter the file stands beside, turned to the file, the square on the page and the name in the editor, 5.4.</Line>
                <Line>6.4 A document opens as the Document figure shows it; code, a tool and a markdown file open as listings.</Line>
                <Line>6.5 Owed and not built: the full screen appendix. On my word of 7 December 2026, "The reference manual parts should work for a full screen appendix that we can put in any book to hold its tools", an appendix is to read as its own reference manual inside the book it is in, as it does in my personal library: in the editor, with the content tree beside it, in a book that is otherwise normal. Today the editor's default and the content tree are said by a manual's class of the whole book, <Means>$[[ ./The Form ]]</Means> 1.4, and nothing says them of a part. No book of this library keeps an appendix yet, and one written now would be a section of its book's table whose chapters open on the page, the editor reached by the bar alone and the table beside it a table of contents and not a file tree.</Line>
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
