import { KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { $, $Atom, $check } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Figure, $Format, $Heading, $Paragraph, $Section, $Title, $Writing, AnnotationSpecification, html, specify } from '@dna-platform/public';
import { $Listing } from './2.4.4-on-listings~code.tsx';
import { Square as square } from './3.4-on-squares~code.tsx';

export class $Notes extends $Atom {
    notes = '';
    shown = false;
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
}

export const notes = new $Notes();

export class $Margin extends $Format {
    specification = new MarginSpecification();
    $place = '';
    $noting = false;
    protected draft?: string;
    get noted(): string { return notes.of(this.$place); }

    override note(): ReactNode {
        if (!notes.shown) return null;
        const noted = this.noted;
        const Square = $(square);
        return (
            <>
                <Square
                    pressed={this.$noting}
                    label={`a note on ${this.$place}`}
                    press={event => this.press(event)}
                />
                {this.$noting ? (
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
            </>
        );
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-margin');
        if (notes.shown && this.noted !== '') writing.classes.add(this, 'pa-noted');
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
        super.erase(writing);
    }

    press(event: MouseEvent<HTMLElement>): void {
        event.preventDefault();
        if (this.$noting && this.draft !== undefined) this.wrote(this.draft);
        this.$noting = !this.$noting;
    }

    wrote(text: string): void {
        notes.write(this.$place, text);
        this.draft = undefined;
    }

    key(event: KeyboardEvent<HTMLTextAreaElement>): void {
        if (event.key !== 'Escape') return;
        event.currentTarget.blur();
        this.$noting = false;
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
        const Square = $(square);
        return (
            <span className="pd-notes-switch">
                <Square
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
