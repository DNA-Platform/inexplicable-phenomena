import { Fragment, ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Chapter, $Heading, $Paragraph, $Section, $Writing, html } from '@dna-platform/public';
import { $Margin, notes } from './1.7-on-margins~code.tsx';
import { interactions, rangeOf, textsOf } from './1.8-on-interactions~code.tsx';
import { Interactive as interactive } from './3.4-on-interactives~code.tsx';
import { Label as label } from './1.5-on-running-heads~code.tsx';
import type { $Book } from './2-on-books~code.tsx';

export type Entry = { margin: $Margin; kind: string; text: string; section: string; figure?: string };

export class $AnnotationCatalogue extends $Paragraph {
    here = -1;
    ends = '';
    protected _held = false;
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
            const section = sectionOf(writing);
            for (const [kind, content] of kept) {
                if (kind === 'highlight') {
                    const [start, end] = content.split(' ').map(Number);
                    entries.push({ margin, kind, text: wholeWords(shown(writing) ?? words, start, end) || words, section });
                }
                if (kind === 'bookmark') {
                    const number = Number((writing as unknown as { number?: number }).number ?? 0);
                    entries.push({ margin, kind, text: words, section: '', figure: number > 0 ? `Figure ${number}` : undefined });
                }
            }
            if (noted !== '') entries.push({ margin, kind: 'note', text: noted, section });
        }
        return [...entries.filter(entry => entry.kind === 'bookmark'), ...entries.filter(entry => entry.kind !== 'bookmark')];
    }

    override write(): ReactNode {
        const entries = this.entries;
        if (entries.length === 0) return null;
        const Interactive = $(interactive);
        const Label = $(label);
        return (
            <>
                <span className="pd-catalogue-head">
                    <Label>
                        annotation catalogue
                    </Label>
                    <span
                        className="pd-turns"
                        hidden={entries.length < 2}
                    >
                        <Interactive
                            label="The annotation before"
                            disabled={this.ends.includes('back')}
                            press={() => this.step(-1)}
                        >
                            ◁
                        </Interactive>
                        <Interactive
                            label="The next annotation"
                            disabled={this.ends.includes('next')}
                            press={() => this.step(1)}
                        >
                            ▷
                        </Interactive>
                    </span>
                </span>
                {entries.map((entry, at) => (
                    <Fragment key={`${entry.margin.$place} ${entry.kind}`}>
                        {entry.section !== '' && entry.section !== entries[at - 1]?.section ? (
                            <span className="pd-catalogue-section">
                                {entry.section}
                            </span>
                        ) : null}
                        <span className={`pd-catalogue-entry pd-catalogue-${entry.kind}${at === this.here ? ' pa-here' : ''}`}>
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
                            {entry.kind === 'note' ? null : (
                                <Interactive
                                    label="Remove"
                                    press={() => this.remove(entry)}
                                >
                                    ×
                                </Interactive>
                            )}
                        </span>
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
        (this.book as $Book | undefined)?.visit(entry.margin, entry.kind);
        this.mark();
    }

    step(by: number): void {
        const at = this.turn(by);
        if (at >= 0) this.visit(at);
    }

    turn(by: number): number {
        const entries = this.entries;
        if (this.here >= 0 && this.here < entries.length) {
            const at = this.here + by;
            return at >= 0 && at < entries.length ? at : -1;
        }
        const line = innerHeight * .4;
        const tops = entries.map(entry => boxOf(entry)?.top);
        if (by > 0) return tops.findIndex(top => top !== undefined && top > line);
        for (let at = tops.length - 1; at >= 0; at -= 1) if (tops[at] !== undefined && (tops[at] ?? 0) <= line) return at;
        return -1;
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
        this.mark();
    }

    release(): void {
        this._held = false;
    }

    mark(): void {
        const ends = [this.turn(-1) === -1 ? 'back' : '', this.turn(1) === -1 ? 'next' : ''].join(' ').trim();
        if (ends !== this.ends) this.ends = ends;
    }

    remove(entry: Entry): void {
        const book = this.book as $Book | undefined;
        if (entry.kind === 'highlight') entry.margin.highlight();
        if (entry.kind === 'bookmark') book?.bookmarkAt(entry.margin);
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
    if (element.getClientRects().length === 0 && folded !== undefined && folded !== '') {
        const figure = (entry.margin.book as $Book | undefined)?.margins.find(one => one.$place === folded)?.writing;
        return figure === undefined ? undefined : document.getElementById(String(figure.id.value ?? ''))?.getBoundingClientRect();
    }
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

function sectionOf(writing: $Writing): string {
    let one = writing;
    while (one.parent instanceof $Writing && one.parent !== one && !(one instanceof $Chapter)) {
        one = one.parent;
        if (one instanceof $Section) {
            const heading = one.text.find($Heading)[0];
            return heading === undefined ? '' : html.copy(heading.text).replace(/\s+/gu, ' ').trim();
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
