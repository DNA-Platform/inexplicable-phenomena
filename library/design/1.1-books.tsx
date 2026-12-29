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
        <Trace phrases="three regions; parallel hierarchy; kept; bookmark; journey; subclass; composition; abstraction; annotation; theme; option; navigator; illustrator; margin" />
        <Title>
            [[ Books ]]
        </Title>
        <Paragraph>
            <Parenthetical />
            On a laptop, the Navigator is 240 pixels wide, the text of the Page is 656 pixels wide with a margin of 56 pixels on each side, and the Illustrator is 496 pixels wide.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            The Page has a white background, and every illustration has a dark background.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            The title, the figure The Three Regions and the first paragraph fit on the first screen, starting at the top of the Page.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            In The Three Regions, clicking a region shows the caption of that region, and clicking a device shows how that device arranges the regions.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            On a desktop, a tablet and a phone, clicking a region or a device changes neither the size of The Three Regions nor the length of the page.
        </Paragraph>
        <Wireframe
            identifier="regions"
            type=".json"
        />
        <Paragraph>
            Every other chapter of this book designs one type of book. This chapter designs the Book abstraction that all of those types share, so its design applies to every book in the library.
            <Summary>
                This chapter designs the Book abstraction that every type of book shares.
            </Summary>
        </Paragraph>
        <Paragraph>
            Every book has the three regions shown above. You navigate the book with the Navigator, read the chapter on the Page and look at the illustrations of the chapter in the Illustrator. Only the Page represents the page of a book, because a chapter is written on pages.
            <Summary>
                A book has three regions: the Navigator, the Page and the Illustrator.
            </Summary>
        </Paragraph>
        <Drawing name="Regions">
            The three regions of a Book
        </Drawing>
        <Paragraph>
            <Parenthetical />
            The rendered view is approved as it is, and a change to the names or the structure of the code must not change it.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            The icons are approved as they are: every icon has the same size and a line one pixel wide, and no arrow is filled.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            When a bookmark is set, its fill and its outline are Tiffany Blue.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            The fold is the only icon in the corner of its figure, and it lines up with the bookmark. A folded figure is a band as wide as the figure, the fold does not move when the figure folds, and the band shows only text that the figure already had.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            When an interactive is on, its whole icon changes color: one part is filled with the color of the interactive, and the rest is filled with the same color, partly transparent.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            Every abstraction is light monospaced text on a dark background with a border, and clicking an abstraction in the Illustrator scrolls the Page to the figure of that abstraction.
        </Paragraph>
        <Paragraph>
            The library is <Means>$[[ dedicated to Douglas Hofstadter ]]( Public Identity / My Dedication )</Means>. Its fixed points, this chapter among them, are an homage to Gödel, Escher, Bach, a book that has never been digitized, reflected here in the mirror of metaphorical media.
            <Summary>
                The library is dedicated to Douglas Hofstadter, whose best known book has never been digitized.
            </Summary>
        </Paragraph>
        <Paragraph>
            Each region corresponds to a part of a printed book: its table of contents, its pages and its illustrations. Everything else on the screen is an annotation that a person adds while reading.
            <Summary>
                Each region corresponds to a part of a printed book, and everything else on the screen is an annotation.
            </Summary>
        </Paragraph>
        <Section>
            <Heading>The Book and Its Types</Heading>
            <Paragraph>
                <Parenthetical />
                Clicking the cover of a book opens the first chapter of that book, and the Navigator shows the table of contents.
            </Paragraph>
            <Drawing name="Book">
                The composition of a Book, the types it requires and the position of its Appendix
            </Drawing>
            <Paragraph>
                A Book is a composition of <Means><Quiet />$[[ Chapters ]]( Public Reference Manual / On Chapters )</Means>, in the same way that a Library is a composition of Books. A Chapter can have a type, and every type can be extended. Every Book requires three types of Chapter: a <Means><Quiet />$[[ Cover ]]( Public Reference Manual / On Covers )</Means>, a <Means><Quiet />$[[ Synopsis ]]( Public Reference Manual / On Synopses )</Means> and a <Means><Quiet />$[[ Table of Contents ]]( Public Reference Manual / On Contents )</Means>. A Book that lacks one of the three is visibly incomplete, because <Means>$[[ the right abstraction affords the discovery of its own missing pieces ]]( Public Identity / My Semantics )</Means>. Code that only one book uses is in the <Means><Quiet />$[[ Appendix ]]( ./Appendix )</Means> of that book.
                <Summary>
                    A Book is a composition of Chapters of various types, and every Book requires a Cover, a Synopsis and a Table of Contents.
                </Summary>
            </Paragraph>
            <Drawing name="Manual">
                The Reference Manual, a subclass of Book
            </Drawing>
            <Paragraph>
                A <Means>$[[ Reference Manual ]]( Public Reference Manual / On Manuals )</Means> is a Book whose Chapters are grouped into Parts. The library <Means>$[[ subclasses Book once, at the base ]]( Public / Subclass Once, at the Base )</Means>, and a textbook, a project or a blog <Means>$[[ adds one subclass of Book and one subclass of Chapter ]]( Public / Three Subjects, Worked )</Means>. The design book is designed in <Means>$[[ Designs ]]( ./Designs )</Means>, and <Means>$[[ Libraries ]]( ./Libraries )</Means> and <Means>$[[ Biographies ]]( ./Biographies )</Means> use Book without a subclass. The next section describes the Chapter and its types.
                <Summary>
                    The library subclasses Book once, and every type of book extends that subclass.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Chapter and Its Types</Heading>
            <Drawing name="Writing">
                The classes of Writing, each composed of the next
            </Drawing>
            <Paragraph>
                Every class in this hierarchy extends Writing, and each class is composed of the next: a Book of Chapters, a Chapter of Sections, a Section of Paragraphs, and so on down to the Letter. A feature that differs between books is an Annotation on a Writing, and it never becomes another class of Writing.
                <Summary>
                    Book, Chapter, Section and the classes below them extend Writing, and each is composed of the next. A feature that differs between books is an Annotation on a Writing.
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
                If each type were a subclass of Chapter, every library that subclasses Chapter would have to subclass each type again. That duplication is a parallel hierarchy. Because a type is an Annotation, the library <Means>$[[ subclasses Chapter once ]]( Public / Subclassing and Composition )</Means>, and every type applies to the subclass without further code.
                <Summary>
                    Because a type is an Annotation on a Chapter, a library subclasses Chapter once and every type applies to the subclass.
                </Summary>
            </Paragraph>
            <Drawing name="Cover">
                The Cover type, and the Front that the Book renders for it
            </Drawing>
            <Paragraph>
                The layout of a Book reads the types on each Writing and renders the Writing according to them: <Means>$[[ the layout reads types ]]( Public / The Layout Reads Types )</Means>. A type can wrap its Writing and add a mark or a note to it, but a type cannot replace what its Writing renders. For that reason the Book, and not the Cover type, renders a Front <Means>$[[ in place of what the cover renders ]]( Public Reference Manual / in place of what the cover renders )</Means>.
                <Summary>
                    The layout of a Book reads the types on each Writing. A type cannot replace what its Writing renders, so the Book renders the Front of a Cover.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>Annotations</Heading>
            <Drawing name="Annotation">
                The Annotation classes, grouped by function
            </Drawing>
            <Paragraph>
                An Annotation is a type on a Writing. It adds one property to the Writing, and the class of the Annotation is named for that property. A Format wraps its Writing in a layer and styles it; Theme and <Means>$[[ Margin ]]( Public Reference Manual / On Margins )</Means> are Formats. A Note contains the text that a person wrote about its Writing. A Subtitle or a Summary has its own line of text and renders it. Note is planned as the base class of Thought, Subtitle, Tagline and Summary.
                <Summary>
                    An Annotation adds one property to a Writing and is named for that property. A Format styles its Writing, and a Note contains the text that a person wrote about its Writing.
                </Summary>
            </Paragraph>
            <Paragraph>
                An Annotation has four capabilities: it can validate its Writing at bind time, modify the Writing on each render, undo its previous modification, and <Means>$[[ render through a layer or a note ]]( Public / A Type Draws Through a Layer or Its Note )</Means>. It cannot render in place of its Writing.
                <Summary>
                    An Annotation has four capabilities: it can validate its Writing at bind time, modify it on each render, undo its previous modification, and render through a layer or a note.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Navigator</Heading>
            <Paragraph>
                <Parenthetical />
                In the Navigator, the Sections pane is directly below the Contents pane when the current chapter has sections, and the Annotations pane is directly below both when the book has an annotation. The border of the Navigator and the border under the running head are the same grey.
            </Paragraph>
            <Drawing name="Navigator">
                The structure of the Content Catalogue
            </Drawing>
            <Paragraph>
                You navigate a book with the Navigator. It shows the <Means>$[[ Content Catalogue ]]( Public Reference Manual / On Content Catalogues )</Means>, which renders the table of contents of the book as a tree, in the same way that a code editor shows its files. The tree has that form because <Means>$[[ people who have used a code editor already know how to read it ]]( Public Identity / My Sense of Organization )</Means>. The tree expands only the part that contains the current chapter.
                <Summary>
                    The Navigator shows the table of contents as a tree, like the file tree of a code editor, and expands only the part that contains the current chapter.
                </Summary>
            </Paragraph>
            <Looks />
            <Paragraph>
                The look of the Navigator is an Option of the Book. There are five looks, and a Book has <Means>$[[ one at a time ]]( Public Reference Manual / one at a time )</Means>. Whisper is the look in use.
                <Summary>
                    The look of the Navigator is an Option of the Book, and a Book has one of five looks at a time.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Illustrator</Heading>
            <Paragraph>
                <Parenthetical />
                The Illustrator shows the devices in one column, in the order desktop, tablet, phone and then any other design, each centered below the previous one.
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                Each device shows the page on a white background, without the panel of the design page.
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                In interactives.html, the pixel grid under each icon keeps its size when other elements are made smaller.
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                In interactives.html, the palette keeps its twelve colors: Tiffany, Highlighter, Turquoise, Mint, Ice, Sky, Lilac, Rose, Honey, Brass, Pencil Grey and Code Red.
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                In interactives.html, every icon keeps its shape.
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                In design.html, the page is centered in its device on a dark background, and the panel is beside the device and never covers it.
            </Paragraph>
            <Paragraph>
                <Parenthetical />
                In design.html, clicking a link leaves the design in its device with its features working, and a link to a place outside the chapter opens in a new tab.
            </Paragraph>
            <Drawing name="Illustrator">
                The Illustrator and the types of illustration
            </Drawing>
            <Paragraph>
                The Illustrator shows the illustrations of a chapter, in the sense in which a speaker illustrates a point. A <Means>$[[ Listing ]]( Public Reference Manual / On Listings )</Means> shows code, an <Means>$[[ Abstraction ]]( Public Reference Manual / On Abstractions )</Means> shows a diagram made of text characters, the Viewer shows the design of a page, and an <Means>$[[ Object Model ]]( Public Reference Manual / On Object Models )</Means> shows the classes of a codebase. A new type of book can add a new type of illustration without a change to the Illustrator.
                <Summary>
                    The Illustrator shows the illustrations of a chapter: code, abstractions and designs. Every type of book uses the same Illustrator.
                </Summary>
            </Paragraph>
            <Paragraph>
                <Means>$[[ The Illustrator is the immersive place for an illustration ]]( Public Identity / My Sense of Aesthetics )</Means>, and a figure shows the same illustration inside the text, so a page often has both. Clicking an illustration in the Illustrator scrolls the Page to its figure, and the <Means>$[[ Journey ]]( Public Reference Manual / On Journeys )</Means> of the book records the previous position, so that a person can return to it. Scrolling the Page does not scroll the Illustrator.
                <Summary>
                    A figure shows an illustration inside the text, and the Illustrator shows the same illustration. Clicking the illustration in the Illustrator scrolls the Page to the figure, and scrolling the Page does not scroll the Illustrator.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>Class or Type</Heading>
            <Drawing name="Test">
                The test, applied to the types and classes of this chapter
            </Drawing>
            <Paragraph>
                Every abstraction in this chapter is checked with <Means>$[[ the same test ]]( Public / The Test )</Means>: three questions, asked in order, and the first yes decides. Can the abstraction be on more than one class of Writing? Can a Writing be it and another abstraction of the same rank at the same time? Is it added after the Writing is created? If an answer is yes, the abstraction is a type. An abstraction becomes a class only when it needs a capability that only a class provides.
                <Summary>
                    Every abstraction is checked with the same three questions in the same order. An abstraction becomes a class only when it needs a capability that only a class provides.
                </Summary>
            </Paragraph>
            <Paragraph>
                The Drawing is a class. A Figure renders its whole file, and a Drawing renders one abstraction from that file. A type could wrap or mark that output, but a type can <Means>$[[ never render ]]( Public / A Type Cannot Change What Its Writing Writes )</Means> it. The subclass relation also holds: a Drawing is a Figure.
                <Summary>
                    A Drawing is a class: it renders one abstraction from the file of a Figure, which a type cannot do, and a Drawing is a Figure.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Theme</Heading>
            <Drawing name="Theme">
                The Theme class, its subclasses and the planned Chapter Theme
            </Drawing>
            <Paragraph>
                A Theme sets one background color, one text color and one typeface, and a Book can change only the accent colors. Every color is named for a real object: a 9B pencil, Hofstadter's black, Tiffany's blue. A Theme is <Means>$[[ registered once ]]( Chemistry / A Stand-In Is Registered Once, Before Anything Draws )</Means> on a type of book, and every style rule <Means>$[[ reads its values from the Theme that provides them ]]( Chemistry / A Theme Reaches Every Rule Through the Chemical That Provides It )</Means>.
                <Summary>
                    A Theme sets one background color, one text color and one typeface. A Book can change only the accent colors, and every color is named for a real object.
                </Summary>
            </Paragraph>
            <Paragraph>
                The library has one Theme and no separate light and dark modes. The one Theme combines the two: <Means>$[[ the Page has the white background of a blank page, and an illustration has the dark background of a code editor ]]( Public Identity / My Sense of Aesthetics )</Means>.
                <Summary>
                    One Theme combines what are usually the light and dark modes of a theme: the Page looks like a blank page, and an illustration looks like a code editor.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>What Survives a Refresh</Heading>
            <Paragraph>
                <Parenthetical />
                The squares beside a Writing appear within 200 milliseconds of the pointer entering the Writing or its margin, and they stay for at least 400 milliseconds after the pointer leaves.
            </Paragraph>
            <Drawing name="Kept">
                The state that survives a refresh
            </Drawing>
            <Paragraph>
                The library stores four kinds of state between visits: the last open chapter of each book, the path that a person took through the library, the options that are on, and the notes that a person wrote. <Means>$[[ The library does not model a person ]]( Public Identity / My Semantics )</Means>. It models this state, and it already has a name for each kind: a bookmark, a journey, an option and a note.
                <Summary>
                    The library stores four kinds of state between visits: a bookmark, a journey, the options that are on, and notes.
                </Summary>
            </Paragraph>
            <Paragraph>
                Kept is the type planned for all four. With Kept on a Book, the bookmark of the Book survives a refresh, and with Kept on a Note, the Note survives. Kept needs no new mechanism: <Means>$[[ the fields of an atom survive a refresh ]]( Chemistry / State Shared Across a Page Is an Atom Made Once )</Means> already, and each of the four is <Means>$[[ a value that an atom can store ]]( Chemistry / An Atom Keeps Only Strings, Numbers, Booleans and Null )</Means>.
                <Summary>
                    Kept is the type planned for this state. With Kept on it, a Book, a Note or an Option survives a refresh.
                </Summary>
            </Paragraph>
        </Section>
        <Section>
            <Heading>The Names</Heading>
            <Drawing name="Names">
                Original names and their replacements
            </Drawing>
            <Paragraph>
                An abstraction is named for what it is, with a word in common use. Most of the first names in this design described the screen instead. A viewer was renamed the Illustrator, a sidebar the Content Catalogue and a diagram an Abstraction. The name reader was replaced by Kept, the type planned for the state that a person adds.
                <Summary>
                    An abstraction is named for what it is, with a word in common use. Most of the first names described the screen and were replaced.
                </Summary>
            </Paragraph>
            <Paragraph>
                The names in the illustrations are checked against the code. A utility of the <Means>$[[ Reference Manual ]]( Public Reference Manual / On Object Models )</Means> captures every class from the code. An illustration then sets a planned name in italics and a name that the code does not contain in plain text, which shows the parts of a design that still need a name.
                <Summary>
                    The names in the illustrations are checked against the code. A planned name is in italics, and a name that the code does not contain is in plain text.
                </Summary>
            </Paragraph>
            <Drawing name="Names to Come">
                Names that still need a replacement
            </Drawing>
            <Paragraph>
                A few names are still wrong, for one of two reasons. Some describe the screen (an editor, a viewer, a tab, a page) where <Means>$[[ a word from the domain would explain itself ]]( Public Identity / My Sense of Organization )</Means>. The others are accurate words used for the wrong abstraction: <Means>$[[ a drawing is made by a hand holding a pencil ]]( Public Identity / My Semantics )</Means>, so a figure made of text characters is an Abstraction, both in the text and in the Illustrator. Each of these names will be replaced by a term the library already uses.
                <Summary>
                    Some names describe the screen, and some are accurate words used for the wrong abstraction. Each will be replaced by a term the library already uses.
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
