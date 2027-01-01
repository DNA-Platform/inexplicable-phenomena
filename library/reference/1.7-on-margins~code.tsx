import { ElementType, Fragment, KeyboardEvent, MouseEvent, ReactElement, ReactNode } from 'react';
import { $, $Atom, $check } from '@dna-platform/chemistry';
import { $Annotation, $Append, $Chapter, $Figure, $Format, $Heading, $Paragraph, $Section, $Summary, $Title, $Word, $Writing, AnnotationSpecification, html, identifier, specify } from '@dna-platform/public';
import { chapterPlace } from './1-on-chapters~code.tsx';
import { fileName } from './2.4.1-on-appendices~code.tsx';
import { $Listing } from './2.4.4-on-listings~code.tsx';
import { BookmarkInteractive as bookmarkInteractive, CanonicalInteractive as canonicalInteractive, FiguresFoldInteractive as figuresFoldInteractive, FoldInteractive as foldInteractive, NotesInteractive as notesInteractive, ReadingInteractive as readingInteractive, RedoInteractive as redoInteractive, ResetInteractive as resetInteractive, SummaryInteractive as summaryInteractive, UndoInteractive as undoInteractive } from './3.3-on-interactives~code.tsx';
import type { $Book } from './2-on-books~code.tsx';
import { interaction, interactions, rangeOf, SummaryInteraction as summaryInteraction, textsOf, trail } from './1.8-on-interactions~code.tsx';

export class $Notes extends $Atom {
    notes = '';
    shown = true;
    expanded = '';
    get open(): string[] {
        try {
            return JSON.parse(this.expanded || '[]');
        } catch {
            return [];
        }
    }
    get all(): Record<string, string> {
        try {
            return JSON.parse(this.notes || '{}');
        } catch {
            return {};
        }
    }

    of(place: string): string {
        return this.all[place] ?? '';
    }

    write(place: string, text: string): void {
        const all = this.all;
        if (text.trim() === '') delete all[place];
        else all[place] = text;
        this.notes = JSON.stringify(all);
    }

    expands(place: string): boolean {
        return this.shown && this.open.includes(place);
    }

    expand(place: string, expanded: boolean): void {
        const open = this.open.filter(openPlace => openPlace !== place);
        this.expanded = JSON.stringify(expanded ? [...open, place] : open);
    }
}

export const notes = new $Notes();

export const phone = '(max-width: 40rem) and (hover: none)';

const touched = (): boolean => matchMedia('(hover: none)').matches;

const focus = (note: HTMLTextAreaElement | null): void => note?.focus({ preventScroll: !touched() });

export class $Margin extends $Format {
    specification = new MarginSpecification();
    $place = '';
    $interactives: ElementType | undefined = undefined;
    $beneath: string[] = [];
    bands = '';
    holding = false;
    interactive = false;
    protected draft?: string;
    get noted(): string { return notes.of(this.$place); }
    get noting(): boolean { return notes.expands(this.$place); }
    get writing(): $Writing | undefined { return this.parent instanceof $Writing ? this.parent : undefined; }
    get aside(): boolean { return this.writing === undefined || this.writing.parent instanceof $Annotation; }
    get summarizes(): boolean { return this.writing?.is($Summary) === true; }
    get folded(): boolean { return interactions.content(this.$place, 'fold') !== undefined; }
    get bookmarked(): boolean { return interactions.content(this.$place, 'bookmark') !== undefined; }
    get inUse(): boolean { return this.folded || this.noting || this.noted !== ''; }
    get highlighted(): [number, number] | undefined {
        const range = interactions.content(this.$place, 'highlight')?.split(' ').map(Number);
        return range === undefined ? undefined : [range[0], range[1]];
    }
    get interactives(): ElementType {
        const writing = this.writing;
        if (this.$interactives !== undefined) return this.$interactives;
        if (writing instanceof $Title) return titleInteractives;
        if (writing instanceof $Heading) return headingInteractives;
        if (writing instanceof $Figure) return figureInteractives;
        return paragraphInteractives;
    }
    override get book(): $Book | undefined { return super.book as $Book | undefined; }

    override note(): ReactNode {
        const Interactives = this.interactives;
        return (
            <>
                {this.bands === '' ? null : (
                    <span className="pd-bands">
                        {(JSON.parse(this.bands) as number[][]).map(([left, top, width, height], at) => (
                            <span
                                key={at}
                                style={{ left, top, width, height }}
                            />
                        ))}
                    </span>
                )}
                {notes.shown && this.noting ? (
                    <textarea
                        className="pd-note"
                        aria-label={`the note on ${this.$place}`}
                        defaultValue={this.noted}
                        ref={focus}
                        onFocus={event => this.room(event.currentTarget)}
                        onClick={event => event.preventDefault()}
                        onChange={event => this.change(event.currentTarget)}
                        onBlur={event => this.wrote(event.currentTarget.value)}
                        onKeyDown={event => this.key(event)}
                    />
                ) : null}
                <Interactives margin={this} />
            </>
        );
    }

    canonical(): ReactNode {
        const CanonicalInteractive = $(canonicalInteractive);
        return (
            <CanonicalInteractive
                pressed={this.noting}
                state={this.noted === '' ? '' : 'written'}
                label={`a note on ${this.$place}`}
                tip={this.noting ? 'Close the note' : this.noted === '' ? 'Write a note' : 'Open the note'}
                press={event => this.press(event)}
            />
        );
    }

    arrange(element: HTMLElement | null): void {
        this.interactive = element !== null && !matchMedia(phone).matches && (this.interactive || this.inUse || element.checkVisibility({ visibilityProperty: true }));
        if (element !== null) this.measure(element);
    }

    measure(element: Element): void {
        if (!(this.writing instanceof $Paragraph) || this.aside || element.getClientRects().length === 0) return;
        const box = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        const bands = this.band(element, box.top + Number.parseFloat(style.paddingTop), box, Number.parseFloat(style.lineHeight));
        if (bands !== this.bands) this.bands = bands;
    }

    band(element: Element, first: number, box: DOMRect, line: number): string {
        const range = this.highlighted;
        const kept = range === undefined ? undefined : rangeOf(element, range[0], range[1]);
        if (kept === undefined) return '';
        const whole = new Range();
        whole.setStart(kept.startContainer, kept.startOffset);
        whole.setEnd(kept.endContainer, kept.endOffset);
        const lines = new Map<number, [number, number, number]>();
        for (const text of textsOf(element)) {
            if (!whole.intersectsNode(text)) continue;
            const piece = new Range();
            piece.selectNodeContents(text);
            if (text === kept.startContainer) piece.setStart(text, kept.startOffset);
            if (text === kept.endContainer) piece.setEnd(text, kept.endOffset);
            for (const rect of piece.getClientRects()) {
                if (rect.width === 0) continue;
                const middle = Math.round(rect.top + rect.height / 2);
                const at = [...lines.keys()].find(lineMiddle => Math.abs(lineMiddle - middle) < line / 2) ?? middle;
                const now = lines.get(at);
                lines.set(at, now === undefined ? [rect.left, rect.right, rect.top + rect.height / 2] : [Math.min(now[0], rect.left), Math.max(now[1], rect.right), now[2]]);
            }
        }
        const snap = (value: number): number => Math.round(value * devicePixelRatio) / devicePixelRatio;
        const measure = document.createElement('canvas').getContext('2d');
        if (measure !== null) measure.font = getComputedStyle(element).font;
        const space = measure?.measureText(' ').width ?? 0;
        const ordered = [...lines.values()].sort((a, b) => a[2] - b[2]);
        return JSON.stringify(ordered.map(([left, wide, middle], at) => {
            const right = at < ordered.length - 1 ? wide + space : wide;
            const edge = first + Math.round((middle - first - line / 2) / line) * line;
            const top = snap(edge);
            const start = snap(left);
            const bottom = snap(edge + line);
            return [start - box.left, top - box.top, snap(right) - start, bottom - top];
        }));
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-margin');
        if (notes.shown && this.noted !== '') writing.classes.add(this, 'pa-noted');
        if (interactions.plain && writing instanceof $Paragraph) writing.classes.add(this, 'pa-paused');
        const places = trail.places;
        if (places !== undefined && writing instanceof $Paragraph && !this.aside && !places.includes(this.$place)) writing.classes.add(this, 'pa-off-trace');
        if (writing.id.value === undefined) writing.id.set(this, identifier.slug(this.$place));
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
        writing.id.revert(this);
        super.erase(writing);
    }

    press(event: MouseEvent<HTMLElement>): void {
        event.preventDefault();
        const noting = this.noting;
        if (noting && this.draft !== undefined) this.wrote(this.draft);
        if (!notes.shown) notes.shown = true;
        notes.expand(this.$place, !noting);
    }

    room(note: HTMLTextAreaElement): void {
        if (touched()) return;
        const { top, bottom } = note.getBoundingClientRect();
        if (top < 0 || bottom > innerHeight) note.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    change(note: HTMLTextAreaElement): void {
        this.draft = note.value;
        this.room(note);
    }

    wrote(text: string): void {
        notes.write(this.$place, text);
        this.draft = undefined;
        this.book?.relocate();
    }

    key(event: KeyboardEvent<HTMLTextAreaElement>): void {
        if (event.key !== 'Escape') return;
        event.currentTarget.blur();
        notes.expand(this.$place, false);
    }

    apply(): void {
        const writing = this.writing;
        if (writing === undefined) return;
        const SummaryInteraction = $(summaryInteraction);
        const said = matchMedia(phone).matches ? [] : interactions.of(this.$place).map(([kind, content]) => interaction(kind, content)).filter((given): given is ReactElement => given !== undefined);
        writing.$is = this.holding ? [...said, <SummaryInteraction />] : said;
        this.arrange(document.getElementById(String(writing.id.value ?? '')));
    }

    hold(held: boolean): void {
        if (held === this.holding) return;
        this.holding = held;
        this.apply();
    }

    highlight(start?: number, end?: number): void {
        if (start === undefined || end === undefined || end <= start) interactions.unsay(this.$place, 'highlight');
        else interactions.say(this.$place, 'highlight', `${start} ${end}`);
        this.apply();
    }
}

export class MarginSpecification extends AnnotationSpecification {
    @specify('a margin is an annotation on a title, a heading, a paragraph or a figure')
    $isOnAWriting(writing: $Writing): void {
        $check(writing instanceof $Title || writing instanceof $Heading || writing instanceof $Paragraph || writing instanceof $Figure,
            'a margin is an annotation on a title, a heading, a paragraph or a figure, and this is none of them');
    }

    @specify('a margin has its place')
    $hasItsPlace(writing: $Writing): void {
        $check(writing.annotations.find($Margin).every(margin => margin.$place !== ''),
            'a margin has its place, and this one has none');
    }
}

export class $Interactives extends $Word {
    $margin: $Margin | undefined = undefined;

    override write(): ReactNode {
        const margin = this.$margin;
        if (margin === undefined) return null;
        return this.cells(margin);
    }

    cells(margin: $Margin): ReactNode[] {
        return [this.note(margin), this.notes()];
    }

    notes(): ReactNode {
        const NotesInteractive = $(notesInteractive);
        return (
            <NotesInteractive
                key="notes"
                pressed={notes.shown}
                label={notes.shown ? 'Hide the notes' : 'Show the notes'}
                press={() => { notes.shown = !notes.shown; }}
            />
        );
    }

    note(margin: $Margin): ReactNode {
        return (
            <Fragment key="note">
                {margin.canonical()}
            </Fragment>
        );
    }

    reading(margin: $Margin): ReactNode {
        const ReadingInteractive = $(readingInteractive);
        const plain = interactions.plain;
        return (
            <ReadingInteractive
                key="reading"
                pressed={!plain}
                label={plain ? 'Turn paragraph interactions on' : 'Turn paragraph interactions off'}
                press={() => margin.book?.read()}
            />
        );
    }

    summary(margin: $Margin): ReactNode {
        if (!margin.summarizes) return null;
        const SummaryInteractive = $(summaryInteractive);
        return (
            <SummaryInteractive
                key="summary"
                pressed={margin.holding}
                label="Hold for summary"
                tip={margin.holding ? 'Let go to read it all' : 'Hold for the summary'}
                hold={(held: boolean) => margin.hold(held)}
            />
        );
    }

    bookmark(margin: $Margin): ReactNode {
        const BookmarkInteractive = $(bookmarkInteractive);
        return (
            <BookmarkInteractive
                key="bookmark"
                pressed={margin.bookmarked}
                label="Bookmark"
                tip={margin.bookmarked ? 'Take the bookmark away' : 'Bookmark this figure'}
                press={() => margin.book?.bookmarkAt(margin)}
            />
        );
    }

    fold(margin: $Margin): ReactNode {
        const FoldInteractive = $(foldInteractive);
        return (
            <FoldInteractive
                key="fold"
                pressed={margin.folded}
                label={margin.folded ? 'Unfold' : 'Fold'}
                tip={margin.folded ? 'Unfold' : margin.writing instanceof $Figure ? 'Fold this figure and its paragraphs' : 'Fold this section'}
                press={() => margin.book?.fold(margin)}
            />
        );
    }

    figuresFold(margin: $Margin): ReactNode {
        const beneath = margin.$beneath;
        if (beneath.length === 0) return null;
        const FiguresFoldInteractive = $(figuresFoldInteractive);
        const folded = beneath.every(place => interactions.content(place, 'fold') !== undefined);
        return (
            <FiguresFoldInteractive
                key="figures"
                pressed={folded}
                label={folded ? 'Unfold every figure beneath' : 'Fold every figure beneath'}
                press={() => margin.book?.foldFigures(margin)}
            />
        );
    }

    turns(margin: $Margin): ReactNode {
        const UndoInteractive = $(undoInteractive);
        const RedoInteractive = $(redoInteractive);
        const wraps = interactions.wraps;
        return (
            <span
                key="turns"
                className="pd-turns"
            >
                <UndoInteractive
                    label="Undo"
                    tip={wraps.back ? 'Undo, back round to all of them' : 'Undo'}
                    press={() => margin.book?.undo()}
                />
                <RedoInteractive
                    label="Redo"
                    tip={wraps.next ? 'Redo, back round to none of them' : 'Redo'}
                    press={() => margin.book?.redo()}
                />
            </span>
        );
    }

    reset(margin: $Margin): ReactNode {
        const ResetInteractive = $(resetInteractive);
        const stage = interactions.stage;
        return (
            <ResetInteractive
                key="reset"
                state={['this', 'all', 'as-it-was'][stage]}
                label={['Reset this', 'Reset all', 'As it was'][stage]}
                press={() => margin.book?.reset(margin)}
            />
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-interactives');
    }
}

export class $WritingInteractives extends $Interactives {
    override write(): ReactNode {
        return this.$margin?.interactive === true ? super.write() : null;
    }
}

export class $ParagraphInteractives extends $WritingInteractives {
    override cells(margin: $Margin): ReactNode[] {
        if (interactions.plain) return [this.note(margin), this.reading(margin), this.notes()];
        return [this.note(margin), this.reading(margin), this.notes(), this.summary(margin), this.turns(margin), this.reset(margin)];
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-paragraph-interactives');
    }
}

export class $FigureInteractives extends $WritingInteractives {
    override cells(margin: $Margin): ReactNode[] {
        if (margin.folded) return [this.fold(margin), this.bookmark(margin), margin.noted === '' ? null : this.note(margin)];
        return [this.fold(margin), this.bookmark(margin), this.note(margin), this.notes(), this.turns(margin), this.reset(margin)];
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-figure-interactives');
    }
}

export class $HeadingInteractives extends $WritingInteractives {
    override cells(margin: $Margin): ReactNode[] {
        return [this.note(margin), this.notes(), this.fold(margin), this.figuresFold(margin), this.turns(margin), this.reset(margin)];
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-heading-interactives');
    }
}

export class $TitleInteractives extends $WritingInteractives {
    override cells(margin: $Margin): ReactNode[] {
        return [this.note(margin), this.notes(), this.figuresFold(margin), this.turns(margin), this.reset(margin)];
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-title-interactives');
    }
}

export class $NavigatorInteractives extends $Interactives {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-navigator-interactives');
    }
}

export class $IllustratorInteractives extends $Interactives {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-illustrator-interactives');
    }
}


export function margins(chapter: $Chapter, author: $Writing): void {
    const place = chapterPlace(chapter);
    const order = writings(chapter);
    const places = order.map((writing, index) => {
        const words = (writing instanceof $Title ? writing.name : writing instanceof $Figure ? fileName(writing) : html.copy(writing.text)).trim().split(/\s+/u).slice(0, 6).join(' ');
        return `${place} / ${index + 1} ${words}`;
    });
    for (const [index, writing] of order.entries())
        withMargin(writing, places[index], author, undefined, placesBeneath(writing, order, places));
}

export function withMargin(writing: $Writing, place: string, author: $Writing, interactives?: ElementType, beneath: string[] = []): void {
    if (writing.annotations.find($Margin).length > 0) return;
    const Margin = $(margin);
    writing.annotations.append(author,
        <Margin
            place={place}
            interactives={interactives}
            beneath={beneath}
        />
    );
}

function placesBeneath(writing: $Writing, order: $Writing[], places: string[]): string[] {
    const scope = writing instanceof $Title ? order : writing instanceof $Heading && writing.parent instanceof $Section ? writings(writing.parent) : [];
    return scope.filter(scoped => scoped instanceof $Figure).map(figure => places[order.indexOf(figure)]);
}

export function writings(of: $Writing): $Writing[] {
    return [...of.text].flatMap(chemical => {
        if (chemical instanceof $Listing) return [];
        if (chemical instanceof $Title || chemical instanceof $Heading || chemical instanceof $Paragraph || chemical instanceof $Figure) return [chemical];
        if (chemical instanceof $Section) return writings(chemical);
        return [];
    });
}

export const Margin = $($Margin);
export const Interactives = $($Interactives);
export const ParagraphInteractives = $($ParagraphInteractives);
export const FigureInteractives = $($FigureInteractives);
export const HeadingInteractives = $($HeadingInteractives);
export const TitleInteractives = $($TitleInteractives);
export const NavigatorInteractives = $($NavigatorInteractives);
export const IllustratorInteractives = $($IllustratorInteractives);

const margin = Margin;
const paragraphInteractives = ParagraphInteractives;
const figureInteractives = FigureInteractives;
const headingInteractives = HeadingInteractives;
const titleInteractives = TitleInteractives;
