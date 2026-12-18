import { KeyboardEvent, MouseEvent, ReactElement, ReactNode } from 'react';
import { $, $Atom, $check } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Figure, $Format, $Heading, $Paragraph, $Section, $Summary, $Title, $Writing, AnnotationSpecification, html, identifier, specify } from '@dna-platform/public';
import { $Listing } from './2.4.4-on-listings~code.tsx';
import { BookmarkInteractive as bookmarkInteractive, CanonicalInteractive as canonicalInteractive, FoldInteractive as foldInteractive, ReadingInteractive as readingInteractive, RedoInteractive as redoInteractive, ResetInteractive as resetInteractive, SummaryInteractive as summaryInteractive, UndoInteractive as undoInteractive } from './3.4-on-interactives~code.tsx';
import type { $Book } from './2-on-books~code.tsx';
import { interaction, interactions, SummaryInteraction as summaryInteraction, textsOf } from './1.8-on-interactions~code.tsx';

export class $Notes extends $Atom {
    notes = '';
    shown = false;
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
        const open = this.open.filter(one => one !== place);
        this.expanded = JSON.stringify(expanded ? [...open, place] : open);
    }
}

export const notes = new $Notes();

export class $Margin extends $Format {
    specification = new MarginSpecification();
    $place = '';
    fitsAtTheEnd = true;
    lastLine = 0;
    cell = 24;
    protected draft?: string;
    protected _held = false;
    get noted(): string { return notes.of(this.$place); }
    get noting(): boolean { return notes.expands(this.$place); }
    get writing(): $Writing | undefined { return this.parent instanceof $Writing ? this.parent : undefined; }
    get aside(): boolean { return this.writing === undefined || this.writing.parent instanceof $Annotation; }
    get summarizes(): boolean { return this.writing?.is($Summary) === true; }
    get folded(): boolean { return interactions.content(this.$place, 'fold') !== undefined; }
    get highlighted(): [number, number] | undefined {
        const range = interactions.content(this.$place, 'highlight')?.split(' ').map(Number);
        return range === undefined ? undefined : [range[0], range[1]];
    }
    get cells(): number {
        const writing = this.writing;
        if (this.aside) return 0;
        const paragraph = writing instanceof $Paragraph;
        if (interactions.plain && paragraph) return 1;
        return (paragraph ? 1 : 0) + (this.summarizes ? 1 : 0) + (writing instanceof $Figure ? 2 : 0) + 2;
    }
    get canonicalAt(): 'end' | 'margin' | 'list' {
        const writing = this.writing;
        if (this.aside) return 'end';
        if (writing instanceof $Figure) return this.folded && this.cells > 0 ? 'list' : 'margin';
        if (!(writing instanceof $Paragraph) || this.fitsAtTheEnd) return 'end';
        return this.lastLine < this.cells * this.cell ? 'list' : 'margin';
    }

    override note(): ReactNode {
        const noted = this.noted;
        const at = this.canonicalAt;
        const lane = at === 'margin' && this.writing instanceof $Paragraph;
        return (
            <>
                {notes.shown && at !== 'list' && !lane ? this.canonical() : null}
                {notes.shown && lane ? (
                    <span
                        className="pd-canonical-lane"
                        style={{ top: `${this.lastLine}px` }}
                    >
                        {this.canonical()}
                    </span>
                ) : null}
                {notes.shown && this.noting ? (
                    <textarea
                        className="pd-note"
                        aria-label={`the note on ${this.$place}`}
                        defaultValue={noted}
                        autoFocus
                        onFocus={event => this.room(event.currentTarget)}
                        onClick={event => event.preventDefault()}
                        onChange={event => { this.draft = event.currentTarget.value; }}
                        onBlur={event => this.wrote(event.currentTarget.value)}
                        onKeyDown={event => this.key(event)}
                    />
                ) : null}
                {this.interactives()}
            </>
        );
    }

    canonical(): ReactNode {
        const CanonicalInteractive = $(canonicalInteractive);
        return (
            <CanonicalInteractive
                pressed={this.noting}
                label={`a note on ${this.$place}`}
                press={event => this.press(event)}
            />
        );
    }

    interactives(): ReactNode {
        const writing = this.writing;
        const book = this.book as $Book | undefined;
        if (writing === undefined || book === undefined || this.aside) return null;
        const ReadingInteractive = $(readingInteractive);
        const SummaryInteractive = $(summaryInteractive);
        const FoldInteractive = $(foldInteractive);
        const BookmarkInteractive = $(bookmarkInteractive);
        const ResetInteractive = $(resetInteractive);
        const UndoInteractive = $(undoInteractive);
        const RedoInteractive = $(redoInteractive);
        const paragraph = writing instanceof $Paragraph;
        const plain = interactions.plain && paragraph;
        return (
            <span className="pd-interactives">
                {paragraph ? (
                    <ReadingInteractive
                        pressed={!plain}
                        label={plain ? 'Turn paragraph interactions on' : 'Turn paragraph interactions off'}
                        press={() => book.read()}
                    />
                ) : null}
                {plain ? null : (
                    <>
                        {this.summarizes ? (
                            <SummaryInteractive
                                label="Hold for summary"
                                hold={(held: boolean) => this.hold(held)}
                            />
                        ) : null}
                        {writing instanceof $Figure ? (
                            <BookmarkInteractive
                                pressed={interactions.content(this.$place, 'bookmark') !== undefined}
                                label="Bookmark"
                                press={() => book.bookmarkAt(this)}
                            />
                        ) : null}
                        {writing instanceof $Figure || writing instanceof $Heading ? (
                            <FoldInteractive
                                pressed={interactions.content(this.$place, 'fold') !== undefined}
                                label={interactions.content(this.$place, 'fold') !== undefined ? 'Unfold' : 'Fold'}
                                press={() => book.fold(this)}
                            />
                        ) : null}
                        <ResetInteractive
                            label={['Reset this', 'Reset all', 'As it was'][interactions.stage]}
                            press={() => book.reset(this)}
                        />
                        <span className="pd-turns">
                            <UndoInteractive
                                label="Undo"
                                press={() => book.undo()}
                            />
                            <RedoInteractive
                                label="Redo"
                                press={() => book.redo()}
                            />
                        </span>
                    </>
                )}
                {notes.shown && this.canonicalAt === 'list' ? this.canonical() : null}
            </span>
        );
    }

    measure(element: Element): void {
        if (!(this.writing instanceof $Paragraph) || this.aside || element.getClientRects().length === 0) return;
        let last: Text | undefined;
        for (const text of textsOf(element)) if (text.data.trim() !== '') last = text;
        const range = document.createRange();
        if (last !== undefined) {
            const end = last.data.trimEnd().length;
            range.setStart(last, end - 1);
            range.setEnd(last, end);
        }
        const content = last === undefined ? [...element.children].filter(child => !child.matches('.pd-interactives, .pd-canonical-interactive, .pd-canonical-lane, .pd-note, .pd-summary')).pop() : undefined;
        const character = [...(last === undefined ? content?.getClientRects() ?? [] : range.getClientRects())].pop();
        if (character === undefined) return;
        const box = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        const gap = Number.parseFloat(style.columnGap) || 0;
        const fits = box.right - character.right - gap >= Number.parseFloat(style.fontSize) * .4 + 13;
        const line = Math.round(character.top - box.top);
        const cell = element.querySelector(':scope > .pd-interactives > :not(.pd-canonical-interactive)')?.getBoundingClientRect().height;
        if (fits !== this.fitsAtTheEnd) this.fitsAtTheEnd = fits;
        if (line !== this.lastLine) this.lastLine = line;
        if (cell !== undefined && cell > 0 && cell !== this.cell) this.cell = cell;
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-margin');
        if (notes.shown && this.noted !== '') writing.classes.add(this, 'pa-noted');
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
        notes.expand(this.$place, !noting);
    }

    room(note: HTMLTextAreaElement): void {
        const bottom = note.getBoundingClientRect().top + Number.parseFloat(getComputedStyle(note).maxHeight);
        if (bottom > innerHeight) scrollBy({ top: bottom - innerHeight + 16, behavior: 'smooth' });
    }

    wrote(text: string): void {
        notes.write(this.$place, text);
        this.draft = undefined;
        (this.book as $Book | undefined)?.relocate();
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
        const said = interactions.of(this.$place).map(([kind, content]) => interaction(kind, content)).filter((given): given is ReactElement => given !== undefined);
        writing.$is = this._held ? [...said, <SummaryInteraction />] : said;
    }

    hold(held: boolean): void {
        if (held === this._held) return;
        this._held = held;
        this.apply();
    }

    highlight(start?: number, end?: number): void {
        if (start === undefined || end === undefined || end <= start) interactions.unsay(this.$place, 'highlight');
        else interactions.say(this.$place, 'highlight', `${start} ${end}`);
        this.apply();
    }
}

export class MarginSpecification extends AnnotationSpecification {
    @specify('a margin is said of a title, a heading, a paragraph or a figure')
    $saidOfAWriting(writing: $Writing): void {
        $check(writing instanceof $Title || writing instanceof $Heading || writing instanceof $Paragraph || writing instanceof $Figure,
            'a margin is said of a title, a heading, a paragraph or a figure, and this is none of them');
    }

    @specify('a margin knows its place')
    $knowsItsPlace(writing: $Writing): void {
        $check(writing.annotations.find($Margin).every(margin => margin.$place !== ''),
            'a margin knows its place, and this one has none');
    }
}

export class $NotesSwitch extends $Annotation {
    override note(): ReactNode {
        const CanonicalInteractive = $(canonicalInteractive);
        return (
            <span className="pd-notes-switch">
                <CanonicalInteractive
                    pressed={notes.shown}
                    label="the notes"
                    press={event => this.press(event)}
                />
            </span>
        );
    }

    press(event: MouseEvent<HTMLElement>): void {
        event.preventDefault();
        notes.shown = !notes.shown;
    }
}

export function margins(chapter: $Chapter, author: $Writing): void {
    const book = chapter.book?.title?.name ?? '';
    const title = chapter.title?.name ?? '';
    for (const [index, writing] of writings(chapter).entries()) {
        const words = (writing instanceof $Title ? writing.name : writing instanceof $Figure ? `${writing.$identifier}${writing.$type}` : html.copy(writing.text)).trim().split(/\s+/u).slice(0, 6).join(' ');
        withMargin(writing, `${book} / ${title} / ${index + 1} ${words}`, author);
    }
}

export function withMargin(writing: $Writing, place: string, author: $Writing): void {
    if (writing.annotations.find($Margin).length > 0) return;
    const Margin = $(margin);
    writing.annotations.append(author,
        <Margin place={place} />
    );
}

export function withNotesSwitch(writing: $Writing, author: $Writing): void {
    if (writing.annotations.find($NotesSwitch).length > 0) return;
    const NotesSwitch = $(notesSwitch);
    writing.annotations.append(author,
        <NotesSwitch />
    );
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
export const NotesSwitch = $($NotesSwitch);

const margin = Margin;
const notesSwitch = NotesSwitch;
