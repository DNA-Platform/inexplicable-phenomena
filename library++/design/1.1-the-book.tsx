import { Append, Heading, Means, Paragraph, Part, Section, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Hierarchy } from '../reference/2.3.1-on-object-models~code.tsx';
import { Specification } from '../reference/2.4.5-on-specifications~code.tsx';
import { Wireframe } from '../reference/2.3.2-on-wireframes~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';
import { Drawing } from '../reference/2.3.3-on-abstractions~code.tsx';
import { Viewer } from '../reference/2.3-on-designs~code.tsx';
import { Looks } from '../reference/2.4.2-on-content-trees~code.tsx';

export const chapter = () => (
    <Chapter>
        <Part>The Class Hierarchy</Part>
        <Title>
            [[ The Book ]]
            <Subtitle>Everything Every Book Is Made Of</Subtitle>
        </Title>
        <Wireframe
            identifier="regions"
            type=".json"
        />
        <Paragraph>
            A Book is read through three regions: the Navigator, the Page and the Illustrator. The Theme lays them out, three columns on a desktop and one on a phone, so there is no mode: what a reader chooses is an annotation of the Book. The whole model stands beside this chapter, every class with its members and a square for a note, captured off the code by a tool in the <Means>$[[ appendix ]]( ./The Tools of This Book )</Means>; what is planned is read off the design file beside it, which is where a class is added, moved or renamed. Each figure below starts at one class of the model, and a press on a name opens its members. Every title and paragraph of this book has a square of its own at its right, under the pointer.
        </Paragraph>
        <Section>
            <Heading>The Book and Its Types</Heading>
            <Drawing name="Book">
                The Book, what it has one of and what it holds
            </Drawing>
            <Paragraph>
                The library's own Book, under the package's name as the manual rules, with one type, the <Means>$[[ Reference Manual ]]( ./The Manual )</Means>, and the <Means>$[[ Design Book ]]( ./The Design )</Means> a type of that. Every other book is a Book as it is.
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Navigator</Heading>
            <Looks />
            <Hierarchy root="planned/$Navigator manual/$ContentTree manual/$Folder manual/$File" />
            <Paragraph>
                The instrument a reader finds their way with. The <Means>$[[ Content Tree ]]( Public Reference Manual / On Content Trees )</Means> is its first component, reading the table's parts, chapters and files and never the written table. Branch, Leaf and Page Leaf become Folder, File and Square, because a name says what it draws.
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Illustrator</Heading>
            <Hierarchy root="planned/$Illustrator planned/$Illustration" />
            <Paragraph>
                The instrument a Chapter illustrates its point with. One class, composed with Illustrations, which are Figures shown beside the Page instead of in it: a <Means>$[[ Listing ]]( Public Reference Manual / On Listings )</Means> shows code, a <Means>$[[ Design ]]( ./The Design )</Means> the design of an interface, a Picture a photograph or a painting, the Formal the Chapter as its formal text. A generic would type the pane and nothing more, and a subclass per Book would double the hierarchy.
            </Paragraph>
            <Hierarchy root="manual/$Switch manual/$Option" />
            <Paragraph>
                What a reader presses is a <Means>$[[ Switch ]]( Public Reference Manual / On Switches )</Means>, and a Switch says an Option of the Book, each costing one paint. The arrow at the right of the bar says Words Away: the Illustrator slides over the Page, and the arrow turns to bring it back. Alone gives the illustration the window.
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Theme</Heading>
            <Hierarchy root="manual/$Theme planned/$ChapterTheme" />
            <Paragraph>
                One paper, one ink and one type; a Book changes its accents, as atlas.love does for each photograph, every colour named and sampled from something real. A Chapter weighs in one level down through a Format whose <Means>$[[ Theme ]]( Public Reference Manual / On Themes )</Means> extends the Book's, because themes nest.
            </Paragraph>
        </Section>
        <Section>
            <Heading>What a Book Keeps</Heading>
            <Hierarchy root="planned/$Kept package/$Note manual/$Margin planned/$Reviewing manual/$Notes manual/$Journey" />
            <Paragraph>
                A browser keeps four things of a library between visits: where each book was left open, the path taken through the library in a day, what the reader pressed, and what the reader wrote. The first name offered for the thing that holds them was a reader. A reader is a person, and a person is not in the library; the package says as much, naming its reader once, in the clause that a reaction holds how its writing struck its reader. What is in the library is what the person leaves behind.
            </Paragraph>
            <Paragraph>
                The library's own words already hold three of the four. A bookmark is where a book was left open, and the package's Book keeps one. A journey is the path taken, and <Means>$[[ On Journeys ]]( Public Reference Manual / On Journeys )</Means> says it is kept in the browser and starts again each morning. A note holds what was noted of its writing. The fourth, what was pressed, is an Option, said of the Book. None of them wants a holder; each of them wants to be kept. Reading, the dual of Writing, was weighed and set aside, since a reading is of one book and the keeping is of the library; Copy, the library's physical word, collides with the verb.
            </Paragraph>
            <Paragraph>
                So the statefulness of the library is one word, said of a writing: kept. Kept is said of a Book, and its bookmark survives a refresh. Kept is said of a Note, and the note survives, by its place. Kept is said of an Option, and whether it is said survives. Kept is the library's one reach into chemistry, where an atom's fields survive by the same means; nothing else in a library persists, and no book's code reaches past the package for it again. Journey and Notes, which reach past it today, are the two classes this replaces.
            </Paragraph>
            <Paragraph>
                A kept note is kept by its place: the book, the chapter, the writing's position in the chapter and its first words. The position survives a rewording, and the words say which paragraph it was when the chapter is reordered. Every writing can say its place.
            </Paragraph>
            <Paragraph>
                A <Means>$[[ Margin ]]( Public Reference Manual / On Margins )</Means> is said of a title, a heading or a paragraph: the square at the writing's right under the pointer, then the note under the writing. Reviewing is the Option that says a Margin of every writing in the book, always there and off until asked. This book says it of every chapter already, which is why every paragraph here has a square. Notes, the atom beside the Margin, keeps the notes until Kept is built, and goes when it is.
            </Paragraph>
            <Paragraph>
                A chapter is read as a document: a title, headings, paragraphs and figures, with nothing of the interface in it until the reader asks. A square exists only under the pointer, a note is drawn in the margin's colour under its writing, and a book that is not reviewing holds nothing but the writing.
            </Paragraph>
            <Specification />
        </Section>
        <Section>
            <Heading>What Goes</Heading>
            <Hierarchy root="manual/$Mode" />
            <Paragraph>
                A Book has no pages and no modes, so nothing is named for one.
            </Paragraph>
        </Section>
        <Viewer />
        <CodeAbstraction />
        <Append
            identifier="page"
            type=".html"
        >
            ![[ page.html ]]
        </Append>
        <Append
            identifier="regions"
            type=".json"
        >
            ![[ regions.json ]]
        </Append>
        <Append
            identifier="abstraction"
            type=".txt"
        >
            ![[ abstraction.txt ]]
        </Append>
        <Append
            identifier="model"
            type=".json"
        >
            ![[ model.json ]]
        </Append>
        <Append
            identifier="design"
            type=".ts"
        >
            ![[ design.ts ]]
        </Append>
        <Append
            identifier="specification"
            type=".md"
        >
            ![[ specification.md ]]
        </Append>
    </Chapter>
);
