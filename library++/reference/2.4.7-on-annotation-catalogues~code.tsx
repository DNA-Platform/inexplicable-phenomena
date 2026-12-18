import { ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Paragraph, html } from '@dna-platform/public';
import { $Margin, notes } from './1.7-on-margins~code.tsx';
import { interactions } from './1.8-on-interactions~code.tsx';
import { Interactive as interactive } from './3.4-on-interactives~code.tsx';
import type { $Book } from './2-on-books~code.tsx';

export type Entry = { margin: $Margin; kind: string; text: string };

export class $AnnotationCatalogue extends $Paragraph {
    protected _at = -1;
    get entries(): Entry[] {
        const book = this.book as $Book | undefined;
        const entries: Entry[] = [];
        for (const margin of book?.margins ?? []) {
            const writing = margin.writing;
            if (writing === undefined) continue;
            const words = html.copy(writing.text).replace(/\s+/gu, ' ').trim();
            for (const [kind, content] of interactions.of(margin.$place)) {
                if (kind === 'highlight') {
                    const [start, end] = content.split(' ').map(Number);
                    entries.push({ margin, kind, text: wholeWords(words, start, end) || words });
                }
                if (kind === 'bookmark' || (kind === 'fold' && content === '')) entries.push({ margin, kind, text: words || 'Figure' });
            }
            const noted = notes.of(margin.$place).trim();
            if (noted !== '') entries.push({ margin, kind: 'note', text: noted });
        }
        return [...entries.filter(entry => entry.kind === 'bookmark'), ...entries.filter(entry => entry.kind !== 'bookmark')];
    }

    override write(): ReactNode {
        const entries = this.entries;
        if (entries.length === 0) return null;
        const Interactive = $(interactive);
        return (
            <>
                <span className="pd-catalogue-head">
                    <span className="pd-label">
                        annotation catalogue
                    </span>
                    <span className="pd-turns">
                        <Interactive
                            label="The annotation before"
                            press={() => this.step(-1)}
                        >
                            ◁
                        </Interactive>
                        <Interactive
                            label="The next annotation"
                            press={() => this.step(1)}
                        >
                            ▷
                        </Interactive>
                    </span>
                </span>
                {entries.map((entry, at) => (
                    <span
                        key={`${entry.margin.$place} ${entry.kind}`}
                        className={`pd-catalogue-entry pd-catalogue-${entry.kind}`}
                    >
                        <Interactive
                            label={entry.text}
                            press={() => this.visit(at)}
                        >
                            {entry.text}
                        </Interactive>
                        {entry.kind === 'note' ? null : (
                            <Interactive
                                label="Take it away"
                                press={() => this.remove(entry)}
                            >
                                ×
                            </Interactive>
                        )}
                    </span>
                ))}
            </>
        );
    }

    visit(at: number): void {
        const entry = this.entries[at];
        if (entry === undefined) return;
        this._at = at;
        (this.book as $Book | undefined)?.visit(entry.margin);
    }

    step(by: number): void {
        const last = this.entries.length - 1;
        this.visit(Math.max(0, Math.min(last, this._at + by)));
    }

    remove(entry: Entry): void {
        const book = this.book as $Book | undefined;
        if (entry.kind === 'highlight') entry.margin.highlight();
        if (entry.kind === 'bookmark') book?.bookmarkAt(entry.margin);
        if (entry.kind === 'fold') book?.fold(entry.margin);
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-annotation-catalogue');
    }
}

function wholeWords(words: string, start: number, end: number): string {
    let from = Math.max(0, start);
    let to = Math.min(words.length, end);
    while (from > 0 && words[from - 1] !== ' ') from -= 1;
    while (to < words.length && words[to] !== ' ') to += 1;
    return words.slice(from, to).trim();
}

export const AnnotationCatalogue = $($AnnotationCatalogue);
