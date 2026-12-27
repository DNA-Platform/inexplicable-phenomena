import { Append, Heading, Means, Paragraph, Parenthetical, Section, Title } from '@dna-platform/public';
import { Chapter } from '../reference/1-on-chapters~code.tsx';
import { Summary } from '../reference/1.9-on-summaries~code.tsx';
import { Trace } from '../reference/1.8-on-interactions~code.tsx';
import { Wireframe } from '../reference/2.3.2-on-wireframes~code.tsx';
import { Drawing } from '../reference/2.3.3-on-abstractions~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';
import { Viewer } from '../reference/2.3-on-designs~code.tsx';
import { Looks } from '../reference/2.4.2-on-content-catalogues~code.tsx';
import { Quiet } from '../reference/3.5-on-references~code.tsx';

export const chapter = () => (
    <Chapter>
        <Trace phrases="three regions; parallel hierarchy; leaves behind; kept; bookmark; journey; subclass; composition; abstraction; annotation; theme; option; navigator; illustrator; margin" />
        <Title>
            [[ Books ]]
        </Title>
        <Paragraph>
            <Parenthetical />
            On a laptop the Navigator is 240 wide, the words are 656 with 56 of white on either side, and the Illustrator is 496.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            The page is white, and every illustration is dark.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            The title, The Three Regions and the first paragraph fill the first screen, and nothing pushes them down.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            The Three Regions answers a press on a region and a press on a device.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            The size of The Three Regions and the length of the page are the same whichever region or device is pressed, on a desktop, a tablet and a phone.
        </Paragraph>
        <Wireframe
            identifier="regions"
            type=".json"
        />
        <Paragraph>
            Books is a special chapter. Every other chapter of this book is the design of one type of book, and this one is the design of <Means>$[[ Inexplicable Phenomena ]]( Public Library )</Means>, the subject that represents the library itself. That subject has the canonical form of a chapter for every book the library catalogues, so its design comes first and applies to every book.
            <Summary>
                Books comes first because it is the design of the canonical chapter, which applies to every book and belongs to the subject that represents the library.
            </Summary>
        </Paragraph>
        <Paragraph>
            Every book here is read through the three regions above, the Navigator to find your way, the Page to read and the Illustrator to look at what the chapter shows.
            <Summary>
                Three regions: one to find your way, one to read and one to look.
            </Summary>
        </Paragraph>
        <Drawing name="Regions">
            The Book, laid out in three regions
        </Drawing>
        <Paragraph>
            <Parenthetical />
            The whole view is approved as it is, and no change to the names or the structure of the code may change what a reader sees.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            The icons are approved as they are, all of one size in a line of one pixel, with every arrow hollow.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            A bookmark that is set is Doug's Tiffany Blue to its edge.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            The fold stands alone in the corner of its figure, level with the bookmark, and a folded figure is a band where the figure was, with the fold still under the pointer and no word on it that the figure did not have.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            An interactive that is on changes whole, part of it to its color and the rest to the same color, seen through.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            Every abstraction is light characters on a dark ground in a border of its own, and a press on it in the Illustrator turns the page to its figure.
        </Paragraph>
        <Paragraph>
            The library is <Means>$[[ dedicated to Douglas Hofstadter ]]( Public Identity / My Dedication )</Means>. Its fixed points, this chapter among them, are an homage to Gödel, Escher, Bach, a book that has never been digitized, reflected here in the mirror of metaphorical media.
            <Summary>
                The library is dedicated to Douglas Hofstadter, whose best known book has never been digitized.
            </Summary>
        </Paragraph>
        <Paragraph>
            Nothing new had to be invented for the regions. Each is something a book already had, its contents, its pages and its illustrations, given a place of its own. Everything else is what a reader leaves behind.
            <Summary>
                Each region is something a book already has, and the rest is what a reader leaves behind.
            </Summary>
        </Paragraph>
        <Section>
            <Heading>The Book and Its Types</Heading>
            <Paragraph>
                <Parenthetical />
                Every book opens at its first chapter, with the Navigator beside it as the table of contents.
            </Paragraph>
            <Drawing name="Book">
                The Book, what it has one of, what it is composed of and where its Appendix is
            </Drawing>
            <Paragraph>
                A Book is composed of <Means><Quiet />$[[ Chapters ]]( Public Reference Manual / On Chapters )</Means> of various types. Three types are required, and a Book has one chapter of each: a <Means><Quiet />$[[ Cover ]]( Public Reference Manual / On Covers )</Means>, a <Means><Quiet />$[[ Synopsis ]]( Public Reference Manual / On Synopses )</Means> and a table of <Means><Quiet />$[[ Contents ]]( Public Reference Manual / On Contents )</Means>. A Book has one Theme, and every type can be extended. Those are the parts anyone would name if asked what a book is. It opens at its first chapter, with the Navigator beside it as the table of contents. What the book alone needs is at its end, in its <Means><Quiet />$[[ Appendix ]]( ./Appendix )</Means>, which comes after the Chapters and is never one of them. <Means>$[[ The right abstraction affords the discovery of its own missing pieces ]]( Public Identity / My Semantics )</Means>, so a book without one of them looks unfinished to anyone who has ever held a book.
                <Summary>
                    A book is composed of chapters of various types, three of them required, and anyone who has held a book can see when one is missing.
                </Summary>
            </Paragraph>
            <Drawing name="Manual">
                A type of book, a class beneath the Book
            </Drawing>
            <Paragraph>
                A <Means>$[[ Reference Manual ]]( Public Reference Manual / On Manuals )</Means> is a Book with parts, and that is all it adds. The library's Book is <Means>$[[ subclassed once, at the base ]]( Public / Subclass Once, at the Base )</Means>, and a textbook, a project or a blog <Means>$[[ adds one box under Book and one under Chapter ]]( Public / Three Subjects, Worked )</Means>. The design book is designed in <Means>$[[ Designs ]]( ./Designs )</Means>, while <Means>$[[ Libraries ]]( ./Libraries )</Means> and <Means>$[[ Biographies ]]( ./Biographies )</Means> use the Book as it is. The Book was never the hard part. The chapter is, because a chapter has many types.
                <Summary>
                    The library's Book is subclassed once, and every type of book stands beneath it. The hard part is the chapter, because a chapter has many types.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Chapter and Its Types</Heading>
            <Drawing name="Writing">
                Writings, each containing the next
            </Drawing>
            <Paragraph>
                Everything in a book is a writing, and each writing contains the next, from the Book down to the Letter. What varies from book to book is an annotation on a writing, and is never made into a second class of writing.
                <Summary>
                    Everything in a book is a writing that contains the next smaller one. What varies between books is an annotation on a writing.
                </Summary>
            </Paragraph>
            <Drawing name="Chapter">
                A Chapter, its Title, and the types on it
            </Drawing>
            <Paragraph>
                A Chapter has one Title and is composed of Sections, Paragraphs and Figures. Its types are annotations on it: a Cover, a Synopsis and a Table of Contents, each <Means>$[[ a type on one Chapter ]]( Public Reference Manual / a type on one Chapter )</Means>, then a <Means>$[[ Part ]]( Public Reference Manual / On Parts )</Means>, an Append, a Part Cover and <Means>$[[ Navigated ]]( Public Reference Manual / On Navigations )</Means>.
                <Summary>
                    A chapter has one title and is composed of sections, paragraphs and figures. A cover or a synopsis is a type on a chapter.
                </Summary>
            </Paragraph>
            <Paragraph>
                Had the types been subclasses, every library would have had to write them all again, which is the parallel hierarchy. Instead the library <Means>$[[ subclasses Chapter once ]]( Public / Subclassing and Composition )</Means> and every type follows, even for the chapters that do not exist yet.
                <Summary>
                    With composition, a library subclasses Chapter once and every type follows.
                </Summary>
            </Paragraph>
            <Drawing name="Cover">
                The Cover, and the Front the Book renders in its place
            </Drawing>
            <Paragraph>
                A writing's type is what it is, and the Book's layout renders it by that type: <Means>$[[ the layout reads types ]]( Public / The Layout Reads Types )</Means>. A type can wrap its writing, mark it and note on it, and can never replace it, so the Book renders a Front for its Cover <Means>$[[ in place of what the cover renders ]]( Public Reference Manual / in place of what the cover renders )</Means>.
                <Summary>
                    A type is what a writing is, and the Book's layout renders it by type, which is why the Book renders a cover's front itself.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>Annotations</Heading>
            <Drawing name="Annotation">
                Annotations, sorted by what each does
            </Drawing>
            <Paragraph>
                An Annotation is a type on a writing, and it adds one property, the one its class is named for. A Format wraps its writing in a layer and styles it, as a Theme or a <Means>$[[ Margin ]]( Public Reference Manual / On Margins )</Means> does. A Note contains what a person noted about its writing. A Subtitle or a Summary has a line of its own and renders it, and Note is planned as the base class of them all.
                <Summary>
                    An annotation adds one property to a writing, the one it is named for. A Format styles it, and a Note contains what a person noted about it.
                </Summary>
            </Paragraph>
            <Paragraph>
                It has four powers and no others. It weighs in when the binder checks its writing, it acts on that writing each time it is written, it takes back whatever it did before acting again, and it <Means>$[[ shows itself through a layer or its note ]]( Public / A Type Draws Through a Layer or Its Note )</Means>, never in place of its writing.
                <Summary>
                    An annotation has four powers: to check its writing, act on it each time it is written, take back what it did, and show itself through a layer or a note, never in its place.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Navigator</Heading>
            <Paragraph>
                <Parenthetical />
                Annotations stands right beneath the Contents once something is left on the page, and the line around the Navigator and the line under the running head are one grey.
            </Paragraph>
            <Drawing name="Navigator">
                The Contents, as a reader moves through them
            </Drawing>
            <Paragraph>
                The Navigator is how a reader finds their way. It shows the <Means>$[[ Content Catalogue ]]( Public Reference Manual / On Content Catalogues )</Means>, the book's table of contents as a tree, almost exactly as a code editor shows its files, because <Means>$[[ an affordance a reader already knows is one they never have to learn ]]( Public Identity / My Sense of Organization )</Means>. Only the part being read is open, so the tree shows where a reader is and nothing else.
                <Summary>
                    The Navigator shows the contents as a tree, in a form people can already read, with only the part being read open.
                </Summary>
            </Paragraph>
            <Looks />
            <Paragraph>
                Its look is an Option of the Book, one of five said <Means>$[[ one at a time ]]( Public Reference Manual / one at a time )</Means>. Whisper is the one in use.
                <Summary>
                    The Navigator's look is an option, one of five to try one at a time.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Illustrator</Heading>
            <Paragraph>
                <Parenthetical />
                The devices run down one column, the desktop, the tablet, the phone and then any other design, each centered under the one before.
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                Every device shows the page itself, on white, with none of the design's own panel.
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                In interactives.html, the pixel grid under each icon keeps its size, whatever else is made smaller.
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                In interactives.html, the palette keeps its twelve colors as they are, Tiffany, Highlighter, Turquoise, Mint, Ice, Sky, Lilac, Rose, Honey, Brass, Pencil Grey and Code Red.
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                In interactives.html, every icon keeps its shape.
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                In design.html, the page is centered in its device on a dark ground, with its panel beside it and never over it.
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                In design.html, a press on a link leaves the design in its device with its features still answering, and a place outside the chapter opens in a tab of its own.
            </Paragraph>
            <Drawing name="Illustrator">
                One Illustrator, composed of its Illustrations
            </Drawing>
            <Paragraph>
                The Illustrator shows a chapter's illustrations, in the sense in which a speaker illustrates a point. A <Means>$[[ Listing ]]( Public Reference Manual / On Listings )</Means> shows code, an <Means>$[[ Abstraction ]]( Public Reference Manual / On Abstractions )</Means> the shape of an idea in characters, the Viewer the design of a page, and an <Means>$[[ Object Model ]]( Public Reference Manual / On Object Models )</Means> the classes of a codebase. A new type of book adds a new illustration, and the Illustrator is unchanged.
                <Summary>
                    The Illustrator is where a chapter shows what it means, in code, in abstractions and in designs. Every book shares the one.
                </Summary>
            </Paragraph>
            <Paragraph>
                <Means>$[[ The Illustrator is the immersive place for an illustration ]]( Public Identity / My Sense of Aesthetics )</Means>, and a figure is the same illustration in the line of reading, so a good page often has both. A press on an illustration in the Illustrator scrolls the page to its figure, and the way back is in the book's <Means>$[[ journey ]]( Public Reference Manual / On Journeys )</Means>. The page never moves the Illustrator, which stays where it was left however far the reading goes.
                <Summary>
                    A figure is beside the words that discuss it, and the same illustration is in the Illustrator. A press in the Illustrator scrolls the page to it, and the page never moves the Illustrator.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>Class or Type</Heading>
            <Drawing name="Test">
                The test, asked of this chapter's types and classes
            </Drawing>
            <Paragraph>
                Every abstraction in this chapter is put to <Means>$[[ the same test ]]( Public / The Test )</Means>, three questions in order, settled by the first yes. Could it be on more than one class of writing? Could a writing be it and something else of the same rank at once? Is it added after the writing is made? Then it is a type. Only an abstraction that needs what only a class provides becomes a class.
                <Summary>
                    Every abstraction is put to the same questions in the same order, and only one that needs what only a class provides becomes a class.
                </Summary>
            </Paragraph>
            <Paragraph>
                The Drawing is one. A Figure renders the whole of its file and a Drawing renders one abstraction of it, which a type could wrap and mark but <Means>$[[ never render ]]( Public / A Type Cannot Change What Its Writing Writes )</Means>. And the sentence a subclass has to make true is true: a Drawing is a Figure.
                <Summary>
                    A Drawing passes that test. It renders what a Figure cannot, and a Drawing is a Figure, so it is a class.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Theme</Heading>
            <Drawing name="Theme">
                One paper, one ink and one type, and a book's accents
            </Drawing>
            <Paragraph>
                A theme is one paper, one ink and one type, and a book changes only its accents. Every color is named for something real, a 9B pencil, Hofstadter's black, Tiffany's blue. A theme is <Means>$[[ registered once ]]( Chemistry / A Stand-In Is Registered Once, Before Anything Draws )</Means> on a type of book, and every rule <Means>$[[ reaches its values through the theme that provides them ]]( Chemistry / A Theme Reaches Every Rule Through the Chemical That Provides It )</Means>.
                <Summary>
                    A theme is a set of values: one paper, one ink, one type. A book changes only its accents, and every color is named for something real.
                </Summary>
            </Paragraph>
            <Paragraph>
                Dark and light carry meaning here rather than decoration. <Means>$[[ Light is the Page and dark is the illustration ]]( Public Identity / My Sense of Aesthetics )</Means>, the place a reader reads beside the place a reader looks.
                <Summary>
                    Light is for reading and dark is for looking, so the page and the illustration stand against each other.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>What Survives a Refresh</Heading>
            <Paragraph>
                <Parenthetical />
                The squares beside a writing come within a fifth of a second, even from its margin, and take their time leaving.
            </Paragraph>
            <Drawing name="Kept">
                What survives a refresh: annotations on a writing
            </Drawing>
            <Paragraph>
                What is worth keeping between visits comes in four: where a book was left open, the path taken through the library, what was pressed and what was written. <Means>$[[ A person is not in the library ]]( Public Identity / My Semantics )</Means>, only what the person leaves behind, and the library has words for all of it already: a bookmark, a journey, an option and a note.
                <Summary>
                    A bookmark, a journey, an option and a note. A person is not in the library; these are what the person leaves behind.
                </Summary>
            </Paragraph>
            <Paragraph>
                Kept is the type planned for all four. With Kept on a Book, its bookmark survives a refresh; with Kept on a Note, the note does. It needs nothing new, since <Means>$[[ an atom's fields survive ]]( Chemistry / State Shared Across a Page Is an Atom Made Once )</Means> by the same means and each of these is <Means>$[[ something an atom can keep ]]( Chemistry / An Atom Keeps Only Strings, Numbers, Booleans and Null )</Means>.
                <Summary>
                    One word covers it: kept. With Kept on it, a book, a note or an option survives a refresh.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Names</Heading>
            <Drawing name="Names">
                The first name, and the name that fits
            </Drawing>
            <Paragraph>
                An abstraction is named for what it is, in a word anyone already uses, and most of the first names here were names of the screen. A viewer became the Illustrator, a sidebar the Content Catalogue and a diagram an Abstraction. A reader became what a reader leaves behind, which the language of books had named centuries ago.
                <Summary>
                    An abstraction should be named for what it is, in a word anyone already uses. Most of the first names here were names of the screen, and were replaced.
                </Summary>
            </Paragraph>
            <Paragraph>
                The names in the illustrations are never remembered. A utility of the <Means>$[[ Reference Manual ]]( Public Reference Manual / On Object Models )</Means> captures every class off the code, so a name that is only planned is set in italics, and one the code has never heard of is set plain, which is exactly how an illustration catches a part of a design that still needs a name.
                <Summary>
                    The names in the illustrations are checked against the code. A planned one is in italics, and one the code does not know is plain.
                </Summary>
            </Paragraph>
            <Drawing name="Names to Come">
                The names still to be found
            </Drawing>
            <Paragraph>
                A few names are still wrong, and in only two ways. Some are words of the screen, an editor, a viewer, a tab, a page, when <Means>$[[ the words of the domain explain themselves ]]( Public Identity / My Sense of Organization )</Means>. The rest are good words spent in the wrong place: <Means>$[[ a drawing is made by a hand holding a pencil ]]( Public Identity / My Semantics )</Means>, so a figure made of characters is an abstraction, in the text as much as beside it. Each will be found again by what it is in the library, and none will be invented.
                <Summary>
                    Some names are words of the screen, and some are good words spent in the wrong place. Each will be found again in the library, never invented.
                </Summary>
            </Paragraph>
        </Section>
        <Viewer />
        <CodeAbstraction />
        <Append
            identifier="design"
            type=".html"
        >
            ![[ design.html ]]
        </Append>
        <Append
            identifier="interactives"
            type=".html"
        >
            ![[ interactives.html ]]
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
    </Chapter>
);
