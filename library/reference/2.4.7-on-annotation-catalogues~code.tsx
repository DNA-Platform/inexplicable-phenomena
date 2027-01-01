import { Fragment, ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Chapter, $Heading, $Paragraph, $Section, $Writing, html } from '@dna-platform/public';
import { $Margin, notes } from './1.7-on-margins~code.tsx';
import { interactions, rangeOf, textsOf } from './1.8-on-interactions~code.tsx';
import { ArrowInteractive as arrowInteractive, Interactive as interactive, RemoveInteractive as removeInteractive, SwapInteractive as swapInteractive } from './3.3-on-interactives~code.tsx';
import { Label as label } from './1.5-on-running-heads~code.tsx';
import type { $Book } from './2-on-books~code.tsx';
import type { $ContentCatalogue } from './2.4.2-on-content-catalogues~code.tsx';

export type Entry = { margin: $Margin; kind: string; text: string; group: string; figure?: string };

export class $AnnotationCatalogue extends $Paragraph {
    here = -1;
    protected _held = false;
    get navigator(): $ContentCatalogue | undefined { return this.parent as $ContentCatalogue | undefined; }
    get entries(): Entry[] {
        const book = this.book as $Book | undefined;
        const entries: Entry[] = [];
        for (const margin of book?.margins ?? []) {
            const writing = margin.writing;
            if (writing === undefined) continue;
            const kept = interactions.of(margin.$place);
            const noted = notes.of(margin.$place).trim();
            if (kept.length === 0 && noted === '') continue;
            const words = html.copy(writing.text).replace(/\s+/gu, ' ').trim();
            const chapter = titleOf(writing);
            const group = sectionOf(writing) || chapter;
            for (const [kind, content] of kept) {
                if (kind === 'highlight') {
                    const [start, end] = content.split(' ').map(Number);
                    entries.push({ margin, kind, text: wholeWords(shown(writing) ?? words, start, end) || words, group });
                }
                if (kind === 'bookmark') {
                    const { number = 0 } = writing as unknown as { number?: number };
                    entries.push({ margin, kind, text: shortName(writing) || words, group: chapter, figure: number > 0 ? `Figure ${number}` : undefined });
                }
            }
            if (noted !== '') entries.push({ margin, kind: 'note', text: noted, group });
        }
        return [...entries.filter(entry => entry.kind === 'bookmark'), ...entries.filter(entry => entry.kind !== 'bookmark')];
    }

    override write(): ReactNode {
        const entries = this.entries;
        if (entries.length === 0) return null;
        const closed = this.navigator?.closed ?? [];
        const swapped = this.navigator?.swapped ?? false;
        const Interactive = $(interactive);
        const ArrowInteractive = $(arrowInteractive);
        const RemoveInteractive = $(removeInteractive);
        const SwapInteractive = $(swapInteractive);
        const Label = $(label);
        return (
            <>
                <span className="pd-catalogue-head">
                    <Label>
                        annotations
                    </Label>
                    <span className="pd-turns">
                        <ArrowInteractive
                            state="left"
                            label="The annotation before"
                            press={() => this.step(-1)}
                        />
                        <ArrowInteractive
                            state="right"
                            label="The next annotation"
                            press={() => this.step(1)}
                        />
                    </span>
                    <SwapInteractive
                        label={swapped ? 'Move the annotations down' : 'Move the annotations up'}
                        state={swapped ? 'down' : 'up'}
                        press={() => this.navigator?.swap()}
                    />
                </span>
                {entries.map((entry, at) => (
                    <Fragment key={`${entry.margin.$place} ${entry.kind}`}>
                        {entry.group !== entries[at - 1]?.group ? (
                            <span className="pd-catalogue-group">
                                <Interactive
                                    label={closed.includes(entry.group) ? `Open ${entry.group}` : `Close ${entry.group}`}
                                    state={closed.includes(entry.group) ? 'closed' : 'open'}
                                    press={() => this.navigator?.fold(entry.group)}
                                >
                                    {entry.group}
                                </Interactive>
                            </span>
                        ) : null}
                        {closed.includes(entry.group) ? null : (
                            <span className={`pd-catalogue-entry pd-catalogue-${entry.kind}${at === this.here ? ' pa-here' : ''}`}>
                                <RemoveInteractive
                                    state={entry.kind}
                                    label={`Delete this ${entry.kind}`}
                                    press={() => this.remove(entry)}
                                />
                                <Interactive
                                    label={entry.text}
                                    press={() => this.visit(at)}
                                >
                                    {entry.text}
                                </Interactive>
                                {entry.figure === undefined ? null : (
                                    <span className="pd-catalogue-figure">
                                        {entry.figure}
                                    </span>
                                )}
                            </span>
                        )}
                    </Fragment>
                ))}
            </>
        );
    }

    visit(at: number): void {
        const entry = this.entries[at];
        if (entry === undefined) return;
        this.here = at;
        this._held = true;
        this.navigator?.fold(entry.group, false);
        (this.book as $Book | undefined)?.visit(entry.margin, entry.kind);
    }

    step(by: number): void {
        const at = this.turn(by);
        if (at >= 0) this.visit(at);
    }

    turn(by: number): number {
        const entries = this.entries;
        const count = entries.length;
        if (count === 0) return -1;
        if (this.here >= 0 && this.here < count) return (this.here + by + count) % count;
        const line = innerHeight * .4;
        const tops = entries.map(entry => boxOf(entry)?.top);
        if (by > 0) {
            const below = tops.findIndex(top => top !== undefined && top > line);
            return below === -1 ? 0 : below;
        }
        for (let at = count - 1; at >= 0; at -= 1) if (tops[at] !== undefined && (tops[at] ?? 0) <= line) return at;
        return count - 1;
    }

    locate(): void {
        if (!this._held) {
            const line = innerHeight * .4;
            let found = -1;
            let nearest = Infinity;
            this.entries.forEach((entry, at) => {
                const box = boxOf(entry);
                if (box === undefined || box.bottom < 0 || box.top > innerHeight) return;
                const far = Math.abs(box.top - line);
                if (far < nearest) {
                    nearest = far;
                    found = at;
                }
            });
            if (found !== this.here) this.here = found;
        }
    }

    release(): void {
        this._held = false;
    }

    remove(entry: Entry): void {
        const book = this.book as $Book | undefined;
        if (entry.kind === 'highlight') entry.margin.highlight();
        if (entry.kind === 'bookmark') book?.bookmarkAt(entry.margin);
        if (entry.kind === 'note') {
            notes.write(entry.margin.$place, '');
            notes.expand(entry.margin.$place, false);
        }
        book?.relocate();
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-annotation-catalogue');
    }
}

function boxOf(entry: Entry): DOMRect | undefined {
    const element = document.getElementById(String(entry.margin.writing?.id.value ?? ''));
    if (element === null) return undefined;
    const folded = interactions.content(entry.margin.$place, 'fold');
    if (!element.checkVisibility({ visibilityProperty: true }) && folded !== undefined && folded !== '') {
        const figure = (entry.margin.book as $Book | undefined)?.margins.find(one => one.$place === folded)?.writing;
        return figure === undefined ? undefined : document.getElementById(String(figure.id.value ?? ''))?.getBoundingClientRect();
    }
    if (!element.checkVisibility({ visibilityProperty: true })) return undefined;
    if (entry.kind === 'highlight') {
        const range = entry.margin.highlighted;
        const kept = range === undefined ? undefined : rangeOf(element, range[0], range[1]);
        if (kept !== undefined) {
            const measured = document.createRange();
            measured.setStart(kept.startContainer, kept.startOffset);
            measured.setEnd(kept.endContainer, kept.endOffset);
            return measured.getBoundingClientRect();
        }
    }
    if (entry.kind === 'note') return element.querySelector(':scope > textarea.pd-note')?.getBoundingClientRect() ?? element.getBoundingClientRect();
    return element.getBoundingClientRect();
}

function shown(writing: $Writing): string | undefined {
    const element = document.getElementById(String(writing.id.value ?? ''));
    return element === null ? undefined : textsOf(element).map(text => text.data).join('');
}

function shortName(writing: $Writing): string {
    const { $name = '' } = writing as unknown as { $name?: string };
    return $name || sectionOf(writing) || titleOf(writing);
}

function titleOf(writing: $Writing): string {
    return writing.chapter?.title?.name ?? '';
}

function sectionOf(writing: $Writing): string {
    let one = writing;
    while (one.parent instanceof $Writing && one.parent !== one && !(one instanceof $Chapter)) {
        one = one.parent;
        if (one instanceof $Section) {
            const heading = one.text.find($Heading)[0];
            return heading === undefined ? '' : heading.name.replace(/\s+/gu, ' ').trim();
        }
    }
    return '';
}

function wholeWords(words: string, start: number, end: number): string {
    let from = Math.max(0, start);
    let to = Math.min(words.length, end);
    while (from > 0 && !/\s/u.test(words[from - 1])) from -= 1;
    while (to < words.length && !/\s/u.test(words[to])) to += 1;
    return words.slice(from, to).replace(/\s+/gu, ' ').trim();
}

export const AnnotationCatalogue = $($AnnotationCatalogue);
