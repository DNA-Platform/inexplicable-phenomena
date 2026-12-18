import { Append, Heading, Means, Paragraph, Section, Title } from '@dna-platform/public';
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
        <Wireframe
            identifier="regions"
            type=".json"
        />
        <Paragraph>
            Every book in this library is to be read the same way, through three regions, and this chapter is about the book that will make that true. The Navigator stands at the left, the Page in the middle and the Illustrator at the right, and the Book lays them out through its <Means><Quiet />$[[ Editor ]]( Public Reference Manual / On Editors )</Means>, three columns on a desktop and one on a phone. Today the manuals and this book read so, with book view a square away in the running head; when every book does, there will be no other view to switch to. A book is layout, and its chapters are its logical parts, which is the whole idea of the framework in a sentence.
            <Summary>
                Every book here is read the same way, through three regions: its contents at the left, the chapter in the middle, and what the chapter shows at the right.
            </Summary>
        </Paragraph>
        <Drawing name="Regions">
            The Book, laid out in three regions
        </Drawing>
        <Paragraph>
            Each region is something the library already had a word for. The Navigator holds the book's table of contents, placed where a reader can use it. The Page is part of the layout, named for what it looks like. The open chapter is viewed on it and scrolled rather than turned, so a chapter is shown on a page without being one, and it reads as a document with nothing of the interface in it but for the row of looks this chapter tries. The Illustrator holds what the chapter has to show, its illustrations and the files they show. Everything else is what a reader leaves behind: where a book was left open, the path taken through the library, a note in a margin, a switch pressed. A design that needed a fourth kind of thing would have to turn the library into something else first, which is a good reason to distrust it.
            <Summary>
                Nothing new had to be invented. Each region is something a book already has, and the rest is what a reader leaves behind.
            </Summary>
        </Paragraph>
        <Paragraph>
            The Illustrator beside this chapter holds the two halves of the design. The first is the default design itself, the whole page as a reader meets it, sketched in its own HTML, which the code is built to match, and shown at a desktop, a tablet and a phone, where a press on a device opens it at that size. The second is the abstraction that makes it work: the classes behind every region, drawn in characters, one drawing to a plate. The regions above are a third kind of illustration again, a wireframe that answers a press by saying what was pressed. A design chapter wants all three, since a page can only be judged as a page, a structure can only be judged once its parts are named and connected, and a reader needs a map before either.
            <Summary>
                A design is shown three ways: the page as a reader meets it, the structure behind it, and a map to read before either.
            </Summary>
        </Paragraph>
        <Paragraph>
            Each drawing also stands in this chapter as a figure, set where the text discusses it, numbered and captioned, and the same number and caption stand at the foot of its plate. So the plates are the chapter's illustrated contents: a press on one brings the Page to the passage that discusses it, and a press on a figure brings its plate up beside it. The names in the drawings are the names in the text, and a press on any of them opens the place that documents it, in a tab of its own: its chapter in the manual, On .Public for a class of the package, or this chapter for a class still planned.
            <Summary>
                Every drawing stands beside the words that discuss it and again in the Illustrator, which works as the chapter's illustrated contents.
            </Summary>
        </Paragraph>
        <Paragraph>
            Nothing a drawing links to is remembered. A tool in the <Means>$[[ appendix ]]( ./The Tools of This Book )</Means> captures every class off the code, and every class still planned off the design file beside this chapter, which is where a class is added or moved; what is renamed or struck is said in the tool itself. A name that neither holds is drawn plain, and that is exactly how a drawing catches a part of a design that still needs a name. The boxes and lines are drawn by hand, and only the names are checked.
            <Summary>
                The names in the drawings are checked against the code. One the code does not know is drawn plain, which is how a missing name gets noticed.
            </Summary>
        </Paragraph>
        <Section>
            <Heading>The Book and Its Types</Heading>
            <Drawing name="Book">
                The Book, what it has one of and what it holds
            </Drawing>
            <Paragraph>
                A Book has one <Means><Quiet />$[[ Cover ]]( Public Reference Manual / On Covers )</Means>, one <Means><Quiet />$[[ Synopsis ]]( Public Reference Manual / On Synopses )</Means>, one table of <Means><Quiet />$[[ Contents ]]( Public Reference Manual / On Contents )</Means> and one Theme, and it holds its <Means><Quiet />$[[ Chapters ]]( Public Reference Manual / On Chapters )</Means>, each with an illustration of its own. The Cover, the Synopsis and the Contents are chapters that carry a type, marked in the drawing the way every type said of a writing is, with a sign that a book has one of each. Those are the parts anyone would name if asked what a book is, and that is the reason for choosing them. The words of a book arrive with their own completeness check, and <Means>$[[ the right abstraction affords the discovery of its own missing pieces ]]( Public Identity / My Semantics )</Means>, so a book without one of them looks unfinished to anyone who has ever held a book. On the screen the Cover is drawn as a front, and the book's name stands in the running head above every chapter.
                <Summary>
                    A book is its cover, its synopsis, its contents, its theme and its chapters, and anyone who has held a book can see when one is missing.
                </Summary>
            </Paragraph>
            <Drawing name="Manual">
                A type of book, a class beneath the Book
            </Drawing>
            <Paragraph>
                A <Means><Quiet />$[[ Reference Manual ]]( Public Reference Manual / On Manuals )</Means> is a Book with parts: every numbered chapter stands in one, and it opens at the first. That is all a manual adds, since the three regions are every book's. It is a class, because a type of book needs what only a class can give it, defaults of its own, a theme registered on it and a specification of what its chapters must hold, and because the sentence holds when read aloud: a reference manual is a book. Every type of book is designed in a chapter of its own, the design book in <Means>$[[ Designs ]]( ./Designs )</Means>.
                <Summary>
                    A reference manual is a book whose chapters stand in parts, a class of its own with its own defaults, theme and rules.
                </Summary>
            </Paragraph>
            <Paragraph>
                So the library's Book is <Means>$[[ subclassed once, at the base ]]( Public / Subclass Once, at the Base )</Means>, and every type of book is a class beneath it. A subject that wants a textbook, a project or a blog <Means>$[[ adds one box under Book and one under Chapter ]]( Public / Three Subjects, Worked )</Means> and draws no new kind of line. <Means>$[[ Libraries ]]( ./Libraries )</Means> and <Means>$[[ Biographies ]]( ./Biographies )</Means> use the Book as it is, which is what makes it the default rather than one design among several; how each is to wear a theme of its own without dressing every other book is open, since a theme registered on the Book would dress them all. The Book was never the hard part. The chapter is, because a chapter has kinds.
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
                Everything a book draws is a writing, and each writing holds the next: a Book its Chapters, a Chapter its Sections, a Section its Paragraphs under one Heading, and on through the Sentence and the Word to the Letter. That anatomy belongs to the package and is left exactly as it is. What varies from book to book is said of a writing, a Theme of a Book or a Cover of a Chapter, and is never made into a second kind of writing.
                <Summary>
                    Everything in a book is a writing that holds the next smaller one. What varies between books is said of a writing, never built as a second kind.
                </Summary>
            </Paragraph>
            <Drawing name="Chapter">
                A Chapter, its Title, and the kinds said of it
            </Drawing>
            <Paragraph>
                A Chapter has one Title, which may carry a Subtitle, and it holds Sections, Paragraphs and Figures, with a Next and a Previous to turn it. Its kinds are types said of it: a Cover, a Synopsis and the Contents, each <Means>$[[ a type said of one Chapter ]]( Public Reference Manual / a type said of one Chapter )</Means>, then a <Means><Quiet />$[[ Part ]]( Public Reference Manual / On Parts )</Means>, an Append, a Part Cover and <Means><Quiet />$[[ Navigated ]]( Public Reference Manual / On Navigations )</Means>. Any chapter carries any of them with no line written, and so will the sprint, the entry and the post that do not exist yet.
                <Summary>
                    A chapter has one title and holds sections, paragraphs and figures. A cover or a synopsis is a type said of a chapter, so any chapter can carry one.
                </Summary>
            </Paragraph>
            <Paragraph>
                Had the kinds been subclasses, every library that wanted a chapter of its own would have had to write its own Cover, Synopsis and Contents beneath it, once for every kind and again in every library, with an adapter wherever the package had made one of its own. That is the parallel hierarchy, and the expression problem is its general form. Family polymorphism would override the whole family at once, in a language TypeScript is not, and a subclass factory keeps super but must still be applied once for every kind. The package had already answered the question with composition. Its base classes are kept free for whoever extends them, its kinds are types said of a writing, and its annotations behave like a genome, each conferring one trait, so the library <Means>$[[ subclasses Chapter once ]]( Public / Subclassing and Composition )</Means> and every kind follows.
                <Summary>
                    Had each kind of chapter been a subclass, every library would have to write them all again. With composition, a library subclasses Chapter once and every kind follows.
                </Summary>
            </Paragraph>
            <Drawing name="Cover">
                The Cover, and the Front the Book draws for it
            </Drawing>
            <Paragraph>
                The Book decides where a thing is drawn and the type says what it is: <Means>$[[ the layout reads types ]]( Public / The Layout Reads Types )</Means>. So a Cover is said of the chapter a book opens on, with an Author, a Subject and a Tagline said of it too, and the Book draws a Front for it. Here a type first runs out of reach. It can wrap its writing, mark it and note on it, and it can never replace what its writing writes, so the front is drawn by the Book <Means>$[[ in place of what the cover writes ]]( Public Reference Manual / in place of what the cover writes )</Means>. The same limit returns with the Drawing, which answers it the other way.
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
                So much is said of a writing that it has to be sorted by what it does. An Annotation is anything said of a writing, and it confers one property, the one its class is named for. A Format lends its writing a layer and a look, as a Cover, a Synopsis, the Contents, a Theme and a <Means><Quiet />$[[ Margin ]]( Public Reference Manual / On Margins )</Means> do. A Note holds what was noted of its writing and draws it, so the Note belongs at the head of every annotation that visibly represents something, with the Thought, the Subtitle and the Tagline beneath it. The package's Note draws nothing yet, so seating it there is a change to the package, pitched and not made.
                <Summary>
                    An annotation gives a writing one property, the one it is named for. A Format gives it a look, and a Note holds what was noted of it.
                </Summary>
            </Paragraph>
            <Paragraph>
                An annotation has four powers and no others. It weighs in when the binder checks the writing it is said of, it acts on that writing at every draw, it takes back whatever it did before acting again, and it <Means>$[[ draws through a layer or its note ]]( Public / A Type Draws Through a Layer or Its Note )</Means>, never in place of its writing. Genetics gives the mechanism its structure and writing gives it its meaning, and a part earns its place only where the two agree, which is the test that struck inactivates and review from the package the day they were written.
                <Summary>
                    An annotation can do four things: check its writing, act on it at every draw, take back what it did, and draw around it, never in its place.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Navigator</Heading>
            <Drawing name="Navigator">
                The Contents, as a reader moves through them
            </Drawing>
            <Paragraph>
                The package supplies the anatomy and the annotations, and what this library adds are the two instruments either side of the Page. The Navigator is the one a reader finds their way with, and it holds the <Means><Quiet />$[[ Content Catalogue ]]( Public Reference Manual / On Content Catalogues )</Means>, which is the book's Contents seen as a tree: its Parts, the Chapters in each, and the files a chapter's listing shows. The tree is designed to read all of that off the model rather than off the written table, which stays a chapter of its own with more to say than a tree can; today it still reads the table's sections and folds, and the model lacks only which part stands inside which. Only the part being read stays open, so the tree says where a reader is and keeps politely quiet about everything else.
                <Summary>
                    The Navigator is how a reader finds their way. It shows the contents as a tree and keeps open only the part being read.
                </Summary>
            </Paragraph>
            <Paragraph>
                The tree is drawn almost exactly as a code editor draws its file tree, arrows that open and squares at the left, because anyone who has written code already knows how to read one, and <Means>$[[ an affordance a reader already knows is one they never have to learn ]]( Public Identity / My Sense of Organization )</Means>. A library has no files and no folders, though. The file tree is the inspiration for the control and never its semantics, so what the tree holds keeps the library's own words, a part, a chapter and an append, though the classes that draw its rows are still a Branch and a Leaf.
                <Summary>
                    The tree borrows the look of a code editor's file tree, because people can already read one, and keeps the library's own words for what it holds.
                </Summary>
            </Paragraph>
            <Looks />
            <Paragraph>
                Its look is an Option of the Book, one of a family of five said <Means>$[[ one at a time ]]( Public Reference Manual / one at a time )</Means>, each taking the others out of expression, so all five can be tried above before one is chosen. Whisper is the one in use.
                <Summary>
                    The Navigator's look is an option, one of five to try one at a time. Whisper is the one in use.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Illustrator</Heading>
            <Drawing name="Illustrator">
                One Illustrator, composed of its Illustrations
            </Drawing>
            <Paragraph>
                The Illustrator is the instrument a chapter illustrates its point with, in the sense in which a speaker illustrates a point. Today what it holds are listings of every kind: a <Means><Quiet />$[[ Listing ]]( Public Reference Manual / On Listings )</Means> shows code, an <Means><Quiet />$[[ Abstraction ]]( Public Reference Manual / On Abstractions )</Means> is a listing drawn in characters, the Viewer shows the sketch of a page and an <Means><Quiet />$[[ Object Model ]]( Public Reference Manual / On Object Models )</Means> the classes of a codebase. The design plans more, a Picture for a photograph or a painting and a Frontispiece for a book's front beside its title, all of them Illustrations. Whether an Illustration is to be a Figure, as the design file plans, or a Figure holds one, as The Design draws it, is open.
                <Summary>
                    The Illustrator is where a chapter shows what it means, in code, in abstractions, in designs, and one day in pictures.
                </Summary>
            </Paragraph>
            <Paragraph>
                There were three ways to give every book one. A generic would have typed the pane and nothing more, and a subclass for each kind of book would have doubled the hierarchy, a manual's Illustrator beside a design book's beside a biography's, which is the parallel hierarchy again, one level up. So there is one Illustrator, composed of whatever illustrations the open chapter has, and a new kind of book brings a new illustration and leaves the Illustrator alone. Each is a class, since each writes what no other can, and each names the file it shows the way a figure does.
                <Summary>
                    Every book shares one Illustrator, made of whatever the open chapter has to show, so a new kind of book only has to bring a new illustration.
                </Summary>
            </Paragraph>
            <Paragraph>
                On the screen the Illustrator is a container. Each file of the open chapter's illustrations is a tab, at most three in front with a square counting the rest, and a tab can pop out into a browser tab of its own. With more than one tab, Left and Right move through them while Up and Down move the Page, which is how a programmer's hands already like to move. The arrow at the right of its bar slides it over the Page, and turns to bring the Page back.
                <Summary>
                    The Illustrator gives each illustration a tab, can send one to a browser tab of its own, and slides over the page and back.
                </Summary>
            </Paragraph>
            <Paragraph>
                Of what a reader presses there, a tab opens its file and a <Means><Quiet />$[[ Switch ]]( Public Reference Manual / On Switches )</Means> says an annotation of the Book, an Option where the choice is the reader's alone, as the light and the slide are. A Switch's press <Means>$[[ assigns a fresh value ]]( Chemistry / A Press Assigns a Fresh Value )</Means>: it adds or takes back an annotation, the annotation puts a class on the Book, and the rules that read the class were always in the sheet, so a press costs one paint and remounts nothing. No hook holds state anywhere in the instrument. What lasts is a field, and hover belongs to the stylesheet, except for a name in a drawing, which lights every box of its name through a field.
                <Summary>
                    Pressing a switch adds or takes back one annotation, and rules already written do the rest, so a press costs one paint.
                </Summary>
            </Paragraph>
            <Paragraph>
                A <Means><Quiet />$[[ Drawing ]]( Public Reference Manual / On Abstractions )</Means> is the figure this design adds to every book. It sets one drawing of the chapter's Abstraction in the passage that discusses it, while the same drawing stands on its plate in the Illustrator. <Means>$[[ The Illustrator is the immersive place for an illustration ]]( Public Identity / My Sense of Aesthetics )</Means>, and a figure is the same illustration held in the line of reading, so a good page often has both. A Drawing draws through the chapter's own Abstraction, so its boxes, names and links are the plate's, and when the book is bound it says a Referent of itself, which makes it a place the book can turn to. A press on its plate is then an ordinary link, and the book's own bookmark and <Means><Quiet />$[[ journey ]]( Public Reference Manual / On Journeys )</Means> do the rest, back and refresh included.
                <Summary>
                    A Drawing sets one drawing in the passage that discusses it. Pressed in the Illustrator, it turns the page to that passage.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>Class or Type</Heading>
            <Drawing name="Test">
                The test, asked of this chapter's kinds
            </Drawing>
            <Paragraph>
                Every kind in this chapter answers to <Means>$[[ the same test ]]( Public / The Test )</Means>, asked in order, where the first yes decides. Could it stand on more than one class of writing? Then it is a type, which is why a Margin is one, said of a title, a heading, a paragraph or a figure, and why Kept is, said of a book, a note and an option. Could a writing be it and something else of the same rank at once, as a Part Cover covers a part and also stands in one? A type again. Is it said after the writing is made, by a reader or by the book when it is bound? Still a type, and an Option, said the moment its Switch is pressed, is the plainest case of all. Only a kind that needs what a class alone gives, a member, a way of writing, a specification of what it holds, or for a book its own defaults and theme, becomes a class, and since the test never asks how many books use a kind today, no verdict changes as subjects arrive.
                <Summary>
                    Every kind answers the same questions in the same order, and only one that needs what a class alone can give becomes a class.
                </Summary>
            </Paragraph>
            <Paragraph>
                The Drawing is that kind. A Figure writes the whole of the file it names, and a Drawing writes one drawing of it with a number and a caption, which a type said of a Figure could wrap, mark and annotate but <Means>$[[ never write ]]( Public / A Type Cannot Change What Its Writing Writes )</Means>. So it is a class, and the sentence a subclass has to make true is true: a drawing is a figure. It is also exactly the extension the package's Figure was made for, a class under Figure that changes what it writes, and it keeps a specification of its own. A drawing names one its file holds, stands beside the abstraction that shows that file and stands once in its chapter, and the drawings of a chapter stand in the order of their file. The Cover met the same limit, and the Book drew around it.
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
                A theme is not a kind of writing. It is a set of values said of a Book, one paper, one ink and one type, and a book changes only its accents, the way atlas.love, a site of photographs, changes its accents for each one. Every color the theme dedicates is named for something real, a 9B pencil, Hofstadter's black, Tiffany's blue and the opalescent colors of an earlier teaser, each with a line beside it saying where it came from. The theme of a type of book is <Means>$[[ registered once ]]( Chemistry / A Stand-In Is Registered Once, Before Anything Draws )</Means> on that type, which is how this book wears its own, and every rule <Means>$[[ reaches its values through the theme that provides them ]]( Chemistry / A Theme Reaches Every Rule Through the Chemical That Provides It )</Means>. A theme for the library and one for the biography are planned beside the manual's, each to be named for its tone once it is sketched.
                <Summary>
                    A theme is a set of values: one paper, one ink, one type. A book changes only its accents, and every color is named for something real.
                </Summary>
            </Paragraph>
            <Paragraph>
                Dark and light carry meaning here rather than decoration. <Means>$[[ Light is the Page and dark is the illustration ]]( Public Identity / My Sense of Aesthetics )</Means>, the place a reader reads beside the place a reader looks, so the default book is a stripe of one against the other. A Chapter is to weigh in one level down through a Chapter Theme, planned beside them, a Format whose theme extends its Book's, because themes nest and the nearer one provides, and the Book's values and the Chapter's both stay within reach.
                <Summary>
                    Light is for reading and dark is for looking, so the page and the illustration stand against each other.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>What a Book Keeps</Heading>
            <Drawing name="Kept">
                What survives a refresh, said of a writing
            </Drawing>
            <Paragraph>
                A library has four things worth keeping between visits: where each book was left open, the path taken through the library in a day, what the reader pressed, and what the reader wrote. Today a browser keeps two of them, the path and the notes. The first name offered for whatever would hold them was a reader. A reader is a person, and <Means>$[[ a person is not in the library ]]( Public Identity / My Semantics )</Means>; the package says as much, naming its reader once, in the clause that a reaction holds how its writing struck its reader. What is in the library is what the person leaves behind.
                <Summary>
                    Four things are worth keeping between visits: where a book was left open, the path taken, what was pressed and what was written. A person is not in the library; these are what the person leaves behind.
                </Summary>
            </Paragraph>
            <Paragraph>
                The library's own words already hold three of the four. A bookmark is where a book was left open, and the package's Book keeps one. A journey is the path taken, and <Means>$[[ On Journeys ]]( Public Reference Manual / On Journeys )</Means> says it is kept in the browser and starts again each morning. A note holds what was noted of its writing. The fourth, what was pressed, is an Option, said of the Book. None of them wants a holder; each of them wants to be kept. Reading, the dual of Writing, was weighed and set aside, since a reading is of one book and the keeping is of the library, and Copy, the library's physical word, collides with the verb.
                <Summary>
                    The library already has words for three of them: a bookmark, a journey and a note. What was pressed is an option, and all four want to be kept.
                </Summary>
            </Paragraph>
            <Paragraph>
                So the statefulness of the library is to be one word, said of a writing: kept. Kept is said of a Book, and its bookmark survives a refresh. Kept is said of a Note, and the note survives, by its place. Kept is said of an Option, and whether it is said survives. Kept reaches into chemistry for its atoms, where <Means>$[[ an atom's fields survive ]]( Chemistry / State Shared Across a Page Is an Atom Made Once )</Means> by the same means, and a bookmark, a note and a yes or a no are each <Means>$[[ something an atom can keep ]]( Chemistry / An Atom Keeps Only Strings, Numbers, Booleans and Null )</Means>, so Kept asks nothing of chemistry that chemistry does not already give. Notes, which reaches past the package today, is the class it replaces, and the Journey stays an atom.
                <Summary>
                    One word covers it: kept. Say it of a book, a note or an option, and it survives a refresh.
                </Summary>
            </Paragraph>
            <Paragraph>
                A kept note is to be kept by its place: the book, the chapter, the writing's position in the chapter and its first words. The position will survive a rewording, and the words will say which paragraph it was when the chapter is reordered. Every writing is to say its place, a change to the package pitched with the Note's; today a Margin knows its place, and a note is found by the whole of it.
                <Summary>
                    A note is kept by its place: the book, the chapter, its position and the first words, so it can still be found when the text changes.
                </Summary>
            </Paragraph>
            <Paragraph>
                A <Means><Quiet />$[[ Margin ]]( Public Reference Manual / On Margins )</Means> is said of a title, a heading, a paragraph or a figure: a square after the writing, shown under the pointer, and the note beneath it. Reviewing is to be the Option that says a Margin of every writing in the book, always there and off until asked, so that a book that is not reviewing holds nothing but its writing. Every book <Means>$[[ says a margin of every writing ]]( Public Reference Manual / says a margin of every writing )</Means> already, and the square at the head of its Navigator, the Notes Switch today, is to be Reviewing's switch: two short lines in a square while the notes are hidden, the slightest sense of a note, and a plain square in the margin's blue while they show. The Notes atom keeps the notes, and whether that square is pressed, until Kept is built, and goes when it is.
                <Summary>
                    A margin is a square beside a writing with a note beneath it, off until a reader asks to review, so a book being read shows only its writing.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Names</Heading>
            <Drawing name="Names">
                The first name, and the name of the thing
            </Drawing>
            <Paragraph>
                A name says what a thing is, in a word anyone already uses, and most of the first names here were names of the screen. A viewer became the Illustrator once it was clear that what it holds is whatever illustrates a point, files among them, and the Viewer that shows a design on its devices is to become a Sketch, or a Screen. A sidebar became the Content Tree, since it is a table of contents, and then the Content Catalogue, and it took its place inside a Navigator, because where a thing stands is the Book's to decide. A diagram became an Abstraction, an illustration drawn in characters that any book may have, and a figure of one of its drawings became a Drawing, while the plate it stands on in the Illustrator kept its name. The reader became what a reader leaves behind, which the language of books had named centuries ago, and the modes are to go with book view, since every book is read one way, in its three regions; they are struck in the model and stand in the code until then.
                <Summary>
                    A name should say what a thing is, in a word anyone already uses. Most of the first names here were names of the screen, and were replaced.
                </Summary>
            </Paragraph>
            <Paragraph>
                A subclass is a sentence that has to be true, and true is not enough on its own: a cover is a chapter, in English, and the Cover is still a type, because a class would have had every other kind of chapter written again beneath it. Where two things wanted one name, one of them is to take a longer one, as the book of designs is to become the Design Book and leave Design to the illustration. Drawing or Plate, Design Book or Sketchbook, Sketch or Screen, Object Model or Class Hierarchy, Frontispiece and Picture are open, as are the names of the tree's rows.
                <Summary>
                    A subclass has to make a true sentence, and true is not enough: a cover is a chapter, and Cover is still a type. Several names are still open.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>A Digital Native</Heading>
            <Paragraph>
                A book in this library is to live up to the nature of its subject, so every book here is a digital native. None of them was digitized, none has an analogue equivalent and none is to have an analogue copy, since a figure whose state changes the text that tells it, a note kept by its place and a chapter that holds its own design would not survive being printed. The library is <Means><Quiet />$[[ dedicated to Douglas Hofstadter ]]( Public Identity / My Dedication )</Means>, and its fixed points, this chapter among them, are an homage to Gödel, Escher, Bach, a book that has never been digitized, reflected here in the mirror of metaphorical media.
                <Summary>
                    These books were never on paper and would not survive it. The library is dedicated to Douglas Hofstadter.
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
