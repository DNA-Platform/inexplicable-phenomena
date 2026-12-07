import { ElementType, ReactNode } from 'react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Cover, $Format, $Paragraph, $Synopsis, $Table, $TableOfContents, $Title, $Word, $Writing, AnnotationSpecification, Means as means, Next as nextWord, Previous as previousWord, Reference as reference, Self as selfReference, Word as word, html, specify } from '@dna-platform/public';
import { signatureOf } from '../identity/.subject/1-the-signature~code.tsx';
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

export class $TitleLine extends $Annotation {
    specification = new TitleLineSpecification();
    get line(): string { return html.copy(this.text).trim(); }
}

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
    $start: $Chapter | undefined = undefined;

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
        const set = book.title === undefined ? [] : lines(book.title);
        const name = set.length === 0
            ? book.title?.name
            : set.map((one, at) => {
                const Line = $(frontLine);
                return <Line key={at}>{one.line}</Line>;
            });
        const address = this.$start?.mention?.identifier;
        return (
            <>
                <a
                    className="pd-board"
                    href={address}
                    tabIndex={-1}
                    aria-hidden="true"
                />
                <Name>
                    <Reference>{address}</Reference>
                    {name}
                </Name>
                <Author>
                    <Reference>{book.author?.means?.identifier}</Reference>
                    {signatureOf(book.author) ?? book.author?.name}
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

export class $Navigation extends $Paragraph {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-navigation');
    }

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

    override style = selection.nav`
        .pa-table-of-contents .pd-paragraph { margin-block: calc(${({ theme }) => theme.space} / 4); }
        .pa-table-of-contents .pd-heading { font-size: 1em; margin-block: 0 calc(${({ theme }) => theme.space} / 4); }
        .pa-table-of-contents .pd-section > :not(:first-child) { margin-inline-start: ${({ theme }) => theme.space}; }
        .pa-table-of-contents a.pa-reference { color: ${({ theme }) => theme.ink}; text-decoration-line: none; }
        .pa-table-of-contents .pa-content { color: ${({ theme }) => theme.ink}; }
    `;
}

export class $LibraryTable extends $Table {
    override style = selection(this.style)`
        .pa-table { column-gap: 0; row-gap: 0; grid-auto-columns: minmax(min-content, auto); font-size: calc(0.85 * ${({ theme }) => theme.size}); line-height: 1.5; }
        .pa-table .pd-paragraph { margin-block: 0; }
        .pa-table .pa-col { padding: calc(${({ theme }) => theme.space} / 3) calc(0.75 * ${({ theme }) => theme.space}) calc(${({ theme }) => theme.space} / 3) 0; border-block-start: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 15%, ${({ theme }) => theme.paper}); }
        .pa-table .pa-row-start-1 .pa-col { border-block-start: none; font-weight: normal; border-block-end: 2px solid color-mix(in srgb, ${({ theme }) => theme.ink} 35%, ${({ theme }) => theme.paper}); }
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
