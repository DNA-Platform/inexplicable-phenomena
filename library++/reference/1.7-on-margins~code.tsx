import { KeyboardEvent, MouseEvent, ReactElement, ReactNode } from 'react';
import { $, $Atom, $check } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Figure, $Format, $Heading, $Paragraph, $Section, $Summary, $Title, $Writing, AnnotationSpecification, html, identifier, specify } from '@dna-platform/public';
import { $Listing } from './2.4.4-on-listings~code.tsx';
import { BookmarkInteractive as bookmarkInteractive, CanonicalInteractive as canonicalInteractive, FoldInteractive as foldInteractive, ReadingInteractive as readingInteractive, RedoInteractive as redoInteractive, ResetInteractive as resetInteractive, SummaryInteractive as summaryInteractive, UndoInteractive as undoInteractive } from './3.4-on-interactives~code.tsx';
import type { $Book } from './2-on-books~code.tsx';
import { interaction, interactions, SummaryInteraction as summaryInteraction } from './1.8-on-interactions~code.tsx';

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
    protected draft?: string;
    protected _held = false;
    get noted(): string { return notes.of(this.$place); }
    get noting(): boolean { return notes.expands(this.$place); }
    get writing(): $Writing | undefined { return this.parent instanceof $Writing ? this.parent : undefined; }
    get summarizes(): boolean { return this.writing?.is($Summary) === true; }
    get highlighted(): [number, number] | undefined {
        const range = interactions.content(this.$place, 'highlight')?.split(' ').map(Number);
        return range === undefined ? undefined : [range[0], range[1]];
    }

    override note(): ReactNode {
        const noted = this.noted;
        const CanonicalInteractive = $(canonicalInteractive);
        return (
            <>
                {notes.shown ? (
                    <CanonicalInteractive
                        pressed={this.noting}
                        label={`a note on ${this.$place}`}
                        press={event => this.press(event)}
                    />
                ) : null}
                {notes.shown && this.noting ? (
                    <textarea
                        className="pd-note"
                        aria-label={`the note on ${this.$place}`}
                        defaultValue={noted}
                        autoFocus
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

    interactives(): ReactNode {
        const writing = this.writing;
        const book = this.book as $Book | undefined;
        if (writing === undefined || book === undefined || writing.parent instanceof $Annotation) return null;
        const ReadingInteractive = $(readingInteractive);
        const SummaryInteractive = $(summaryInteractive);
        const FoldInteractive = $(foldInteractive);
        const BookmarkInteractive = $(bookmarkInteractive);
        const ResetInteractive = $(resetInteractive);
        const UndoInteractive = $(undoInteractive);
        const RedoInteractive = $(redoInteractive);
        const plain = interactions.plain;
        const paragraph = writing instanceof $Paragraph;
        if (plain && !paragraph) return null;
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
            </span>
        );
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

    wrote(text: string): void {
        notes.write(this.$place, text);
        this.draft = undefined;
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
