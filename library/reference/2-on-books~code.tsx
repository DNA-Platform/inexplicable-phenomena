import { ReactNode, Suspense } from 'react';
import { $, $Chemical, next } from '@dna-platform/chemistry';
import { $Append, $Book as $PublicBook, $Chapter as $PublicChapter, $Cover, $Figure, $Heading, $Paragraph, $Part, $Referent, $Section, $TableOfContents, $Writing, Paginated as paginated, Theme as PublicTheme } from '@dna-platform/public';
import { $Chapter } from './1-on-chapters~code.tsx';
import { $Fold } from './1.4-on-parts~code.tsx';
import { Front as front } from './1.2-on-covers~code.tsx';
import { RunningHead as runningHead } from './1.5-on-running-heads~code.tsx';
import { Theme } from './3.2-on-themes~code.tsx';
import { journey, whereabouts } from './3.1-on-journeys~code.tsx';
import { Illustrator as illustrator, PoppedOut, chapterTabs } from './2.4.4-on-listings~code.tsx';
import { appendixOf } from './2.4.1-on-appendices~code.tsx';
import { $Editor, $EditorMode, Editor as editor, EditorMode as editorMode } from './2.4.3-on-editors~code.tsx';
import { $Branch, $ContentCatalogue, $PartNavigation, Branch as branch, ContentCatalogue as contentCatalogue } from './2.4.2-on-content-catalogues~code.tsx';
import { $Margin, margins, NavigatorInteractives, notes, phone, withMargin, writings } from './1.7-on-margins~code.tsx';
import { restDiagrams } from './2.3.3-on-abstractions~code.tsx';
import { $Trace, interactions, offsetOf, rangeOf, textsOf, trail } from './1.8-on-interactions~code.tsx';
import { ArrowInteractive as arrowInteractive, Interactive as interactive } from './3.3-on-interactives~code.tsx';

type Sentence = { place: string; element: HTMLElement; start: number; end: number; length: number };

export const around = (writing: $Writing): $Writing[] => writing.parent instanceof $Writing && writing.parent !== writing ? [writing.parent, ...around(writing.parent)] : [];

export const enclosingPlace = (writing: $Writing): string | undefined =>
    around(writing).find((outer): outer is $Section | $PublicChapter => (outer instanceof $Section || outer instanceof $PublicChapter) && outer.mention !== undefined)?.mention?.identifier;

export const holds = (writing: $Writing, spot: string): boolean =>
    writing.annotations.expressed($Referent)?.identifier === spot
    || [...writing.text].some(chemical => chemical instanceof $Writing && holds(chemical, spot));

export class $Book extends $PublicBook {
    protected _held?: [string, $PublicChapter | undefined];
    protected _hold?: ReturnType<typeof setTimeout>;
    protected _holding?: $Margin;
    protected _from?: [number, number];
    protected _quiet = false;
    protected _touched = false;
    protected _focused?: string;
    protected _focusing?: [string | undefined, ReturnType<typeof setTimeout>];
    protected _lit?: string;
    protected _over?: string;
    protected _pointing?: Element;
    protected _part?: string;
    protected _poppedOut?: $PublicChapter;
    protected _mounted: $PublicChapter[] = [];
    protected _openedEarly?: $PublicChapter;
    protected _aimed?: HTMLElement;
    protected _approaching?: () => void;
    protected _traced?: [string, { trails: Map<string, string[]>; marks: Map<string, [string, number, number][]> }];
    get start(): $PublicChapter | undefined {
        const before = [this.cover, this.synopsis, this.table];
        return this.text.find($PublicChapter).find(chapter => !before.includes(chapter)) ?? this.table;
    }
    get editing(): boolean { return this.annotations.expressed($Editor)?.editing === true; }
    get appendix() { return appendixOf(this); }
    get placed(): string { return `${this.title?.name ?? ''} / `; }
    get margins(): $Margin[] {
        return this.marginsIn(this.text.find($Chapter));
    }
    get catalogue(): $ContentCatalogue | undefined { return this.table?.annotations.expressed($ContentCatalogue); }
    get sections(): $Section[] {
        const sections = this.table?.text.find($Section) ?? [];
        return sections.flatMap(section => [section, ...section.text.find($Section)]);
    }
    get spot(): string | undefined {
        const [, spot] = this.$bookmark?.split('#') ?? [];
        return spot || undefined;
    }
    override get bookmark(): $PublicChapter | undefined {
        const named = super.bookmark;
        const spot = this.spot;
        if (named !== undefined || spot === undefined) return named;
        if (this._held?.[0] !== spot) this._held = [spot, this.text.find($Chapter).find(chapter => holds(chapter, spot))];
        return this._held[1];
    }
    override get $bookmark(): string | undefined { return super.$bookmark; }
    override set $bookmark(value: string | undefined) {
        super.$bookmark = value;
        const open = this.bookmark;
        if (open !== undefined && open !== this.cover && !this._mounted.includes(open)) this._openedEarly = open;
        if (whereabouts.move(value ?? '')) restDiagrams();
    }

    $Book(...chemicals: $Chemical[]) {
        super.$Book(...chemicals);
        void this[next]('mount').then(() => {
            for (const chapter of this.text.find($Chapter)) {
                void chapter[next]('mount').then(() => {
                    this._mounted = [...this._mounted, chapter];
                    this.restore([chapter]);
                });
            }
            this.listen();
            requestAnimationFrame(() => this.catalogue?.locate());
        });
    }

    override write(): ReactNode {
        const RunningHead = $(runningHead);
        const Front = $(front);
        const Illustrator = $(illustrator);
        return (
            <>
                <RunningHead
                    chapter={this.cover}
                    start={this.start}
                />
                <Front
                    chapter={this.cover}
                    start={this.start}
                />
                {this.pages()}
                {this.chip()}
                <Illustrator
                    chapter={this.cover}
                    popOut={(name: string) => this.popOut(name)}
                />
            </>
        );
    }

    pages(): ReactNode {
        const editing = this.editing;
        const open = this.bookmark ?? this.cover;
        const table = this.table;
        return [...this.text].map((chemical, index) => {
            if (editing && chemical instanceof $Chapter && chemical !== open && chemical !== table) return null;
            const Chemical = $(chemical);
            if (!(chemical instanceof $Chapter) || chemical === this.cover || chemical === table) return <Chemical key={index} />;
            return (
                <Suspense key={chemical === this._openedEarly ? `${index} early` : index}>
                    <Chemical />
                </Suspense>
            );
        });
    }

    chip(): ReactNode {
        const followed = trail.followed;
        if (followed === undefined) return null;
        const Interactive = $(interactive);
        const ArrowInteractive = $(arrowInteractive);
        return (
            <span className="pd-trace-chip">
                <ArrowInteractive
                    state="left"
                    label="The paragraph before"
                    press={() => this.walk(-1)}
                />
                <b className="pd-trace-name">
                    {followed.phrase}
                </b>
                <span className="pd-trace-count">
                    {`${followed.at + 1} of ${followed.places.length}`}
                </span>
                <ArrowInteractive
                    state="right"
                    label="The next paragraph"
                    press={() => this.walk(1)}
                />
                <Interactive
                    label="Stop tracing"
                    press={() => this.follow()}
                >
                    ×
                </Interactive>
            </span>
        );
    }

    traced(): { trails: Map<string, string[]>; marks: Map<string, [string, number, number][]> } {
        const chapter = this.bookmark ?? this.cover;
        const key = chapter?.mention?.identifier ?? '';
        if (this._traced?.[0] === key) return this._traced[1];
        const phrases = chapter?.annotations.expressed($Trace)?.phrases ?? [];
        const margins = (chapter === undefined ? [] : writings(chapter)).filter(writing => writing instanceof $Paragraph).flatMap(writing => writing.annotations.find($Margin));
        const elements = new Map(margins.map(margin => [margin.$place, document.getElementById(String(margin.writing?.id.value ?? ''))]));
        const texts = new Map([...elements].map(([place, element]) => [place, element === null ? '' : textsOf(element).map(text => text.data).join('')]));
        const pattern = (phrase: string): RegExp => new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')}`, 'iu');
        const trails = new Map(phrases.map((phrase): [string, string[]] => [phrase, margins.filter(margin => pattern(phrase).test(texts.get(margin.$place) ?? '')).map(margin => margin.$place)]).filter(([, places]) => places.length > 1));
        const marks = new Map<string, [string, number, number][]>();
        for (const margin of margins) {
            const element = elements.get(margin.$place);
            const text = texts.get(margin.$place) ?? '';
            const kept: [string, number, number][] = [];
            for (const [phrase] of [...trails].filter(([, trail]) => trail.includes(margin.$place)).sort((a, b) => a[1].length - b[1].length)) {
                if (kept.length === 2 || element === null || element === undefined) break;
                const found = pattern(phrase).exec(text);
                if (found === null) continue;
                const range = rangeOf(element, found.index, found.index + phrase.length);
                if (range === undefined || range.startContainer.parentElement?.closest('a') || range.endContainer.parentElement?.closest('a')) continue;
                kept.push([phrase, found.index, found.index + phrase.length]);
            }
            marks.set(margin.$place, kept);
        }
        const traced = { trails, marks };
        if (![...elements.values()].includes(null)) this._traced = [key, traced];
        return traced;
    }

    traceAt(target: EventTarget | null): void {
        const element = target instanceof Element ? target.closest('.pa-page .pd-paragraph.pa-margin') : null;
        const over = element === null || interactions.plain ? undefined : element.id;
        if (over === this._over) return;
        this._over = over;
        this.mark();
    }

    mark(): void {
        const { marks } = this.traced();
        const places = new Set(trail.places ?? []);
        const hovered = this.margins.find(margin => this._over !== undefined && String(margin.writing?.id.value ?? '') === this._over);
        if (hovered !== undefined) places.add(hovered.$place);
        const ranges: StaticRange[] = [];
        for (const margin of this.margins.filter(({ $place }) => places.has($place))) {
            const element = document.getElementById(String(margin.writing?.id.value ?? ''));
            if (element === null) continue;
            for (const [, start, end] of marks.get(margin.$place) ?? []) {
                const range = rangeOf(element, start, end);
                if (range !== undefined) ranges.push(range);
            }
        }
        if (ranges.length === 0) CSS.highlights.delete('pa-trace');
        else CSS.highlights.set('pa-trace', new Highlight(...ranges));
    }

    followAt(event: MouseEvent): boolean {
        if (interactions.plain) return false;
        const margin = this.marginOf(event.target);
        const element = document.getElementById(String(margin?.writing?.id.value ?? ''));
        const caret = document.caretRangeFromPoint(event.clientX, event.clientY);
        if (margin === undefined || element === null || caret === null || !(margin.writing instanceof $Paragraph) || !this.within(event, margin)) return false;
        const at = offsetOf(element, caret.startContainer, caret.startOffset);
        const mark = this.traced().marks.get(margin.$place)?.find(([, start, end]) => at >= start && at <= end);
        if (mark === undefined) return false;
        this.follow(mark[0], margin.$place);
        return true;
    }

    follow(phrase?: string, from?: string): void {
        CSS.highlights.delete('pa-trace-figure');
        if (phrase === undefined) {
            trail.following = '';
            this.mark();
            return;
        }
        const places = this.traced().trails.get(phrase) ?? [];
        trail.following = JSON.stringify({ phrase, places, at: Math.max(0, from === undefined ? 0 : places.indexOf(from)) });
        const key = (text: string): string => text.toLowerCase().replace(/[^a-z ]/gu, '').trim().replace(/s$/u, '');
        const named = [...document.querySelectorAll('.pd-diagram :is(a, span), .pd-wireframe :is(.pd-region-name, .pd-region-name :is(a, span))')].filter(element => element.childElementCount === 0 && key(element.textContent ?? '') === key(phrase)).map(element => { const range = new Range(); range.selectNodeContents(element); return range; });
        CSS.highlights.set('pa-trace-figure', new Highlight(...named));
        this.mark();
    }

    walk(by: number): void {
        const followed = trail.followed;
        if (followed === undefined || followed.places.length === 0) return;
        const at = (followed.at + by + followed.places.length) % followed.places.length;
        trail.following = JSON.stringify({ ...followed, at });
        const margin = this.margins.find(({ $place }) => $place === followed.places[at]);
        if (margin !== undefined) this.visit(margin, 'paragraph');
    }

    back(): void {
        this.go(journey.back());
    }

    forward(): void {
        this.go(journey.forward());
    }

    press(event: MouseEvent): void {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (getSelection()?.isCollapsed === false) return;
        if (!(event.target instanceof Element) || event.target.closest('.pd-chapter, .pd-paragraph') !== null) return;
        if (event.clientX < innerWidth / 2) this.back();
        else this.forward();
    }

    key(event: KeyboardEvent): void {
        if (event.defaultPrevented || event.repeat || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (this.typing(event)) return;
        if (event.key === 'Escape' && this._poppedOut !== undefined) {
            this.popIn();
            return;
        }
        const along = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0;
        if (along !== 0) {
            if (this.moveFigure(along)) event.preventDefault();
            return;
        }
        const step = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
        if (step === 0) return;
        if (this.moveTab(step)) event.preventDefault();
        else if (step < 0) this.back();
        else this.forward();
    }

    moveFigure(step: number): boolean {
        const open = this.bookmark ?? this.cover;
        const figures = (open === undefined ? [] : writings(open)).filter(writing => writing instanceof $Figure).map(writing => document.getElementById(String(writing.id.value ?? ''))).filter((element): element is HTMLElement => element !== null && element.checkVisibility({ visibilityProperty: true }));
        const offset = (figure: HTMLElement): number => figure.getBoundingClientRect().top - Number.parseFloat(getComputedStyle(figure).scrollMarginBlockStart || '0');
        const aimed = this._aimed === undefined ? -1 : figures.indexOf(this._aimed);
        const next = aimed !== -1 ? figures[aimed + step] : step > 0 ? figures.find(figure => offset(figure) > 4) : [...figures].reverse().find(figure => offset(figure) < -4);
        if (next === undefined) return false;
        this._aimed = next;
        next.scrollIntoView({ block: 'start', behavior: 'smooth' });
        return true;
    }

    moveTab(step: number): boolean {
        const tabs = this.editing ? chapterTabs(this.bookmark ?? this.cover) : [];
        const editor = this.annotations.expressed($Editor);
        if (tabs.length === 0 || editor === undefined) return false;
        const at = Math.max(0, editor.$openFile === undefined ? 0 : tabs.indexOf(editor.$openFile));
        const following = document.activeElement?.classList.contains('pd-file-tab') === true;
        editor.$openFile = tabs[(at + step + tabs.length) % tabs.length];
        if (following) requestAnimationFrame(() => requestAnimationFrame(() => this.focusOpenTab()));
        return true;
    }

    popIn(): void {
        this._poppedOut = undefined;
        this.$is = [this.$is].flat().filter(annotation => annotation !== PoppedOut);
    }

    protected focusOpenTab(): void {
        document.querySelector<HTMLElement>('.pd-illustrator-bar > .pd-file-tab[aria-pressed="true"]')?.focus();
    }

    popOut(name: string, ...kept: string[]): void {
        if (this.$bookmark === undefined) return;
        journey.opening = [this.$bookmark, name, ...kept].join('\n');
        open(this.$bookmark, '_blank');
    }

    down(event: PointerEvent): void {
        clearTimeout(this._hold);
        this._quiet = false;
        this._touched = event.pointerType === 'touch';
        if (this._touched || interactions.plain || event.button !== 0 || !event.isPrimary || !(event.target instanceof Element) || event.target.closest('button, textarea') !== null) return;
        const margin = this.marginOf(event.target);
        if (margin === undefined || !margin.summarizes || !this.within(event, margin)) return;
        this._from = [event.clientX, event.clientY];
        this._hold = setTimeout(() => {
            if (getSelection()?.isCollapsed === false) return;
            this._holding = margin;
            margin.hold(true);
        }, 260);
    }

    move(event: PointerEvent): void {
        this.focusAt(event);
        if (this._from === undefined || Math.hypot(event.clientX - this._from[0], event.clientY - this._from[1]) <= 4) return;
        clearTimeout(this._hold);
        this._from = undefined;
    }

    focusAt(event: PointerEvent): void {
        if (interactions.plain || event.pointerType === 'touch') return;
        const sentence = this.sentenceAt(event);
        const focused = sentence?.place;
        if (this._focusing !== undefined && this._focusing[0] === focused) return;
        clearTimeout(this._focusing?.[1]);
        this._focusing = undefined;
        if (focused === this._focused) return;
        this._focusing = [focused, setTimeout(() => this.focusOn(sentence), 150)];
    }

    focusOn(sentence: Sentence | undefined): void {
        this._focusing = undefined;
        this._focused = sentence?.place;
        if (sentence === undefined) {
            CSS.highlights.delete('pa-unfocused');
            return;
        }
        const { element, start, end, length } = sentence;
        const ranges = [start > 0 ? rangeOf(element, 0, start) : undefined, end < length ? rangeOf(element, end, length) : undefined].filter((range): range is StaticRange => range !== undefined);
        CSS.highlights.set('pa-unfocused', new Highlight(...ranges));
    }

    sentenceAt(event: PointerEvent): Sentence | undefined {
        const margin = this.marginOf(event.target);
        const writing = margin?.writing;
        const element = writing instanceof $Paragraph ? document.getElementById(String(writing.id.value ?? '')) : null;
        const caret = element === null ? null : document.caretRangeFromPoint(event.clientX, event.clientY);
        if (element === null || margin === undefined || caret === null || !this.within(event, margin)) return undefined;
        const at = offsetOf(element, caret.startContainer, caret.startOffset);
        const text = textsOf(element).map(({ data }) => data).join('');
        const bounds = [0, ...[...text.matchAll(/[.!?](?=\s+[A-Z\u201c"(])/gu)].map(match => (match.index ?? 0) + 1), text.length];
        const after = bounds.findIndex((end, index) => index > 0 && at < end);
        const end = bounds[after === -1 ? bounds.length - 1 : after];
        const start = bounds[(after === -1 ? bounds.length - 1 : after) - 1];
        return { place: `${element.id} ${start}`, element, start, end, length: text.length };
    }

    light(target: EventTarget | null): void {
        const element = target instanceof Element ? target : null;
        const doing = element?.closest('.pd-bookmark-interactive, .pd-catalogue-bookmark') ? 'Bookmark' : element?.closest('.pd-fold-interactive, .pd-figures-fold-interactive') ? 'Fold' : element?.closest('.pd-catalogue-highlight') ? 'Highlight' : element?.closest('.pd-summary-interactive, .pa-summarized') ? 'Summary' : element?.closest('.pd-canonical-interactive, .pd-catalogue-note') ? 'Note' : undefined;
        const named = interactions.plain && element?.closest('.pa-page .pd-paragraph') ? null : element?.closest('.pa-page .pd-paragraph a, .pd-diagram .pd-n, .pd-diagram .pd-t, .pd-wireframe .pd-region-name');
        const word = doing ?? named?.textContent?.trim();
        const lit = word === undefined ? undefined : `${doing === undefined ? 'word' : 'doing'} ${word}`;
        if (lit === this._lit) return;
        this._lit = lit;
        CSS.highlights.delete('pa-lit-figure');
        CSS.highlights.delete('pa-lit-word');
        for (const wireframeElement of document.querySelectorAll('.pd-wireframe [data-lit]')) wireframeElement.removeAttribute('data-lit');
        if (word === undefined) return;
        const key = (text: string): string => text.toLowerCase().replace(/[^a-z ]/gu, '').trim().replace(/s$/u, '');
        const ranges = (selector: string, leaves: boolean): Range[] => [...document.querySelectorAll(selector)].filter(selectedElement => (!leaves || selectedElement.childElementCount === 0) && key(selectedElement.textContent ?? '') === key(word)).map(selectedElement => { const range = new Range(); range.selectNodeContents(selectedElement); return range; });
        CSS.highlights.set('pa-lit-figure', new Highlight(...ranges('.pd-diagram :is(a, span)', true)));
        if (doing !== undefined) return;
        CSS.highlights.set('pa-lit-word', new Highlight(...ranges('.pa-page.pa-open .pd-paragraph a', false)));
        if (element?.closest('.pd-wireframe') !== null) return;
        for (const wireframeElement of document.querySelectorAll<HTMLElement>('.pd-wireframe :is([data-region], [data-part])'))
            wireframeElement.toggleAttribute('data-lit', key(wireframeElement.dataset.region ?? wireframeElement.dataset.part ?? '') === key(word));
    }

    pass(target: EventTarget | null): void {
        const writing = target instanceof Element ? target.closest('.pa-page .pa-margin') : null;
        if (writing === null || writing === this._pointing) return;
        this._pointing?.setAttribute('data-passed', '');
        writing.removeAttribute('data-passed');
        this._pointing = writing;
    }

    up(): void {
        clearTimeout(this._hold);
        this._from = undefined;
        if (this._holding === undefined) return;
        this._holding.hold(false);
        this._holding = undefined;
        this._quiet = true;
    }

    select(): void {
        const selection = getSelection();
        if (this._touched || interactions.plain || selection === null || selection.isCollapsed || selection.rangeCount === 0) return;
        const range = selection.getRangeAt(0);
        const margin = this.marginOf(range.startContainer);
        const writing = margin?.writing;
        if (margin === undefined || margin !== this.marginOf(range.endContainer) || !(writing instanceof $Paragraph)) return;
        const element = document.getElementById(String(writing.id.value ?? ''));
        if (element === null) return;
        const start = offsetOf(element, range.startContainer, range.startOffset);
        const end = offsetOf(element, range.endContainer, range.endOffset);
        const now = margin.highlighted;
        if (now !== undefined && now[0] === start && now[1] === end) margin.highlight();
        else margin.highlight(start, end);
        this.relocate();
        selection.removeAllRanges();
        this._quiet = true;
    }

    guard(event: MouseEvent): void {
        if (this._quiet) {
            this._quiet = false;
            event.preventDefault();
            event.stopPropagation();
            return;
        }
        const target = event.target instanceof Element ? event.target : null;
        if (target?.closest('button, textarea') !== null && target !== null) return;
        if (this.followAt(event)) {
            event.preventDefault();
            event.stopPropagation();
            return;
        }
        if (target?.closest('a.pa-self-reference')?.querySelector(':scope > .pd-heading:not(.pd-fold)')) {
            event.preventDefault();
            event.stopPropagation();
            return;
        }
        const margin = this.marginOf(event.target);
        const range = margin?.highlighted;
        const element = document.getElementById(String(margin?.writing?.id.value ?? ''));
        const caret = document.caretRangeFromPoint(event.clientX, event.clientY);
        if (margin === undefined || range === undefined || element === null || caret === null || !this.within(event, margin)) return;
        const at = offsetOf(element, caret.startContainer, caret.startOffset);
        if (at < range[0] || at > range[1]) return;
        event.preventDefault();
        event.stopPropagation();
        margin.highlight();
        this.relocate();
    }

    fold(margin: $Margin): void {
        const folded = interactions.content(margin.$place, 'fold') !== undefined;
        const places = [margin.$place, ...this.boundTo(margin).map(({ $place }) => $place)];
        this.applyAt(interactions.change(places.map(place => [place, 'fold', folded ? undefined : place === margin.$place ? '' : margin.$place])));
    }

    foldFigures(margin: $Margin): void {
        const figures = this.margins.filter(({ $place }) => margin.$beneath.includes($place));
        const folding = !figures.every(figure => figure.folded);
        const changes: [string, string, string | undefined][] = [];
        for (const figure of figures) {
            changes.push([figure.$place, 'fold', folding ? '' : undefined]);
            for (const { $place } of this.boundTo(figure)) changes.push([$place, 'fold', folding ? figure.$place : undefined]);
        }
        this.applyAt(interactions.change(changes));
    }

    bookmarkAt(margin: $Margin): void {
        const set = interactions.content(margin.$place, 'bookmark') !== undefined;
        this.applyAt(interactions.change([[margin.$place, 'bookmark', set ? undefined : '']]));
    }

    reset(margin: $Margin): void {
        const bound = this.boundTo(margin).map(({ $place }) => $place);
        this.applyAt(interactions.reset((place, kind, content) => place === margin.$place || (bound.includes(place) && kind === 'fold' && content === margin.$place), this.placed));
    }

    undo(): void {
        this.applyAt(interactions.undo());
    }

    redo(): void {
        this.applyAt(interactions.redo());
    }

    read(): void {
        interactions.plain = !interactions.plain;
        if (interactions.plain) this.follow();
    }

    applyAt(places: string[]): void {
        for (const margin of this.margins)
            if (places.includes(margin.$place)) margin.apply();
        this.relocate();
    }

    relocate(): void {
        requestAnimationFrame(() => this.catalogue?.locate());
    }

    boundTo(margin: $Margin): $Margin[] {
        const writing = margin.writing;
        const chapter = writing?.chapter;
        if (!(writing instanceof $Figure) || chapter === undefined) return [];
        const order = writings(chapter);
        const bound: $Margin[] = [];
        for (const nextWriting of order.slice(order.indexOf(writing) + 1)) {
            if (!(nextWriting instanceof $Paragraph)) break;
            bound.push(...nextWriting.annotations.find($Margin));
        }
        return bound;
    }

    visit(margin: $Margin, kind = ''): void {
        const figure = interactions.content(margin.$place, 'fold');
        if (figure !== undefined && figure !== '') {
            const folded = this.margins.find(({ $place }) => $place === figure);
            if (folded !== undefined) this.fold(folded);
        }
        for (let writing = margin.writing; writing !== undefined && writing.parent instanceof $Writing && writing.parent !== writing && !(writing instanceof $Chapter); writing = writing.parent) {
            if (!(writing.parent instanceof $Section)) continue;
            const heading = writing.parent.text.find($Heading)[0]?.annotations.find($Margin)[0];
            if (heading !== undefined && heading.writing !== margin.writing && interactions.content(heading.$place, 'fold') !== undefined) this.fold(heading);
        }
        if (kind === 'note') {
            notes.shown = true;
            notes.expand(margin.$place, true);
        }
        requestAnimationFrame(() => requestAnimationFrame(() => this.arrive(margin, kind)));
    }

    arrive(margin: $Margin, kind: string): void {
        const element = document.getElementById(String(margin.writing?.id.value ?? ''));
        if (element === null) return;
        if (!element.checkVisibility({ visibilityProperty: true }) && this.approach(margin.writing, () => this.arrive(margin, kind))) return;
        const range = kind === 'highlight' ? margin.highlighted : undefined;
        const kept = range === undefined ? undefined : rangeOf(element, range[0], range[1]);
        if (kept !== undefined) {
            const measured = document.createRange();
            measured.setStart(kept.startContainer, kept.startOffset);
            measured.setEnd(kept.endContainer, kept.endOffset);
            const box = measured.getBoundingClientRect();
            scrollBy({ top: box.top + box.height / 2 - innerHeight / 2, behavior: 'smooth' });
            return;
        }
        const note = kind === 'note' ? element.querySelector(':scope > textarea.pd-note') : null;
        (note ?? element).scrollIntoView({ block: kind === 'bookmark' ? 'start' : 'center', behavior: 'smooth' });
    }

    approach(writing: $Writing | undefined, arrive?: () => void): boolean {
        const place = writing === undefined ? undefined : enclosingPlace(writing);
        if (place === undefined || place === `#${this.spot}` || place === this.$bookmark) return false;
        this._approaching = arrive;
        this.go(place);
        return true;
    }

    marginsIn(chapters: $PublicChapter[]): $Margin[] {
        return chapters.flatMap(chapter => writings(chapter)).flatMap(writing => writing.annotations.find($Margin));
    }

    restore(chapters: $PublicChapter[] = this._mounted): void {
        for (const margin of this.marginsIn(chapters)) margin.apply();
    }

    place(): void {
        for (const margin of this.margins) {
            const element = document.getElementById(String(margin.writing?.id.value ?? ''));
            if (element !== null) margin.measure(element);
        }
    }

    within(event: MouseEvent, margin: $Margin): boolean {
        const box = document.getElementById(String(margin.writing?.id.value ?? ''))?.getBoundingClientRect();
        return box !== undefined && event.clientX >= box.left && event.clientX <= box.right;
    }

    marginOf(target: EventTarget | Node | null): $Margin | undefined {
        const element = target instanceof Element ? target : target instanceof Node ? target.parentElement : null;
        const writing = element?.closest('.pa-margin');
        if (writing === null || writing === undefined || writing.id === '') return undefined;
        return this.margins.find(margin => String(margin.writing?.id.value ?? '') === writing.id);
    }

    protected typing(event: KeyboardEvent): boolean {
        const target = event.target as Element | null;
        return target?.nodeType === Node.ELEMENT_NODE && target.closest('input, textarea, select, [contenteditable]') !== null;
    }

    protected go(place: string | undefined): void {
        if (place === undefined || place === this.$bookmark) return;
        if (!this.text.find($Chapter).some(chapter => chapter.mention?.identifier === place)) {
            location.assign(place);
            return;
        }
        history.pushState(null, '', place);
        dispatchEvent(new PopStateEvent('popstate'));
    }

    protected listen(): void {
        const press = (event: MouseEvent): void => this.press(event);
        const key = (event: KeyboardEvent): void => this.key(event);
        const down = (event: PointerEvent): void => this.down(event);
        const move = (event: PointerEvent): void => this.move(event);
        const up = (): void => this.up();
        const select = (): void => this.select();
        const guard = (event: MouseEvent): void => this.guard(event);
        const place = (): void => this.place();
        const restore = (): void => this.restore();
        const phones = matchMedia(phone);
        let locating = 0;
        const scrolled = (): void => {
            cancelAnimationFrame(locating);
            locating = requestAnimationFrame(() => this.catalogue?.locate());
        };
        const over = (event: PointerEvent): void => {
            this.light(event.target);
            this.traceAt(event.target);
            this.pass(event.target);
        };
        const moved = (event: Event): void => {
            if (!(event.target instanceof Element) || event.target.closest('.pd-annotation-catalogue') === null) this.catalogue?.release();
        };
        const ended = (): void => {
            this._aimed = undefined;
        };
        const pages = new ResizeObserver(place);
        for (const page of document.querySelectorAll('.pa-page')) pages.observe(page);
        document.fonts.addEventListener('loadingdone', place);
        phones.addEventListener('change', restore);
        addEventListener('scroll', scrolled, { passive: true });
        addEventListener('scrollend', ended);
        addEventListener('pointerover', over);
        for (const kind of ['wheel', 'touchmove', 'keydown']) addEventListener(kind, moved, { passive: true });
        addEventListener('click', press);
        addEventListener('keydown', key);
        addEventListener('pointerdown', down, true);
        addEventListener('pointermove', move);
        addEventListener('pointerup', up, true);
        addEventListener('pointercancel', up, true);
        addEventListener('mouseup', select);
        addEventListener('click', guard, true);
        void this[next]('unmount').then(() => {
            pages.disconnect();
            document.fonts.removeEventListener('loadingdone', place);
            phones.removeEventListener('change', restore);
            removeEventListener('scroll', scrolled);
            removeEventListener('scrollend', ended);
            removeEventListener('pointerover', over);
            for (const kind of ['wheel', 'touchmove', 'keydown']) removeEventListener(kind, moved);
            removeEventListener('click', press);
            removeEventListener('keydown', key);
            removeEventListener('pointerdown', down, true);
            removeEventListener('pointermove', move);
            removeEventListener('pointerup', up, true);
            removeEventListener('pointercancel', up, true);
            removeEventListener('mouseup', select);
            removeEventListener('click', guard, true);
        });
    }

    protected reopen(kept: string[]): void {
        this._poppedOut = this.bookmark;
        this.$is = [PoppedOut, ...[this.$is].flat()];
        const file = this.bookmark?.annotations.find($Append).find(append => `${append.$identifier}${append.$type}` === kept[0]);
        const editor = this.annotations.expressed($Editor);
        if (file !== undefined && editor !== undefined) editor.$openFile = file;
    }

    protected override turn(): void {
        scrollTo(0, 0);
        if (this.spot !== undefined && this.bookmark?.mention?.identifier !== this.$bookmark) document.getElementById(this.spot)?.scrollIntoView();
        const approaching = this._approaching;
        this._approaching = undefined;
        approaching?.();
        this.relocate();
        if (this.$bookmark !== undefined) journey.arrive(this.$bookmark);
        const [place, ...kept] = journey.opening.split('\n');
        if (place !== '' && place === this.$bookmark) {
            journey.opening = '';
            this.reopen(kept);
        } else if (this._poppedOut !== undefined && this.bookmark !== this._poppedOut) this.popIn();
        const part = this.bookmark?.annotations.expressed($Part)?.name ?? '';
        if (part === this._part) return;
        this._part = part;
        for (const section of this.sections) {
            for (const fold of section.text.find($Fold)) fold.$shut = undefined;
            for (const entry of section.text.find($Paragraph)) {
                const branch = entry.annotations.expressed($Branch);
                if (branch !== undefined) branch.$shut = undefined;
            }
        }
    }

    protected override $Define(): void {
        super.$Define();
        const Editor = $(editor);
        const Paginated = $(paginated);
        const EditorMode = $(editorMode);
        this.annotations.add(this,
            <Editor />,
            <Paginated />,
            <EditorMode />
        );
    }

    protected override $Bound(): void {
        const table = this.table;
        if (table !== undefined && this.catalogue === undefined && (this.is($EditorMode) || this.appendix.length > 0)) {
            const ContentCatalogue = $(contentCatalogue);
            table.annotations.add(this,
                <ContentCatalogue />
            );
            table.annotations.define();
        }
        const Branch = $(branch);
        for (const section of this.sections)
            for (const entry of section.text.find($Paragraph))
                if (entry.annotations.expressed($Branch) === undefined) entry.annotations.append(this, <Branch />);
        for (const chapter of this.text.find($Chapter))
            if (!chapter.is($Cover) && !chapter.is($TableOfContents)) margins(chapter, this);
        super.$Bound();
        const navigation = this.catalogue?.text.find($PartNavigation)[0];
        if (navigation === undefined) return;
        withMargin(navigation, `${this.title?.name ?? ''} / Navigator`, this, NavigatorInteractives);
    }
}

export const Book = $($Book);
$(Book, PublicTheme)(Theme);
