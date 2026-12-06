import { ElementType, ReactNode } from 'react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Cover, $Format, $Paragraph, $Synopsis, $Table, $TableOfContents, $Title, $Word, $Writing, AnnotationSpecification, Means as means, Next as nextWord, Previous as previousWord, Reference as reference, Self as selfReference, Word as word, html, specify } from '@dna-platform/public';

// A TAGLINE IS ONE LINE OF WHAT THE BOOK IS, said of a cover as its author and its subject are, written in the cover
// file and drawn on the front; the synopsis is the block, and has its own page. Doug, 2026-11-12, Sprint 127: "You
// can add a one line note about what the book is. That would be a tagline, but an extensive block is a synopsis".
// PROXY name.
export class $Tagline extends $Annotation {
    specification = new TaglineSpecification();
    get line(): string { return html.copy(this.text); }
    override write(): ReactNode { return this.line; }
}
export class TaglineSpecification extends AnnotationSpecification {
    @specify('a tagline is said of a cover')
    $saidOfACover(writing: $Writing): void {
        $check(writing instanceof $Chapter && writing.is($Cover), 'a tagline is said of a cover, and this is not one');
    }
}

// A SUBTITLE IS THE SECOND LINE OF A TITLE, said of the title as a tagline is said of a cover, and drawn where it is
// written. Doug, 2026-11-21, opening the mathematics blog: "Figure out how to write a subtitle that looks good."
// Nothing in the library could say one — $Title.write() returns its name alone and discards everything else inside
// it, a Parenthetical inside a title HIDES the title, and $Tagline's specification refuses anything but a cover. So
// this is the tagline's shape one level down: an annotation carrying its own line, as a cover's Author, Subject and
// About carry theirs in the package's own Cover.tsx. It draws through note(), which is the annotation's drawing
// path — write() is not, which is why $Tagline's own write() is never called and $Front reads its line by hand.
// PROXY name, and the FLAG: a subtitle is as universal as a title, so this likely belongs in the package beside
// $Title rather than here; it stands in this manual because a change to the package is Doug's to approve.
export class $Subtitle extends $Annotation {
    specification = new SubtitleSpecification();
    span = selection.span.attrs({ className: 'pa-subtitle' })``;
    get line(): string { return html.copy(this.text).trim(); }

    override note(): ReactNode {
        const Span = this.span;
        return <Span>{this.line}</Span>;
    }

    override defines(writing: $Writing): void { writing.classes.add(this, 'pa-subtitled'); }
    override erase(writing: $Writing): void { writing.classes.revert(this); }
}
export class SubtitleSpecification extends AnnotationSpecification {
    @specify('a subtitle is said of a title')
    $saidOfATitle(writing: $Writing): void {
        $check(writing instanceof $Title, 'a subtitle is said of a title, and this is not one');
    }

    @specify('a subtitle holds its line')
    $holdsItsLine(writing: $Writing): void {
        $check(writing.annotations.find($Subtitle).every(subtitle => subtitle.line !== ''),
            'a subtitle holds its line, and this one holds nothing');
    }
}

// A TITLE LINE IS ONE LINE OF A TITLE AS THE TITLE PAGE SETS IT, said of the title, one annotation per line, in the
// order they are written. Doug, 2026-12-04, looking at a front that had broken "The .Public" and "Library" at the
// board's width: "Can we try this as: The / .Public / Library?" and, of this manual's own title, "might need a
// special title that can be formatted a little more carefully that can be used across the library". A title is one
// string — $Title.write() returns this.name — so until now where it broke was the board's width and never the
// author's choice, and a title whose word carries a mark wants the mark to begin a line.
//
// THE SETTING IS THE TITLE PAGE'S AND NOWHERE ELSE. The running head, the table of contents and the chapter's own
// title keep the name on one line, because a running head that breaks is not a running head; only the front reads
// these, as it already reads the tagline by hand.
//
// THE SPECIFICATION HOLDS THE TWO IN AGREEMENT: the lines joined by a space are the title's own name, so a title
// renamed without its lines being reset refuses the bind rather than drawing a name the book does not have — and
// the same clause proves their order, since lines out of order join to a different sentence. PROXY name.
export class $TitleLine extends $Annotation {
    specification = new TitleLineSpecification();
    get line(): string { return html.copy(this.text).trim(); }
}

// THE LINE IS DRAWN BY THE FRONT'S OWN WORD, $FrontLine below, and not by a span this class carries. A subtitle
// carries its span because it draws itself; a title line is read from outside by the front, and a chemical's
// styled field read from outside comes back wrapped — "Element type is invalid, got: object", measured twice on
// 2026-12-04, as an instance field and then at module scope. The front already builds every piece of the board
// out of a $Word, so a line of the title is one too.

// THE COLLECTION KEEPS AN ANNOTATION'S LAST FIRST, so a title's lines come back reversed and the first bind said
// so: "these say Library .Public The where the title is The .Public Library". The package reverses in the two
// places it needs source order, Writing.tsx line 63 where it draws a writing's annotations and line 158 where it
// defines them, so this reverses with it rather than inventing a second rule.
const lines = (title: $Title): $TitleLine[] => [...title.annotations.find($TitleLine)].reverse();
export class TitleLineSpecification extends AnnotationSpecification {
    @specify('a title line is said of a title')
    $saidOfATitle(writing: $Writing): void {
        $check(writing instanceof $Title, 'a title line is said of a title, and this is not one');
    }

    @specify('the lines of a title say the title\'s own name')
    $sayTheirTitlesName(writing: $Writing): void {
        if (!(writing instanceof $Title)) return;
        const said = lines(writing).map(one => one.line).join(' ');
        $check(said === writing.name,
            `the lines of a title say the title's own name, and these say "${said}" where the title is "${writing.name}"`);
    }
}

// THE FRONT IS THE BOOK'S COVER DRAWN AS A BOOK: the title, the author, the tagline and the imprint on a board of a
// book's shape, standing alone on the page while the cover is open; its words are its links, the title to the table
// of contents, the author and the subject to their books, the library's name to the library. Drawn from what the
// cover already says, as the byline is. The synopsis's first paragraph stood on the board until 2026-11-12,
// Sprint 127, Doug: "get rid of the big wad of text on the cover... those notes are the synopsis, and they aren't
// bad, but then use the synopsis page"; the synopsis is its own chapter, reached from the table, and the tagline
// took its place on the board the same day. Sprint 125, Doug, 2026-11-10: "Give the cover the feel of a book... it
// should have the author and subject on the cover and not have the header", and on the first build, "various things
// should be clickable on the cover - author, subject and getting to the table", and "I don't like this 'Filed under'
// because that isn't about a subject", so the imprint names the subject plainly. Sketch 004 of the design book,
// form a. PROXY names: Front and its four words.
export class $FrontName extends $Word {
    protected override $Define(): void { super.$Define(); this.classes.add(this, 'pd-front-name'); }
}
export class $FrontLine extends $Word {
    protected override $Define(): void { super.$Define(); this.classes.add(this, 'pd-front-line'); }
}
export class $FrontAuthor extends $Word {
    protected override $Define(): void { super.$Define(); this.classes.add(this, 'pd-front-author'); }
}
export class $FrontTagline extends $Word {
    protected override $Define(): void { super.$Define(); this.classes.add(this, 'pd-front-tagline'); }
}
export class $FrontImprint extends $Word {
    protected override $Define(): void { super.$Define(); this.classes.add(this, 'pd-front-imprint'); }
}

export class $Front extends $Paragraph {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-front');
    }

    override write(): ReactNode {
        const book = this.book;
        if (book === undefined) return null;
        const Name = $(frontName);
        const Author = $(frontAuthor);
        const Tagline = $(frontTagline);
        const Imprint = $(frontImprint);
        const Means = $(means);
        const Reference = $(reference);
        const tagline = book.cover?.annotations.expressed($Tagline);
        // THE NAME IS SET OVER THE LINES THE TITLE GIVES, and over none when it gives none, which is the whole of
        // the difference between a title page and a running head.
        const set = book.title === undefined ? [] : lines(book.title);
        const name = set.length === 0
            ? book.title?.name
            : set.map((one, at) => {
                const Line = $(frontLine);
                return <Line key={at}>{one.line}</Line>;
            });
        // THE TABLE'S ADDRESS IS ITS TITLE'S, as the running head reads it: a chapter's means is the means its title
        // carries, and the table chapter itself carries none.
        const table = book.table?.canonical;
        return (
            <>
                <a
                    className="pd-board"
                    href={table?.means?.identifier}
                    tabIndex={-1}
                    aria-hidden="true"
                />
                <Name>
                    <Reference>{table?.means?.identifier}</Reference>
                    {name}
                </Name>
                <Author>
                    <Reference>{book.author?.means?.identifier}</Reference>
                    {book.author?.name}
                </Author>
                {tagline === undefined ? null : <Tagline>{tagline.line}</Tagline>}
                <Imprint>
                    <Reference>{book.subject?.means?.identifier}</Reference>
                    {book.subject?.name}
                </Imprint>
                <Imprint>
                    <Means>$[[ Inexplicable Phenomena ]]</Means>
                </Imprint>
            </>
        );
    }
}

// THE NAVIGATION, Doug, 2026-11-16: "You need next and table of contents and previous on the top and bottom of
// every chapter in the library. We need to be able to move easily." One line of apparatus in the running head's
// register: the previous chapter's title on the left, Contents in the middle on the table's address, the next
// chapter's title on the right; an edge with no neighbour keeps its place empty so the line holds. Written into
// a chapter for now; the seam that puts it on every chapter of the library awaits his word on the layer.
// PROXY name. Styled by the theme as pd-navigation.
export class $Navigation extends $Paragraph {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-navigation');
    }

    // THE WORDS ARE MADE AT THE BOND, not in write(): Previous and Next take their references in their own bond,
    // and the bond reaches only the authored tree, so a word made at render stood on the page as plain text, seen
    // on the bound textbook page on 2026-11-16, Contents the only link of the three. At an edge the package
    // answers the chapter itself, never nothing, and Next means it as a Self; the theme keeps that edge's place
    // and hides it.
    protected override $Bound(): void {
        const chapter = this.chapter;
        const book = this.book;
        if (chapter !== undefined && book !== undefined && [...this.text].length === 0) {
            const Previous = $(previousWord);
            const Next = $(nextWord);
            const Word = $(word);
            const Reference = $(reference);
            const Self = $(selfReference);
            const table = book.table?.canonical;
            // THE TABLE IS NAVIGATED TOO, Doug, 2026-11-19: "Why doesn't the table have a front back navigation
            // or other controls" — superseding 2026-11-16's "WHAT IS THIS!!!", which had struck the table's
            // navigation whole. Both words hold: the table moves — back to the cover, on to the first chapter —
            // and its own door is a Self the theme keeps in place, grey and unpressable. The back arrow names the
            // cover itself, never chapter.previous, because the hidden synopsis stands between them.
            if (chapter.is($TableOfContents)) {
                this.text.add(this,
                    <Word>
                        <Reference>{book.means?.identifier}</Reference>
                        ◁
                    </Word>,
                    <Word>
                        <Self>{chapter.mention?.identifier}</Self>
                        ☐
                    </Word>,
                    <Next>▷</Next>
                );
                super.$Bound();
                return;
            }
            // THREE CHARACTERS IN A ROW, Doug, 2026-11-16, after the buttons were refused: "Not a button!! I
            // wanted in three characters a left triangle (not arrow) and then a square in the middle that goes
            // to table, then the right arrow as a triangle. Three characters in a row like the arrow we use in
            // catalogues to go straight to a book", and on sight: "ALL WHITE OUTLINE characters!! Just three
            // characters. left triangle square (not filled in!!!) right arrow. Grey it but don't hide it. Don't
            // make it take up the whole line" — ◁ □ ▷, outline glyphs, solid grey, a cluster of their own width.
            // LSR, Doug, 2026-11-16: "Three characters. Up against each other. Spaced like in text. Same height.
            // White with outline. Two triangles and a square. The ones we use in cataloguing pages and we used to
            // use in my library for a canonical reference." — and, on the plain square inking 8px against the
            // triangles' 13, "Not the same size!!", and on the rounded ▢, "It has rounded edges. Pretty sure
            // there is a character. But all three have to match": measured in Chrome, ☐ inks 12×13 at ascent 12
            // with sharp corners — the triangles' own metrics — so the trio is ◁ ☐ ▷, typed tight at text size;
            // no edge is ever hidden.
            this.text.add(this,
                <Previous>◁</Previous>,
                <Word>
                    <Reference>{table?.means?.identifier}</Reference>
                    ☐
                </Word>,
                <Next>▷</Next>
            );
        }
        super.$Bound();
    }
}

// NAVIGATED, said of a chapter by its book, the seam of 2026-11-16: a format whose layer wraps the chapter's
// element with the navigation above it and below it. The two lines are the format's own text, so the chapter's
// bond reaches them and their words take their links; the layer draws those two instances and makes nothing at
// render. A format's layer stands outside the chapter's element, which Paginated hides by a class on the element
// itself, so the layer hides itself whenever its page is not the open one. The book says it of every chapter but
// the cover, whose page is the front, and leaves alone a chapter that already says Navigation in its own text.
// PROXY name; reads "this chapter is Navigated".
export class $Navigated extends $Format {
    specification = new NavigatedSpecification();
    protected _layer?: ElementType;
    override style = selection.div`
        &:not(:has(.pa-page.pa-open)) { display: none; }
    `;

    protected override $Define(): void {
        super.$Define();
        const Navigation = $(navigation);
        this.text.add(this,
            <Navigation />,
            <Navigation />
        );
    }

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-navigated');
        writing.containers.add(this, this.layer);
    }

    override erase(writing: $Writing): void {
        writing.containers.revert(this);
        writing.classes.revert(this);
    }

    protected get layer(): ElementType {
        if (this._layer !== undefined) return this._layer;
        const Style = this.style as ElementType;
        const [above, below] = [...this.text];
        const Above = $(above);
        const Below = $(below);
        return this._layer = ({ className, children }: { className?: string; children?: ReactNode }) => (
            <Style className={className}>
                <Above />
                {children}
                <Below />
            </Style>
        );
    }
}

export class NavigatedSpecification extends AnnotationSpecification {
    @specify('navigated is said of a chapter')
    $saidOfAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'navigated is said of a chapter, and this is not one');
    }
}

export class $LibraryCover extends $Cover {
    override style = selection.header`
        .pd-chapter.pa-cover { margin-block: ${({ theme }) => theme.space} calc(2 * ${({ theme }) => theme.space}); }
        .pa-cover .pd-title { margin-block: 0; font-size: calc(2.25 * ${({ theme }) => theme.size}); line-height: 1.2; }
        .pa-cover .pd-title::before { content: 'Cover'; }
        .pa-biography .pd-title::before { content: 'Biography'; }
        .pa-autobiography .pd-title::before { content: 'Autobiography'; }
    `;
}

export class $LibrarySynopsis extends $Synopsis {
    style = selection.div`
        .pa-synopsis .pd-title::before { content: 'Synopsis'; }
    `;
}

export class $LibraryTableOfContents extends $TableOfContents {

    // ONE VOICE FOR THE TABLE, Doug, 2026-11-19: "Your headings are smaller and different font than the links and the
    // links are blue which maybe isn't right?... I like subtlety in design and thoughtful choices about saliency,
    // accent, comfort on the eyes" — the headings in the text's own voice at its size, bold in the theme's slate,
    // and every row in ink: a list that is all links says nothing by colouring each one. Chosen from the sketch's
    // form d, "one row, headed", the same day.
    // THE VOICE IS SAID ON THE ANCHOR, Doug, 2026-11-19: "Why do the links on the table look so bad?" — the row's
    // anchor stands OUTSIDE its paragraph, so the paragraph-first rules inked the words while the anchor kept the
    // links' blue underline under them. The title draws its own words now, so the ::before label is struck.
    // THE PARTS FOLD, Doug, 2026-12-05: "they start collapsed and when you click on another one, it is more like a
    // chapter transition... I always think of the way The Once and Future King had four parts and each one had a
    // little tiny cover." A fold is the part's title and is pressed; a shut part keeps its title and nothing else,
    // so what a reader sees of a shut part is the little cover's spine. Its rows indent under it and lose the
    // table's weight, on the same day's "less bold and more indent" — the part's name carries the weight now, and
    // only one of them is ever shown, so nothing else needs to.
    override style = selection.nav`
        .pa-table-of-contents .pd-paragraph { margin-block: calc(${({ theme }) => theme.space} / 4); }
        .pa-table-of-contents .pd-heading { font-size: 1em; font-weight: bold; color: ${({ theme }) => theme.slate}; margin-block: ${({ theme }) => theme.space} calc(${({ theme }) => theme.space} / 4); }
        .pa-table-of-contents .pd-section > .pd-heading { margin-block-start: 0; }
        .pa-table-of-contents a.pa-reference { color: ${({ theme }) => theme.ink}; text-decoration-line: none; }
        .pa-table-of-contents .pa-content { color: ${({ theme }) => theme.ink}; }
        .pa-folded .pd-section { margin-block: 0 calc(${({ theme }) => theme.space} / 2); }
        .pa-folded .pd-fold { display: block; width: 100%; padding: .2rem 0; border: 0; background: none; text-align: start; cursor: pointer; font-family: ${({ theme }) => theme.font}; font-size: 1em; font-weight: bold; color: ${({ theme }) => theme.slate}; }
        .pa-folded .pd-section.pa-open .pd-fold { color: ${({ theme }) => theme.ink}; }
        .pa-folded .pd-section:not(.pa-open) > :not(:first-child) { display: none; }
        .pa-folded .pd-section > :not(:first-child) { margin-inline-start: 1.1rem; font-weight: normal; }
        .pa-folded .pd-section > :nth-child(2) { margin-block: calc(${({ theme }) => theme.space} / 4) calc(${({ theme }) => theme.space} / 2); color: color-mix(in srgb, ${({ theme }) => theme.ink} 62%, ${({ theme }) => theme.paper}); font-size: .92em; }
    `;
}

export class $LibraryTable extends $Table {
    override style = selection(this.style)`
        .pa-table { column-gap: 0; row-gap: 0; grid-auto-columns: minmax(min-content, auto); font-size: calc(0.85 * ${({ theme }) => theme.size}); line-height: 1.5; }
        .pa-table .pd-paragraph { margin-block: 0; }
        .pa-table .pa-col { padding: calc(${({ theme }) => theme.space} / 3) calc(0.75 * ${({ theme }) => theme.space}) calc(${({ theme }) => theme.space} / 3) 0; border-block-start: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 15%, ${({ theme }) => theme.paper}); }
        .pa-table .pa-row-start-1 .pa-col { border-block-start: none; font-weight: bold; border-block-end: 2px solid color-mix(in srgb, ${({ theme }) => theme.ink} 35%, ${({ theme }) => theme.paper}); }
        .pa-table .pd-sentence:last-of-type .pa-col { border-block-end: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 15%, ${({ theme }) => theme.paper}); }
    `;
}

export const Cover = $($LibraryCover);
export const Synopsis = $($LibrarySynopsis);
export const TableOfContents = $($LibraryTableOfContents);
export const Table = $($LibraryTable);
export const FrontName = $($FrontName);
export const FrontLine = $($FrontLine);
export const FrontAuthor = $($FrontAuthor);
export const FrontTagline = $($FrontTagline);
export const FrontImprint = $($FrontImprint);
export const Tagline = $($Tagline);
export const Subtitle = $($Subtitle);
export const TitleLine = $($TitleLine);
const frontName = FrontName;
const frontLine = FrontLine;
const frontAuthor = FrontAuthor;
const frontTagline = FrontTagline;
const frontImprint = FrontImprint;
export const Front = $($Front);
export const Navigation = $($Navigation);
const navigation = Navigation;
export const Navigated = $($Navigated);
