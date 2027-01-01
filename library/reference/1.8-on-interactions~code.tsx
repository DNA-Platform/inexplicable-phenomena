import { ReactElement } from 'react';
import { $, $Atom } from '@dna-platform/chemistry';
import { $Annotation, $Writing, html } from '@dna-platform/public';

export class $Interactions extends $Atom {
    kept = '';
    history = '';
    resetting = '';
    plain = false;
    get all(): Record<string, string[][]> {
        try {
            return JSON.parse(this.kept || '{}');
        } catch {
            return {};
        }
    }
    get steps(): string[] {
        try {
            const steps = JSON.parse(this.history || '{}').steps;
            return Array.isArray(steps) && steps.length > 0 ? steps : [this.kept || '{}'];
        } catch {
            return [this.kept || '{}'];
        }
    }
    get at(): number {
        try {
            const at = JSON.parse(this.history || '{}').at;
            return typeof at === 'number' ? at : this.steps.length - 1;
        } catch {
            return this.steps.length - 1;
        }
    }

    get stage(): number {
        try {
            const { stage, at } = JSON.parse(this.resetting || '{}');
            return at === this.at && typeof stage === 'number' ? stage : 0;
        } catch {
            return 0;
        }
    }

    of(place: string): string[][] {
        return this.all[place] ?? [];
    }

    content(place: string, kind: string): string | undefined {
        return this.of(place).find(([one]) => one === kind)?.[1];
    }

    say(place: string, kind: string, content = ''): void {
        const all = this.all;
        all[place] = [...this.of(place).filter(([one]) => one !== kind), [kind, content]];
        this.keep(all);
    }

    unsay(place: string, kind: string): void {
        const all = this.all;
        const left = this.of(place).filter(([one]) => one !== kind);
        if (left.length > 0) all[place] = left;
        else delete all[place];
        this.keep(all);
    }

    change(changes: [string, string, string | undefined][]): string[] {
        const was = this.all;
        const all = this.all;
        for (const [place, kind, content] of changes) {
            const left = (all[place] ?? []).filter(([one]) => one !== kind);
            const now = content === undefined ? left : [...left, [kind, content]];
            if (now.length > 0) all[place] = now;
            else delete all[place];
        }
        this.keep(all);
        return differ(was, this.all);
    }

    reset(own: (place: string, kind: string, content: string) => boolean, book: string): string[] {
        const stage = this.stage;
        const was = this.all;
        const before = stage === 0 ? this.kept || '{}' : String(JSON.parse(this.resetting).before);
        if (stage === 2) this.keep(JSON.parse(before));
        else {
            const all = this.all;
            for (const [place, entries] of Object.entries(all)) {
                const left = entries.filter(([kind, content]) => stage === 0 ? !own(place, kind, content) : !place.startsWith(book));
                if (left.length > 0) all[place] = left;
                else delete all[place];
            }
            this.keep(all);
        }
        this.resetting = stage === 2 ? '' : JSON.stringify({ stage: stage + 1, before, at: this.at });
        return differ(was, this.all);
    }

    undo(): string[] {
        return this.step(-1);
    }

    redo(): string[] {
        return this.step(1);
    }

    keep(all: Record<string, string[][]>): void {
        const kept = JSON.stringify(all);
        if (kept === (this.kept || '{}')) return;
        const steps = [...this.steps.slice(0, this.at + 1), kept].slice(-100);
        this.history = JSON.stringify({ steps, at: steps.length - 1 });
        this.kept = kept;
    }

    get wraps(): { back: boolean; next: boolean } {
        const last = this.steps.length - 1;
        return { back: last > 0 && this.at === 0, next: last > 0 && this.at === last };
    }

    protected step(by: number): string[] {
        const steps = this.steps;
        if (steps.length < 2) return [];
        const at = (this.at + by + steps.length) % steps.length;
        const was = this.all;
        this.history = JSON.stringify({ steps, at });
        this.kept = steps[at];
        return differ(was, this.all);
    }
}

export const interactions = new $Interactions();

export class $HighlightInteraction extends $Annotation {
    protected _range?: StaticRange;
    get start(): number { return Number(html.copy(this.text).trim().split(/\s+/u)[0]); }
    get end(): number { return Number(html.copy(this.text).trim().split(/\s+/u)[1]); }

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-highlighted');
        requestAnimationFrame(() => this.paint(writing));
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
        this.unpaint();
    }

    protected paint(writing: $Writing): void {
        this.unpaint();
        const element = document.getElementById(String(writing.id.value ?? ''));
        if (element === null || writing.annotations.expressed(this) === undefined) return;
        this._range = rangeOf(element, this.start, this.end);
        if (this._range !== undefined) highlights().add(this._range);
    }

    protected unpaint(): void {
        if (this._range !== undefined) highlights().delete(this._range);
        this._range = undefined;
    }
}

export class $FoldInteraction extends $Annotation {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-folded');
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class $BookmarkInteraction extends $Annotation {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-bookmarked');
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class $SummaryInteraction extends $Annotation {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-summarized');
        requestAnimationFrame(() => this.fit(writing));
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }

    protected fit(writing: $Writing): void {
        const summary = document.getElementById(String(writing.id.value ?? ''))?.querySelector<HTMLElement>(':scope > .pd-summary');
        const words = summary?.firstElementChild;
        const last = words === null || words === undefined ? undefined : [...words.getClientRects()].pop();
        if (summary === null || summary === undefined || last === undefined) return;
        const box = summary.getBoundingClientRect();
        summary.style.setProperty('--above', `${last.top - box.top}px`);
        summary.style.setProperty('--through', `${last.right - box.left}px`);
    }
}

const asides = 'button, textarea, .pd-note, .pd-summary';

export function textsOf(element: Element): Text[] {
    const texts: Text[] = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
        const aside = node.parentElement?.closest(asides);
        if (aside === null || aside === undefined || !element.contains(aside)) texts.push(node as Text);
    }
    return texts;
}

export function offsetOf(element: Element, node: Node, offset: number): number {
    const point = node.nodeType === Node.TEXT_NODE ? undefined : node.childNodes[offset] ?? null;
    let at = 0;
    for (const text of textsOf(element)) {
        if (text === node) return at + offset;
        const before = point === undefined
            ? (text.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0
            : point === null
                ? node.contains(text) || (text.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0
                : (text.compareDocumentPosition(point) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0 && !point.contains(text);
        if (!before) return at;
        at += text.length;
    }
    return at;
}

export function rangeOf(element: Element, start: number, end: number): StaticRange | undefined {
    let at = 0;
    let from: [Text, number] | undefined;
    for (const text of textsOf(element)) {
        const next = at + text.length;
        if (from === undefined && start < next) from = [text, start - at];
        if (from !== undefined && end <= next) return new StaticRange({ startContainer: from[0], startOffset: from[1], endContainer: text, endOffset: end - at });
        at = next;
    }
    return undefined;
}

export function interaction(kind: string, content: string): ReactElement | undefined {
    const HighlightInteraction = $(highlightInteraction);
    const FoldInteraction = $(foldInteraction);
    const BookmarkInteraction = $(bookmarkInteraction);
    if (kind === 'highlight') return <HighlightInteraction>{content}</HighlightInteraction>;
    if (kind === 'fold') return <FoldInteraction>{content}</FoldInteraction>;
    if (kind === 'bookmark') return <BookmarkInteraction />;
    return undefined;
}

function differ(was: Record<string, string[][]>, now: Record<string, string[][]>): string[] {
    return [...new Set([...Object.keys(was), ...Object.keys(now)])].filter(place => JSON.stringify(was[place]) !== JSON.stringify(now[place]));
}

function highlights(): Highlight {
    const named = CSS.highlights.get('pa-highlight');
    if (named !== undefined) return named;
    const made = new Highlight();
    CSS.highlights.set('pa-highlight', made);
    return made;
}

export class $Trace extends $Annotation {
    $phrases = '';
    get phrases(): string[] { return this.$phrases.split(';').map(one => one.trim()).filter(one => one !== ''); }
}

export class $Trail extends $Atom {
    following = '';
    get followed(): { phrase: string; places: string[]; at: number } | undefined {
        try {
            return this.following === '' ? undefined : JSON.parse(this.following);
        } catch {
            return undefined;
        }
    }
    get places(): string[] | undefined { return this.followed?.places; }
}

export const trail = new $Trail();

export interface Sentence {
    place: string;
    element: HTMLElement;
    start: number;
    end: number;
    length: number;
}

export class Focus {
    delay = 2000;
    shown = false;
    protected sentence?: Sentence;
    protected waiting?: ReturnType<typeof setTimeout>;

    point(sentence: Sentence | undefined): void {
        if (sentence?.place === this.sentence?.place) return;
        const entered = sentence?.element !== this.sentence?.element;
        this.sentence = sentence;
        if (entered) this.wait();
        else if (this.shown) this.show(sentence);
    }

    show(sentence: Sentence | undefined): void {
        this.shown = sentence !== undefined;
        if (sentence === undefined) {
            CSS.highlights.delete('pa-unfocused');
            return;
        }
        const { element, start, end, length } = sentence;
        const ranges = [start > 0 ? rangeOf(element, 0, start) : undefined, end < length ? rangeOf(element, end, length) : undefined].filter((range): range is StaticRange => range !== undefined);
        CSS.highlights.set('pa-unfocused', new Highlight(...ranges));
    }

    protected wait(): void {
        clearTimeout(this.waiting);
        this.show(undefined);
        if (this.sentence !== undefined) this.waiting = setTimeout(() => this.show(this.sentence), this.delay);
    }
}

export const focus = new Focus();

export const Trace = $($Trace);
export const HighlightInteraction = $($HighlightInteraction);
export const FoldInteraction = $($FoldInteraction);
export const BookmarkInteraction = $($BookmarkInteraction);
export const SummaryInteraction = $($SummaryInteraction);

const highlightInteraction = HighlightInteraction;
const foldInteraction = FoldInteraction;
const bookmarkInteraction = BookmarkInteraction;
