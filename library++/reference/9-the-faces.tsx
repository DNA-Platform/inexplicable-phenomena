import { Append, Chapter, Heading, Line, List, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Listing } from './12-the-reference-manual~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Tools</Part>
        <Title>[[ The Faces ]]</Title>
        <Section>
            <Heading>1. The four faces</Heading>
            <Paragraph>
                <List />
                <Line>1.1 A face is how a book's apparatus looks: the cover a book opens on, the synopsis beside it, the table of contents that answers for its chapters and, when the book is a subject, for the books whose subject it is, and the table drawn inside a chapter.</Line>
                <Line>1.2 Each is a word of the package dressed here, and every book of this library wears these four from the file beside this chapter, borrowed from the test library until a sketch replaced them.</Line>
                <Line>1.3 A tagline is one line of what the book is, said of a cover as its author and its subject are, written in the cover file and drawn on the front; the synopsis is the block, and has its own page, on my word of 12 November 2026.</Line>
                <Line>1.4 A subtitle is the second line of a chapter's title, said of the title as a tagline is said of a cover and drawn where it is written, on my word of 21 November 2026 opening the subject's blog. It is the tagline's shape one level down, and it had to be made: a title draws its name alone and discards whatever else stands inside it, a parenthetical inside a title hides the title rather than adding to it, and a tagline refuses to be said of anything but a cover. An annotation draws through its note and not through its write, which is why the tagline's own write is never called and the front reads its line by hand. Its face stands in the theme's levels beside the title's, <Means>$[[ ./The Theme ]]</Means> 1.1: the book's own size and not the title's, so the title stays the loudest thing on the page, the weight normal, the ink mixed toward the slate, and italic. The name is a proxy, and the component is likely the package's beside its title rather than this manual's, a change to the package is mine to approve.</Line>
                <Line>1.5 On its own page a table of contents is a table of contents, in every book: a section's heading, the part's name where the book has parts, with the section's rows indented one space under it, on my word of 7 December 2026: "The table has no indent. It should list the part as the root node." The heading stands at the text's own size and at the weight the theme gives every heading, <Means>$[[ ./The Theme ]]</Means> 1.5, so the depth is said by the indent and by nothing else, and the rows stand in the ink, not underlined. It draws no arrows, no squares, no files and no head, a manual's table included, on my word the same day: "One is a file list and one tree is not. You can probably make a component, but it might need different styles. A file tree doesn't fit in a table of contents." The file tree a manual makes of the same table in its editor is <Means>$[[ ./The Reference Manual ]]</Means>'s, section 5.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>2. The front</Heading>
            <Paragraph>
                <List />
                <Line>2.1 Since 10 November 2026 the cover is drawn as a book: the front, in the file beside this chapter, a board of a book's shape standing alone on the page while the cover is the open page, as tall as the screen allows since 17 November 2026, its type growing with it.</Line>
                <Line>2.2 On the board stand the title, the author, the tagline and the imprint, read from what the cover already says, as the byline is; the synopsis's first paragraph stood in the tagline's place until 12 November 2026, when I struck it, "an extensive block is a synopsis", the synopsis being its own page, reached from the table.</Line>
                <Line>2.3 Its words are its links, the title opening the book at its start, <Means>$[[ ./The Book ]]</Means> 2.5, and the board under the words with it, on my word of 6 December 2026, "please make the whole book clickable"; the author and the subject open their books, the library's name the library; the running head, the byline and the cover's own title stand unseen behind it until another page opens. The theme draws it. A page opens at once: the short fade it came in with was removed on my word of 7 December 2026, "The cover flickers on refresh for non cover chapters. Remove the cover animation, we don't need it." The flicker itself was the binder's: a page the dev server serves has no print, and it was drawn at the cover before it was turned to its fragment, where it is now first drawn. A bound page is still first drawn as it was printed, and is left so on my word the same day: "The published site is being deprecated. Leave it."</Line>
                <Line>2.4 A title is set over the lines its cover gives it, one said of the title for each line and in the order they are written, on my word of 4 December 2026 when the board had broken The .Public from Library at its own width: "Can we try this as: The / .Public / Library?" A title is one string and draws as its name alone, so until then where it broke was the board's width and never mine, and a title whose word carries a mark wants the mark to begin the line. The setting is the title page's and nowhere else: the running head, the table of contents and the chapter's own title keep the name on one line, since a running head that breaks is not a running head. Each line is drawn as one of the front's own words, which the board already sets as a block, so its centring stacks them; a title that gives no lines draws as the one string it always was. The specification holds the two in agreement, the lines joined by a space being the title's own name, so a book renamed without its lines reset refuses the bind rather than drawing a name it does not have, and the same clause proves their order. The name is a proxy.</Line>
                <Line>2.5 The author's line is the author's signature where the author's own book keeps one, and the author's name where it does not. Mine is kept beside The Signature, the first chapter of my own book, <Means>$[[ Public Identity ]]</Means>, and the front draws it from there, on my word of 7 December 2026: "make this component a resource associated with a chapter in my book, so that people know it represents me. And import it from there where my name goes". What the signature does is that chapter's to say and not this one's.</Line>
            </Paragraph>
        </Section>
        <Section>
            <Heading>3. The navigation</Heading>
            <Paragraph>
                <List />
                <Line>3.1 Every chapter but the cover carries one line of apparatus above and below, in the running head's register: the previous chapter's arrow looking back, the square to the table, the next chapter's arrow looking on, three outline characters typed tight at text size, on my words of 16 November 2026; an edge with no neighbour keeps its place and is greyed, never hidden. The table of contents stood excluded with the cover until 19 November 2026, when it took the line too, its back arrow naming the cover itself past the hidden synopsis, and its own square a dead self the theme keeps grey and unpressable, <Means>$[[ ./The Book ]]</Means> 1.4.</Line>
                <Line>3.2 The line is a format said of the chapter by the book, <Means>$[[ ./The Book ]]</Means> 1.4, whose layer wraps the chapter's element with the two lines; the words are made at the bond, since a word made at render stood on the page as plain text.</Line>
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
