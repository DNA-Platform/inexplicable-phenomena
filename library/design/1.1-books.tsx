import { Append, Heading, Means, Paragraph, Parenthetical, Section, Title } from '@dna-platform/public';
import { Chapter, Subtitle } from '../reference/1-on-chapters~code.tsx';
import { Summary } from '../reference/1.9-on-summaries~code.tsx';
import { Presentation } from '../reference/1.10-on-presentations~code.tsx';
import { Trace } from '../reference/1.8-on-interactions~code.tsx';
import { Wireframe } from '../reference/2.3.2-on-wireframes~code.tsx';
import { Diagram, Principal } from '../reference/2.3.3-on-abstractions~code.tsx';
import { CodeAbstraction } from '../reference/2.3.4-on-code-abstractions~code.tsx';
import { DesktopMark, PhoneMark, Preview, TabletMark, Viewer } from '../reference/2.3-on-designs~code.tsx';
import { Looks } from '../reference/2.4.2-on-content-catalogues~code.tsx';
import { Unlisted } from '../reference/2.4.4-on-listings~code.tsx';
import { Marked, Quiet } from '../reference/3.4-on-references~code.tsx';

export const chapter = () => (
    <Chapter>
        <Trace phrases="three regions; parallel hierarchy; kept; bookmark; journey; subclass; composition; abstraction; annotation; theme; option; navigator; illustrator; margin" />
        <Title>
            [[ Books ]]
            <Subtitle>One Design for Every Book</Subtitle>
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
            In The Three Regions, clicking a region shows the caption of that region.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            The frames Desktop, Tablet and Phone show the design of this chapter on that device, the frame Interactives shows the interactives, and a design loads when its frame opens and not before.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            On a desktop, a tablet and a phone, clicking a region changes neither the size of The Three Regions nor the length of the page.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            In a frame of Design, pointing at the name of a region or a part lights that one in the figure and nothing else, pointing at a name in the figure lights that name in the words, nothing on the page moves, and the figure is as it was once the pointer leaves.
        </Paragraph>
        <Paragraph>
            <Parenthetical />
            Above a frame of Design, the marks of the frames Desktop, Tablet and Phone have the shape of their device, every other mark is a square, each mark takes the same room, and the mark of the open frame is filled, the whole icon.
        </Paragraph>
        <Section>
            <Presentation />
            <Heading>Design</Heading>
            <Section>
                <Heading>The Three Regions</Heading>
                <Wireframe
                    identifier="regions"
                    type=".json"
                />
                <Paragraph>
                    Every other chapter of this book is the design of one type of book, and this one is the design of the <Means><Marked />$[[ Book ]]( Public Reference Manual / On Books )</Means> abstraction that all of those types share, so it applies to every book in the library.
                    <Summary>
                        This chapter is the design of the Book abstraction that every type of book shares.
                    </Summary>
                </Paragraph>
                <Paragraph>
                    Every book has the three regions above. You navigate a book with the <Means>$[[ ./Navigator ]]</Means>. You read the chapter on the <Means>$[[ ./Page ]]</Means> and look at the illustrations of the chapter in the <Means>$[[ ./Illustrator ]]</Means>.
                    <Summary>
                        A book has three regions: the Navigator, the Page and the Illustrator.
                    </Summary>
                </Paragraph>
                <Paragraph>
                    The table of contents moves from the front of the book to the side, where you find it in the first of three panes, with <Means>$[[ ./Sections ]]</Means> and <Means>$[[ ./Annotations ]]</Means> beneath it. The Illustrator gives you a second way to navigate, by illustration rather than by name. On a laptop the two frame a single Page, and you are reading a chapter of a book in a library.
                    <Summary>
                        The table of contents moves to the side as three panes, the Illustrator is a second way to navigate, and on a laptop the two frame a single Page.
                    </Summary>
                </Paragraph>
            </Section>
            <Section>
                <Heading>Interactives</Heading>
                <Preview identifier="interactives">
                    Every interactive of the library, with its shape and its colors
                </Preview>
                <Paragraph>
                    Every mark a person presses in this library is a square, a triangle or a line, drawn at one size, so a reader learns the three shapes once and meets them everywhere. The shapes share the colors of the library. This page shows all of them at once.
                    <Summary>
                        Every interactive is a square, a triangle or a line at one size.
                    </Summary>
                </Paragraph>
            </Section>
            <Section>
                <Heading>The Navigator</Heading>
                <Section>
                    <Heading>[[[ Navigator ]]]</Heading>
                    <Wireframe
                        identifier="regions"
                        type=".json"
                        lit="Navigator"
                    />
                    <Paragraph>
                        In a printed book <Means><Marked />$[[ the table of contents ]]( Public Reference Manual / On Contents )</Means> is at the front, and finding another chapter means turning back to it. Here it stays at the side, in view from every chapter.
                        <Summary>
                            The table of contents stays at the side, in view from every chapter.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>[[[ Contents ]]]</Heading>
                    <Wireframe
                        identifier="regions"
                        type=".json"
                        lit="Contents"
                    />
                    <Paragraph>
                        Contents is the table of contents itself, still a chapter of the book, and the <Means>$[[ ./Navigator ]]</Means> shows it as a tree with the open chapter marked. The tree expands only the part that contains the current chapter.
                        <Summary>
                            Contents is the table of contents of the book, shown at the side as a tree.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>[[[ Sections ]]]</Heading>
                    <Wireframe
                        identifier="regions"
                        type=".json"
                        lit="Sections"
                    />
                    <Paragraph>
                        <Means><Marked />$[[ Sections ]]( Public Reference Manual / On Section Catalogues )</Means> lists the sections of the open chapter, in two levels, directly below <Means>$[[ ./Contents ]]</Means>. A long chapter needs contents of its own, so the second pane gives the chapter what the first gives the book. At its end, under the name resources, you open the files that the chapter itself is made of.
                        <Summary>
                            Sections lists the sections of the open chapter, as Contents lists the chapters of the book.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>[[[ Annotations ]]]</Heading>
                    <Wireframe
                        identifier="regions"
                        type=".json"
                        lit="Annotations"
                    />
                    <Paragraph>
                        You mark the pages of a printed book and write in its margins, and you find those marks again only by leafing through it. <Means><Marked />$[[ Annotations ]]( Public Reference Manual / On Annotation Catalogues )</Means> lists the marks you leave here: the notes, the highlights and the bookmarks of the book, each one a place to return to.
                        <Summary>
                            Annotations lists the notes, the highlights and the bookmarks of the book as places to return to.
                        </Summary>
                    </Paragraph>
                </Section>
            </Section>
            <Section>
                <Heading>The Page</Heading>
                <Section>
                    <Heading>[[[ Page ]]]</Heading>
                    <Wireframe
                        identifier="regions"
                        type=".json"
                        lit="Page"
                    />
                    <Paragraph>
                        Only the Page represents the page of a book, because <Means><Marked />$[[ a chapter ]]( Public Reference Manual / On Chapters )</Means> is written on pages. It shows one chapter at a time, and on a laptop its text keeps one width, as the text of a printed page does.
                        <Summary>
                            Only the Page represents the page of a book, because a chapter is written on pages.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>Figure</Heading>
                    <Wireframe
                        identifier="regions"
                        type=".json"
                        lit="Figure"
                    />
                    <Paragraph>
                        A figure stands in the text, next to the paragraphs about it, as it does in a printed book. The <Means>$[[ ./Illustrator ]]</Means> shows the same illustration beside the <Means>$[[ ./Page ]]</Means>, so it is still in view after you scroll past the figure.
                        <Summary>
                            A figure stands in the text next to the paragraphs about it, and the Illustrator shows the same illustration beside the Page.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>Margin</Heading>
                    <Wireframe
                        identifier="regions"
                        type=".json"
                        lit="Margin"
                    />
                    <Paragraph>
                        A note goes in the <Means><Marked />$[[ Margin ]]( Public Reference Manual / On Margins )</Means>, beside the writing it is about, and the author's notes stand there alongside yours. The place is what makes it a note on that writing rather than an entry in a list.
                        <Summary>
                            A note goes in the Margin, beside the writing it is about.
                        </Summary>
                    </Paragraph>
                </Section>
            </Section>
            <Section>
                <Heading>The Illustrator</Heading>
                <Section>
                    <Heading>[[[ Illustrator ]]]</Heading>
                    <Wireframe
                        identifier="regions"
                        type=".json"
                        lit="Illustrator"
                    />
                    <Paragraph>
                        The Illustrator shows the illustrations of a chapter, in the sense in which a speaker illustrates a point. It is one of three regions and the layout is built around it, rather than fitted around a layout that was finished without it. Scrolling the <Means>$[[ ./Page ]]</Means> does not scroll the Illustrator.
                        <Summary>
                            The Illustrator is one of three regions, with the layout built around it, and it does not follow the Page.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>Tabs</Heading>
                    <Wireframe
                        identifier="regions"
                        type=".json"
                        lit="Tabs"
                    />
                    <Paragraph>
                        The tabs are the two sides a book is designed on, the interface and the code that makes it, and both are on this page. A tab changes the <Means>$[[ ./Illustrator ]]</Means> alone, so the <Means>$[[ ./Page ]]</Means> stays where it is.
                        <Summary>
                            The tabs are the two sides a book is designed on, and a tab changes the Illustrator alone.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>Illustrations</Heading>
                    <Wireframe
                        identifier="regions"
                        type=".json"
                        lit="Illustrations"
                    />
                    <Paragraph>
                        Under the design tab the illustrations are the chapter on each device, in one column: a desktop, a tablet, a phone and then any other design. Under the abstraction tab they are <Means><Marked />$[[ the abstractions ]]( Public Reference Manual / On Abstractions )</Means> of the chapter, and clicking one scrolls the <Means>$[[ ./Page ]]</Means> to its figure, so the illustrations are a table of contents of their own.
                        <Summary>
                            The illustrations are a table of contents of their own, the designs under one tab and the abstractions under the other.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>Over the Page</Heading>
                    <Wireframe
                        identifier="regions"
                        type=".json"
                        lit="Illustrator"
                        slid
                    />
                    <Paragraph>
                        Clicking the <Means>$[[ ./Illustrator ]]</Means> slides it over the <Means>$[[ ./Page ]]</Means>, and clicking it again slides it back. An illustration that needs the room takes the whole width, and the chapter is where you left it when the Illustrator slides back.
                        <Summary>
                            The Illustrator slides over the Page for an illustration that needs the room.
                        </Summary>
                    </Paragraph>
                </Section>
            </Section>
            <Section>
                <Heading>The Devices</Heading>
                <Section>
                    <DesktopMark />
                    <Heading>Desktop</Heading>
                    <Preview
                        identifier="design"
                        device="desktop"
                    >
                        The page at the width of a desktop
                    </Preview>
                    <Paragraph>
                        The text of the <Means>$[[ ./Page ]]</Means> keeps one measure, 656 pixels, with a margin of 56 on either side where a note stands. The <Means>$[[ ./Navigator ]]</Means> takes 240 at the left and the <Means>$[[ ./Illustrator ]]</Means> 496 at the right, so the two frame the column you read without narrowing it.
                        <Summary>
                            The text of the Page keeps one measure, and the Navigator and the Illustrator frame it without narrowing it.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <TabletMark />
                    <Heading>Tablet</Heading>
                    <Preview
                        identifier="design"
                        device="tablet"
                    >
                        The page at the width of a tablet
                    </Preview>
                    <Paragraph>
                        The screen is too narrow for three columns, so the <Means>$[[ ./Illustrator ]]</Means> goes below the <Means>$[[ ./Page ]]</Means>. Finding a chapter by name stays beside the text and looking at an illustration moves under it, because reading is continuous and looking is occasional.
                        <Summary>
                            The Illustrator goes below the Page, and finding a chapter by name stays beside the text.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <PhoneMark />
                    <Heading>Phone</Heading>
                    <Preview
                        identifier="design"
                        device="phone"
                    >
                        The page at the width of a phone
                    </Preview>
                    <Paragraph>
                        A phone has no room to frame anything, so the <Means>$[[ ./Navigator ]]</Means> is not shown and the contents become a page of their own, which you reach from the square between the previous and next links. You scroll a chapter, and every frame is down the page, each with its heading, its figure and its words.
                        <Summary>
                            A phone has no Navigator, the contents are a page of their own, and a chapter is scrolled.
                        </Summary>
                    </Paragraph>
                </Section>
            </Section>
        </Section>
        <Section>
            <Presentation />
            <Heading>Abstraction</Heading>
            <Section>
                <Heading>Regions</Heading>
                <Diagram name="Regions">
                    <Principal />
                    The three regions of a Book
                </Diagram>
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
                    Every abstraction is light monospaced text on a dark background with a border, and clicking an abstraction in the Illustrator shows its figure without scrolling the Page.
                </Paragraph>
                <Paragraph>
                    The library is <Means><Marked />$[[ dedicated to Douglas Hofstadter ]]( Public Identity / My Dedication )</Means>. Its fixed points, this chapter among them, are an homage to Gödel, Escher, Bach, a book that has never been digitized, reflected here in the mirror of metaphorical media.
                    <Summary>
                        The library is dedicated to Douglas Hofstadter, whose best known book has never been digitized.
                    </Summary>
                </Paragraph>
                <Paragraph>
                    No region is a class. The layout comes from a type on the Book: <Means><Quiet />$[[ Editor ]]( Public Reference Manual / On Editors )</Means> is a Format on a Book, and its grid has one column for each region. The classes are in what a column holds. The <Means><Marked />$[[ Content Catalogue ]]( Public Reference Manual / On Content Catalogues )</Means> is a Format on the table of contents, the Section Catalogue and the Annotation Catalogue are each a Paragraph, and the <Means><Quiet />$[[ Illustrator ]]( Public Reference Manual / On Listings )</Means> is the Paragraph in the third column, named for the region it fills. A page is no class at all: it is a Chapter that Paginated marks.
                    <Summary>
                        No region is a class: the Editor's grid gives one column to each region, and the classes are in what a column holds.
                    </Summary>
                </Paragraph>
            </Section>
            <Section>
                <Heading>The Book</Heading>
                <Paragraph>
                    <Parenthetical />
                    Clicking the cover of a book opens the first chapter of that book, and the Navigator shows the table of contents.
                </Paragraph>
                <Section>
                    <Heading>[[[ Book ]]]</Heading>
                    <Diagram name="Book">
                        <Principal />
                        The composition of a Book, the types it requires and the position of its Appendix
                    </Diagram>
                    <Paragraph>
                        A Book is a composition of <Means><Quiet />$[[ Chapters ]]( Public Reference Manual / On Chapters )</Means>, in the same way that a Library is a composition of Books. A Chapter can have a type, and every type can be extended. Every Book requires three types of Chapter: a <Means><Quiet />$[[ Cover ]]( Public Reference Manual / On Covers )</Means>, a <Means><Quiet />$[[ Synopsis ]]( Public Reference Manual / On Synopses )</Means> and a <Means><Quiet />$[[ Table of Contents ]]( Public Reference Manual / On Contents )</Means>. A Book that lacks one of the three is visibly incomplete. Code that only one book uses is in the <Means><Quiet />$[[ Appendix ]]( ./Appendix )</Means> of that book.
                        <Summary>
                            A Book is a composition of Chapters of various types, and every Book requires a Cover, a Synopsis and a Table of Contents.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>Manual</Heading>
                    <Diagram name="Manual">
                        The Reference Manual, a subclass of Book
                    </Diagram>
                    <Paragraph>
                        A <Means><Quiet />$[[ Reference Manual ]]( Public Reference Manual / On Manuals )</Means> is a <Means><Quiet />$[[ ./Book ]]</Means> whose Chapters are grouped into Parts. The library <Means><Marked />$[[ subclasses Book once, at the base ]]( Public / Subclass Once, at the Base )</Means>, and a textbook, a project or a blog <Means><Marked />$[[ adds one subclass of Book and one subclass of Chapter ]]( Public / Three Subjects, Worked )</Means>. The design book is designed in <Means>$[[ Designs ]]( ./Designs )</Means>, and <Means>$[[ Libraries ]]( ./Libraries )</Means> and <Means>$[[ Biographies ]]( ./Biographies )</Means> use Book without a subclass. The next section describes the Chapter.
                        <Summary>
                            The library subclasses Book once, and every type of book extends that subclass.
                        </Summary>
                    </Paragraph>
                </Section>
            </Section>
            <Section>
                <Heading>The Chapter</Heading>
                <Section>
                    <Heading>[[[ Writing ]]]</Heading>
                    <Diagram name="Writing">
                        <Principal />
                        The classes of Writing, each composed of the next
                    </Diagram>
                    <Paragraph>
                        Every class in this hierarchy extends Writing, and each class is composed of the next: a <Means><Quiet />$[[ ./Book ]]</Means> of Chapters, a <Means><Quiet />$[[ ./Chapter ]]</Means> of Sections, a Section of Paragraphs, and so on down to the Letter. A feature that differs between books is an Annotation on a Writing, and it never becomes another class of Writing.
                        <Summary>
                            Book, Chapter, Section and the classes below them extend Writing, and each is composed of the next. A feature that differs between books is an Annotation on a Writing.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>[[[ Chapter ]]]</Heading>
                    <Diagram name="Chapter">
                        A Chapter, its Title, and the types on it
                    </Diagram>
                    <Paragraph>
                        A Chapter has one Title and is composed of Sections, Paragraphs and Figures. Its types are annotations on it: a <Means><Quiet />$[[ ./Cover ]]</Means>, a Synopsis and a Table of Contents, each <Means><Marked />$[[ a type on one Chapter ]]( Public Reference Manual / a type on one Chapter )</Means>, then a <Means><Quiet />$[[ Part ]]( Public Reference Manual / On Parts )</Means>, an Append, a Part Cover and <Means><Quiet />$[[ Navigated ]]( Public Reference Manual / On Navigations )</Means>.
                        <Summary>
                            A chapter has one title and is composed of sections, paragraphs and figures. A cover or a synopsis is a type on a chapter.
                        </Summary>
                    </Paragraph>
                    <Paragraph>
                        If each type were a subclass of Chapter, every library that subclasses Chapter would have to subclass each type again. That duplication is a parallel hierarchy. Because a type is an <Means>$[[ ./Annotation ]]</Means>, the library <Means><Marked />$[[ subclasses Chapter once ]]( Public / Subclassing and Composition )</Means>, and every type applies to the subclass without further code.
                        <Summary>
                            Because a type is an Annotation on a Chapter, a library subclasses Chapter once and every type applies to the subclass.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>[[[ Cover ]]]</Heading>
                    <Diagram name="Cover">
                        The Cover type, and the Front that the Book renders for it
                    </Diagram>
                    <Paragraph>
                        The layout of a Book reads the types on each <Means>$[[ ./Writing ]]</Means> and renders the Writing according to them: <Means><Marked />$[[ the layout reads types ]]( Public / The Layout Reads Types )</Means>. A type can wrap its Writing and add a mark or a note to it, but a type cannot replace what its Writing renders. For that reason the Book, and not the Cover type, renders a Front <Means><Marked />$[[ in place of what the cover renders ]]( Public Reference Manual / in place of what the cover renders )</Means>.
                        <Summary>
                            The layout of a Book reads the types on each Writing. A type cannot replace what its Writing renders, so the Book renders the Front of a Cover.
                        </Summary>
                    </Paragraph>
                </Section>
            </Section>
            <Section>
                <Heading>[[[ Annotation ]]]</Heading>
                <Diagram name="Annotation">
                    <Principal />
                    The Annotation classes, grouped by function
                </Diagram>
                <Paragraph>
                    An Annotation is a type on a Writing. It adds one property to the Writing, and the class of the Annotation is named for that property. A Format wraps its Writing in a layer and styles it; <Means><Quiet />$[[ ./Theme ]]</Means> and <Means><Quiet />$[[ Margin ]]( Public Reference Manual / On Margins )</Means> are Formats. A Note contains the text that a person wrote about its Writing. A Subtitle or a Summary has its own line of text and renders it. Note is planned as the base class of Thought, Subtitle, Tagline and Summary.
                    <Summary>
                        An Annotation adds one property to a Writing and is named for that property. A Format styles its Writing, and a Note contains the text that a person wrote about its Writing.
                    </Summary>
                </Paragraph>
                <Paragraph>
                    An Annotation has four capabilities: it can validate its Writing at bind time, modify the Writing on each render, undo its previous modification, and <Means><Marked />$[[ render through a layer or a note ]]( Public / A Type Draws Through a Layer or Its Note )</Means>. It cannot render in place of its Writing.
                    <Summary>
                        An Annotation has four capabilities: it can validate its Writing at bind time, modify it on each render, undo its previous modification, and render through a layer or a note.
                    </Summary>
                </Paragraph>
            </Section>
            <Section>
                <Heading>The Content Catalogue</Heading>
                <Paragraph>
                    <Parenthetical />
                    In the Navigator, the Sections pane is directly below the Contents pane when the current chapter has sections, and the Annotations pane is directly below both when the book has an annotation. The border of the Navigator and the border under the running head are the same grey.
                </Paragraph>
                <Section>
                    <Heading>[[[ Content Catalogue ]]]</Heading>
                    <Diagram name="Content Catalogue">
                        <Principal />
                        The structure of the Content Catalogue
                    </Diagram>
                    <Paragraph>
                        The table of contents is a Chapter, and the <Means><Quiet />$[[ Content Catalogue ]]( Public Reference Manual / On Content Catalogues )</Means> is a Format on it, so the tree is that chapter and the library keeps no second list.
                        <Summary>
                            A Format on the table of contents renders it as a tree, so the library keeps no second list of chapters.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>Catalogues</Heading>
                    <Diagram name="Catalogues">
                        <Principal />
                        The parts of the Content Catalogue, and the Navigator planned for its region
                    </Diagram>
                    <Paragraph>
                        The Section Catalogue and the Annotation Catalogue are Paragraphs and not Formats, because neither restyles a writing that the book already has.
                        <Summary>
                            Neither the Section Catalogue nor the Annotation Catalogue restyles an existing writing, so both are Paragraphs.
                        </Summary>
                    </Paragraph>
                    <Looks />
                    <Paragraph>
                        The look of the Navigator is an Option on the Book. There are five looks, and a Book has <Means><Marked />$[[ one at a time ]]( Public Reference Manual / one at a time )</Means>. A subject adds one by extending Navigator Look, with a rule in its Editor.
                        <Summary>
                            The look of the Navigator is an Option on the Book, and a Book has one of five at a time.
                        </Summary>
                    </Paragraph>
                </Section>
            </Section>
            <Section>
                <Heading>The Listing</Heading>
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
                    Clicking a section of Books, or the name of the other Presentation, changes neither the tab of the Illustrator, nor its scroll, nor a mark in it.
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
                <Paragraph>
                    <Parenthetical />
                    Clicking a class in a Figure in the Page changes nothing in the Illustrator, where a class is a link.
                </Paragraph>
                <Section>
                    <Heading>Listing</Heading>
                    <Diagram name="Listing">
                        <Principal />
                        The Illustrator and the types of illustration
                    </Diagram>
                    <Paragraph>
                        A <Means><Quiet />$[[ Listing ]]( Public Reference Manual / On Listings )</Means> shows a file that its chapter appends. An <Means><Quiet />$[[ Abstraction ]]( Public Reference Manual / On Abstractions )</Means> shows a diagram of text characters, a Viewer shows the design of a page, and an <Means><Quiet />$[[ Object Model ]]( Public Reference Manual / On Object Models )</Means> shows the classes of a codebase, and each one extends the Listing. A new type of book adds a type of illustration by extending it.
                        <Summary>
                            A Listing shows a file that its chapter appends, and every type of illustration extends it.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>Files and Switches</Heading>
                    <Diagram name="Files and Switches">
                        <Principal />
                        The File Tabs of the Illustrator and the Switch that sets an Option on its Book
                    </Diagram>
                    <Paragraph>
                        A figure in the text and the illustration beside it are two writings of one file the chapter appends, so neither can fall out of step with the other. Clicking an illustration in the Illustrator scrolls the Page to its figure.
                        <Summary>
                            A figure and the illustration beside it are two writings of one file, and clicking the illustration scrolls the Page to its figure.
                        </Summary>
                    </Paragraph>
                </Section>
            </Section>
            <Section>
                <Heading>Test</Heading>
                <Paragraph>
                    <Parenthetical />
                    In a Figure in the Page, clicking a class shows the diagram of that class in place of the Abstraction, and changes neither the place of the Figure nor the length of the page.
                </Paragraph>
                <Paragraph>
                    <Parenthetical />
                    The head of a Figure has the name of each class that a person has clicked, and clicking an earlier name shows that class again, clicking the name of the Figure shows the Abstraction again, and Escape shows the class before.
                </Paragraph>
                <Paragraph>
                    <Parenthetical />
                    A person who leaves a slide and returns to it finds its Figure showing the Abstraction.
                </Paragraph>
                <Diagram name="Test">
                    The test, applied to the types and classes of this chapter
                </Diagram>
                <Paragraph>
                    Every abstraction in this chapter is checked with <Means><Marked />$[[ the same test ]]( Public / The Test )</Means>: three questions, asked in order, and the first yes decides. Can the abstraction be on more than one class of Writing? Can a Writing be it and another abstraction of the same rank at the same time? Is it added after the Writing is created? If an answer is yes, the abstraction is a type. An abstraction becomes a class only when it needs a capability that only a class provides.
                    <Summary>
                        Every abstraction is checked with the same three questions in the same order. An abstraction becomes a class only when it needs a capability that only a class provides.
                    </Summary>
                </Paragraph>
                <Paragraph>
                    The Diagram is a class. A Figure renders its whole file, and a Diagram renders one abstraction from that file. A type could wrap or mark that output, but a type can <Means><Marked />$[[ never render ]]( Public / A Type Cannot Change What Its Writing Writes )</Means> it. The subclass relation also holds: a Diagram is a Figure.
                    <Summary>
                        A Diagram is a class: it renders one abstraction from the file of a Figure, which a type cannot do, and a Diagram is a Figure.
                    </Summary>
                </Paragraph>
            </Section>
            <Section>
                <Heading>[[[ Theme ]]]</Heading>
                <Diagram name="Theme">
                    The Theme class, its subclasses and the planned Chapter Theme
                </Diagram>
                <Paragraph>
                    A Theme sets one background color, one text color and one typeface, and a Book can change only the accent colors. Every color is named for a real object: a 9B pencil, Hofstadter's black, Tiffany's blue. A Theme is <Means><Marked />$[[ registered once ]]( Chemistry / A Stand-In Is Registered Once, Before Anything Draws )</Means> on a type of book, and every style rule <Means><Marked />$[[ reads its values from the Theme that provides them ]]( Chemistry / A Theme Reaches Every Rule Through the Chemical That Provides It )</Means>.
                    <Summary>
                        A Theme sets one background color, one text color and one typeface. A Book can change only the accent colors, and every color is named for a real object.
                    </Summary>
                </Paragraph>
                <Paragraph>
                    The library has one Theme and no separate light and dark modes. The one Theme combines them: the Page has the white background of a blank page, and an illustration has the dark background of a code editor.
                    <Summary>
                        One Theme combines what are usually the light and dark modes of a theme.
                    </Summary>
                </Paragraph>
            </Section>
            <Section>
                <Heading>Kept</Heading>
                <Paragraph>
                    <Parenthetical />
                    The squares beside a Writing appear within 200 milliseconds of the pointer entering the Writing or its margin, and they stay for at least 400 milliseconds after the pointer leaves.
                </Paragraph>
                <Diagram name="Kept">
                    The state that survives a refresh
                </Diagram>
                <Paragraph>
                    The library stores four kinds of state between visits: the last open chapter of each book, the path that a person took through the library, the options that are on, and the notes that a person wrote. It models the state and not the person, and it already has a name for each kind: a bookmark, a journey, an option and a note.
                    <Summary>
                        The library stores four kinds of state between visits: a bookmark, a journey, the options that are on, and notes.
                    </Summary>
                </Paragraph>
                <Paragraph>
                    Kept is the type planned for all four. With Kept on a <Means><Quiet />$[[ ./Book ]]</Means>, the bookmark of the Book survives a refresh, and with Kept on a Note, the Note survives. Kept needs no new mechanism: <Means><Marked />$[[ the fields of an atom survive a refresh ]]( Chemistry / State Shared Across a Page Is an Atom Made Once )</Means> already, and each of the four is <Means><Marked />$[[ a value that an atom can store ]]( Chemistry / An Atom Keeps Only Strings, Numbers, Booleans and Null )</Means>.
                    <Summary>
                        Kept is the type planned for this state. With Kept on it, a Book, a Note or an Option survives a refresh.
                    </Summary>
                </Paragraph>
            </Section>
            <Section>
                <Heading>The Names</Heading>
                <Section>
                    <Heading>Names</Heading>
                    <Diagram name="Names">
                        Original names and their replacements
                    </Diagram>
                    <Paragraph>
                        An abstraction is named for what it is, with a word in common use. Most of the first names in this design described the screen instead. A viewer was renamed the Illustrator and a sidebar the <Means><Quiet />$[[ ./Content Catalogue ]]</Means>. The name reader was replaced by Kept, the type planned for the state that a person adds.
                        <Summary>
                            An abstraction is named for what it is, with a word in common use. Most of the first names described the screen and were replaced.
                        </Summary>
                    </Paragraph>
                    <Paragraph>
                        The names in the illustrations are checked against the code. A utility of the <Means><Marked />$[[ Reference Manual ]]( Public Reference Manual / On Object Models )</Means> captures every class from the code. An illustration then sets a planned name in italics and a name that the code does not contain in plain text, which shows the parts of a design that still need a name.
                        <Summary>
                            The names in the illustrations are checked against the code. A planned name is in italics, and a name that the code does not contain is in plain text.
                        </Summary>
                    </Paragraph>
                </Section>
                <Section>
                    <Heading>Names to Come</Heading>
                    <Diagram name="Names to Come">
                        Names that still need a replacement
                    </Diagram>
                    <Paragraph>
                        A few names are still wrong, for one of two reasons. Some describe the screen: an editor, a viewer, a tab, a page, where a word from the language of books would explain itself. The others are accurate words used for the wrong abstraction: a book has parts and sections, not the branches and leaves of a tree. Each of these names will be replaced by a term the library already uses.
                        <Summary>
                            Some names describe the screen, and some are accurate words used for the wrong abstraction. Each will be replaced by a term the library already uses.
                        </Summary>
                    </Paragraph>
                </Section>
            </Section>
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
            identifier="content"
            type=".html"
        >
            <Unlisted />
            ![[ content.html ]]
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
            identifier="assurances"
            type=".md"
        >
            ![[ assurances.md ]]
        </Append>
    </Chapter>
);
