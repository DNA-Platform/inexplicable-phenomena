import { Append, Heading, Means, Paragraph, Parenthetical, Section, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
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
        <Trace phrases="three regions; said of a writing; parallel hierarchy; leaves behind; kept; bookmark; journey; subclass; composition; abstraction; annotation; theme; option; navigator; illustrator; margin" />
        <Title>
            [[ Books ]]
            <Subtitle>Everything Every Book Is Made Of</Subtitle>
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
        <Wireframe
            identifier="regions"
            type=".json"
        />
        <Paragraph>
            No book in this library has ever been on paper, and none could survive being put there. Its figures answer when they are pressed, its margins keep what a reader leaves in them, and this chapter holds its own design, so every book here is a digital native and not a book that was digitized. What stays the same from one to the next is the way it is read, through three regions. The Navigator stands at the left, the Page in the middle and the Illustrator at the right, and the Book lays them out through its <Means><Quiet />$[[ Editor ]]( Public Reference Manual / On Editors )</Means>, three columns on a desktop and one on a phone.
            <Summary>
                These books were never on paper and would not survive it. They are all read the same way, through three regions.
            </Summary>
        </Paragraph>
        <Drawing name="Regions">
            The Book, laid out in three regions
        </Drawing>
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
            Every drawing is light characters on a dark ground in a border of its own, and a press on it in the Illustrator turns the page to it.
        </Paragraph>
        <Paragraph>
            The library is <Means>$[[ dedicated to Douglas Hofstadter ]]( Public Identity / My Dedication )</Means>. Its fixed points, this chapter among them, are an homage to Gödel, Escher, Bach, a book that has never been digitized, reflected here in the mirror of metaphorical media.
            <Summary>
                The library is dedicated to Douglas Hofstadter, whose best known book has never been digitized.
            </Summary>
        </Paragraph>
        <Paragraph>
            Nothing new had to be invented for the regions. The Navigator holds a book's table of contents, the Page shows the open chapter, scrolled rather than turned, and the Illustrator holds what that chapter has to show. Everything else is what a reader leaves behind.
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
                The Book, what it has one of and what it holds
            </Drawing>
            <Paragraph>
                A Book has one <Means><Quiet />$[[ Cover ]]( Public Reference Manual / On Covers )</Means>, one <Means><Quiet />$[[ Synopsis ]]( Public Reference Manual / On Synopses )</Means>, one table of <Means><Quiet />$[[ Contents ]]( Public Reference Manual / On Contents )</Means> and one Theme, and it holds its <Means><Quiet />$[[ Chapters ]]( Public Reference Manual / On Chapters )</Means>. Those are the parts anyone would name if asked what a book is. It opens at its first chapter, with the Navigator beside it as the table of contents. <Means>$[[ The right abstraction affords the discovery of its own missing pieces ]]( Public Identity / My Semantics )</Means>, so a book without one of them looks unfinished to anyone who has ever held a book.
                <Summary>
                    A book is its cover, its synopsis, its contents, its theme and its chapters, and anyone who has held a book can see when one is missing.
                </Summary>
            </Paragraph>
            <Drawing name="Manual">
                A type of book, a class beneath the Book
            </Drawing>
            <Paragraph>
                A <Means>$[[ Reference Manual ]]( Public Reference Manual / On Manuals )</Means> is a Book with parts, and that is all it adds. The library's Book is <Means>$[[ subclassed once, at the base ]]( Public / Subclass Once, at the Base )</Means>, and a textbook, a project or a blog <Means>$[[ adds one box under Book and one under Chapter ]]( Public / Three Subjects, Worked )</Means>. The design book is designed in <Means>$[[ Designs ]]( ./Designs )</Means>, while <Means>$[[ Libraries ]]( ./Libraries )</Means> and <Means>$[[ Biographies ]]( ./Biographies )</Means> use the Book as it is. The Book was never the hard part. The chapter is, because a chapter has kinds.
                <Summary>
                    The library's Book is subclassed once, and every type of book stands beneath it. The hard part is the chapter, because a chapter has kinds.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Chapter and Its Kinds</Heading>
            <Drawing name="Writing">
                Writings, each holding the next
            </Drawing>
            <Paragraph>
                Everything a book draws is a writing, and each writing holds the next, from the Book down to the Letter. What varies from book to book is said of a writing, and is never made into a second kind of writing.
                <Summary>
                    Everything in a book is a writing that holds the next smaller one. What varies between books is said of a writing.
                </Summary>
            </Paragraph>
            <Drawing name="Chapter">
                A Chapter, its Title, and the kinds said of it
            </Drawing>
            <Paragraph>
                A Chapter has one Title and holds Sections, Paragraphs and Figures. Its kinds are types said of it: a Cover, a Synopsis and the Contents, each <Means>$[[ a type said of one Chapter ]]( Public Reference Manual / a type said of one Chapter )</Means>, then a <Means>$[[ Part ]]( Public Reference Manual / On Parts )</Means>, an Append, a Part Cover and <Means>$[[ Navigated ]]( Public Reference Manual / On Navigations )</Means>.
                <Summary>
                    A chapter has one title and holds sections, paragraphs and figures. A cover or a synopsis is a type said of a chapter.
                </Summary>
            </Paragraph>
            <Paragraph>
                Had the kinds been subclasses, every library would have had to write them all again, which is the parallel hierarchy. Instead the library <Means>$[[ subclasses Chapter once ]]( Public / Subclassing and Composition )</Means> and every kind follows, even for the chapters that do not exist yet.
                <Summary>
                    With composition, a library subclasses Chapter once and every kind follows.
                </Summary>
            </Paragraph>
            <Drawing name="Cover">
                The Cover, and the Front the Book draws for it
            </Drawing>
            <Paragraph>
                The Book decides where a thing is drawn and the type says what it is: <Means>$[[ the layout reads types ]]( Public / The Layout Reads Types )</Means>. A type can wrap its writing, mark it and note on it, and can never replace it, so the Book draws a Front for its Cover <Means>$[[ in place of what the cover writes ]]( Public Reference Manual / in place of what the cover writes )</Means>.
                <Summary>
                    The type says what a thing is and the Book decides where it is drawn, which is why the Book draws a cover's front itself.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>What Is Said of a Writing</Heading>
            <Drawing name="Annotation">
                What is said of a writing, sorted by what it does
            </Drawing>
            <Paragraph>
                An Annotation is anything said of a writing, and it confers one property, the one its class is named for. A Format lends a layer and a look, as a Theme or a <Means>$[[ Margin ]]( Public Reference Manual / On Margins )</Means> does. A Note holds what was noted of its writing. A Subtitle or a Summary holds a line of its own and draws it, and a Note is to stand above them all.
                <Summary>
                    An annotation gives a writing one property, the one it is named for. A Format gives it a look, and a Note holds what was noted of it.
                </Summary>
            </Paragraph>
            <Paragraph>
                It has four powers and no others. It weighs in when the binder checks its writing, it acts on that writing at every draw, it takes back whatever it did before acting again, and it <Means>$[[ draws through a layer or its note ]]( Public / A Type Draws Through a Layer or Its Note )</Means>, never in place of its writing.
                <Summary>
                    An annotation can do four things: check its writing, act on it at every draw, take back what it did, and draw around it, never in its place.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Navigator</Heading>
            <Paragraph>
                <Parenthetical />
                Annotations stands right beneath the Contents once something is left on the page, and one grey draws the line around the Navigator and the line under the running head.
            </Paragraph>
            <Drawing name="Navigator">
                The Contents, as a reader moves through them
            </Drawing>
            <Paragraph>
                The Navigator is how a reader finds their way. It holds the <Means>$[[ Content Catalogue ]]( Public Reference Manual / On Content Catalogues )</Means>, the book's Contents seen as a tree and drawn almost exactly as a code editor draws its files, because <Means>$[[ an affordance a reader already knows is one they never have to learn ]]( Public Identity / My Sense of Organization )</Means>. Only the part being read stays open, so the tree says where a reader is and keeps politely quiet about everything else.
                <Summary>
                    The Navigator shows the contents as a tree, in a form people can already read, and keeps open only the part being read.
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
                In interactives.html, the pixel grid an icon is drawn on keeps its size, whatever else is made smaller.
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
                In design.html, the page is centered in its device on a dark ground, with the questions beside it and never over it.
            </Paragraph>
            <Drawing name="Illustrator">
                One Illustrator, composed of its Illustrations
            </Drawing>
            <Paragraph>
                The Illustrator is what a chapter makes its point with, in the sense in which a speaker illustrates a point. A <Means>$[[ Listing ]]( Public Reference Manual / On Listings )</Means> shows code, an <Means>$[[ Abstraction ]]( Public Reference Manual / On Abstractions )</Means> a drawing in characters, the Viewer the sketch of a page, and an <Means>$[[ Object Model ]]( Public Reference Manual / On Object Models )</Means> the classes of a codebase. A new kind of book brings a new illustration, and leaves the Illustrator alone.
                <Summary>
                    The Illustrator is where a chapter shows what it means, in code, in abstractions and in designs. Every book shares the one.
                </Summary>
            </Paragraph>
            <Paragraph>
                <Means>$[[ The Illustrator is the immersive place for an illustration ]]( Public Identity / My Sense of Aesthetics )</Means>, and a Drawing is the same illustration held in the line of reading, so a good page often has both. A press on either finds the other, and the book's <Means>$[[ journey ]]( Public Reference Manual / On Journeys )</Means> keeps the way back.
                <Summary>
                    A drawing stands beside the words that discuss it and again in the Illustrator, and a press on either finds the other.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>Class or Type</Heading>
            <Drawing name="Test">
                The test, asked of this chapter's kinds
            </Drawing>
            <Paragraph>
                Every kind in this chapter answers to <Means>$[[ the same test ]]( Public / The Test )</Means>, asked in order, where the first yes decides. Could it stand on more than one class of writing? Could a writing be it and something else of the same rank at once? Is it said after the writing is made? Then it is a type. Only a kind that needs what a class alone can give becomes a class.
                <Summary>
                    Every kind answers the same questions in the same order, and only one that needs what a class alone can give becomes a class.
                </Summary>
            </Paragraph>
            <Paragraph>
                The Drawing is one. A Figure writes the whole of its file and a Drawing writes one drawing of it, which a type could wrap and mark but <Means>$[[ never write ]]( Public / A Type Cannot Change What Its Writing Writes )</Means>. And the sentence a subclass has to make true is true: a drawing is a figure.
                <Summary>
                    A Drawing passes that test. It writes what a Figure cannot, and a drawing is a figure, so it is a class.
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
            <Heading>What a Book Keeps</Heading>
            <Paragraph>
                <Parenthetical />
                The squares beside a writing come within a fifth of a second, even from its margin, and take their time leaving.
            </Paragraph>
            <Drawing name="Kept">
                What survives a refresh, said of a writing
            </Drawing>
            <Paragraph>
                Four things are worth keeping between visits: where a book was left open, the path taken through the library, what was pressed and what was written. <Means>$[[ A person is not in the library ]]( Public Identity / My Semantics )</Means>, only what the person leaves behind, and the library has words for all of it already: a bookmark, a journey, an option and a note.
                <Summary>
                    A bookmark, a journey, an option and a note. A person is not in the library; these are what the person leaves behind.
                </Summary>
            </Paragraph>
            <Paragraph>
                One word is to cover all four, said of a writing: kept. Say it of a Book and its bookmark survives a refresh, of a Note and the note does. It asks for nothing new, since <Means>$[[ an atom's fields survive ]]( Chemistry / State Shared Across a Page Is an Atom Made Once )</Means> by the same means and each of these is <Means>$[[ something an atom can keep ]]( Chemistry / An Atom Keeps Only Strings, Numbers, Booleans and Null )</Means>.
                <Summary>
                    One word covers it: kept. Say it of a book, a note or an option, and it survives a refresh.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Names</Heading>
            <Drawing name="Names">
                The first name, and the name of the thing
            </Drawing>
            <Paragraph>
                A name says what a thing is, in a word anyone already uses, and most of the first names here were names of the screen. A viewer became the Illustrator, a sidebar the Content Catalogue and a diagram an Abstraction, whose look in characters is its Schematic. A reader became what a reader leaves behind, which the language of books had named centuries ago.
                <Summary>
                    A name should say what a thing is, in a word anyone already uses. Most of the first names here were names of the screen, and were replaced.
                </Summary>
            </Paragraph>
            <Paragraph>
                The names in the drawings are never remembered. A tool in the <Means>$[[ appendix ]]( ./The Tools of This Book )</Means> captures every class off the code, so a name that is only planned is drawn in italics, and one the code has never heard of is drawn plain, which is exactly how a drawing catches a part of a design that still needs a name.
                <Summary>
                    The names in the drawings are checked against the code. A planned one is in italics, and one the code does not know is drawn plain.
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
