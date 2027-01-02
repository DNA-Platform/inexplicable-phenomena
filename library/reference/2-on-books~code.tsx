import { ReactNode, Suspense } from 'react';
import { $, $Chemical, next } from '@dna-platform/chemistry';
import { $Append, $Book as $PublicBook, $Chapter as $PublicChapter, $Cover, $Figure, $Heading, $Paragraph, $Part, $Referent, $Section, $TableOfContents, $Writing, Paginated as paginated, Theme as PublicTheme } from '@dna-platform/public';
import { $Chapter } from './1-on-chapters~code.tsx';
import { $TableOfContents as $IndexedTableOfContents } from './1.1-on-contents~code.tsx';
import { $Presentation, shownPresentations } from './1.10-on-presentations~code.tsx';
import { $Fold } from './1.4-on-parts~code.tsx';
import { Front as front } from './1.2-on-covers~code.tsx';
import { RunningHead as runningHead } from './1.5-on-running-heads~code.tsx';
import { Theme } from './3.2-on-themes~code.tsx';
import { journey, manuscript, whereabouts } from './3.1-on-journeys~code.tsx';
import { Illustrator as illustrator, PoppedOut, chapterTabs } from './2.4.4-on-listings~code.tsx';
import { appendixOf, fileName } from './2.4.1-on-appendices~code.tsx';
import { $Editor, $EditorMode, Editor as editor, EditorMode as editorMode } from './2.4.3-on-editors~code.tsx';
import { $Branch, $ContentCatalogue, $PartNavigation, Branch as branch, ContentCatalogue as contentCatalogue } from './2.4.2-on-content-catalogues~code.tsx';
import { $Margin, margins, NavigatorInteractives, notes, phone, withMargin, writings } from './1.7-on-margins~code.tsx';
import { opensDiagram, restDiagrams } from './2.3.3-on-abstractions~code.tsx';
import { $Trace, Sentence, focus, interactions, offsetOf, rangeOf, textsOf, trail } from './1.8-on-interactions~code.tsx';
import { ArrowInteractive as arrowInteractive, Interactive as interactive } from './3.3-on-interactives~code.tsx';

type Point = Pick<MouseEvent, 'target' | 'clientX' | 'clientY'>;

export interface Series {
    element: Element | undefined;
    step(by: number): boolean;
}

const isSeries = <Chemical extends object>(chemical: Chemical): chemical is Chemical & Series => 'element' in chemical && 'step' in chemical;

const seriesIn = (writing: $Writing): Series[] => [
    ...[writing, ...writing.annotations].filter(isSeries),
    ...[...writing.text].filter((chemical): chemical is $Section | $Figure => chemical instanceof $Section || chemical instanceof $Figure).flatMap(seriesIn),
];

const onScreen = (element: Element): boolean => {
    const { top, bottom } = element.getBoundingClientRect();
    return element.checkVisibility() && top < innerHeight && bottom > 0;
};

const distance = (element: Element, at: Element | null, line: number): number => {
    const { top, bottom } = element.getBoundingClientRect();
    return element.contains(at) ? -1 : Math.max(top - line, line - bottom, 0);
};

export const linkAt = (event: MouseEvent): string | undefined => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return undefined;
    const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!(anchor instanceof HTMLAnchorElement) || anchor.target !== '') return undefined;
    const url = new URL(anchor.href);
    return url.origin === location.origin && url.pathname === location.pathname && url.hash !== '' ? url.hash : undefined;
};

export const around = (writing: $Writing): $Writing[] => writing.parent instanceof $Writing && writing.parent !== writing ? [writing.parent, ...around(writing.parent)] : [];

export const enclosingPlace = (writing: $Writing): string | undefined =>
    around(writing).find((outer): outer is $Section | $PublicChapter => (outer instanceof $Section || outer instanceof $PublicChapter) && outer.mention !== undefined)?.mention?.identifier;

export const holds = (writing: $Writing, spot: string): boolean =>
    writing.annotations.expressed($Referent)?.identifier === spot
    || [...writing.text].some(chemical => chemical instanceof $Writing && holds(chemical, spot));

export class $Book extends $PublicBook {
    protected _hold?: ReturnType<typeof setTimeout>;
    protected _holding?: $Margin;
    protected _from?: [number, number];
    protected _quiet = false;
    protected _fromWindowMargin = false;
    protected _touched = false;
    protected _lit?: string;
    protected _over?: string;
    protected _pointing?: Element;
    protected _part?: string;
    protected _poppedOut?: $PublicChapter;
    protected _mounted: $PublicChapter[] = [];
    protected _openedEarly: $PublicChapter[] = [];
    protected _at?: Element | [number, number];
    protected _point?: [number, number];
    protected _approaching?: () => void;
    protected _traced?: [string, { trails: Map<string, string[]>; marks: Map<string, [string, number, number][]> }];
    get start(): $PublicChapter | undefined {
        const before = [this.cover, this.synopsis, this.table];
        return this.text.find($PublicChapter).find(chapter => !before.includes(chapter)) ?? this.table;
    }
    get editing(): boolean { return this.annotations.expressed($Editor)?.editing === true; }
    get appendix() { return appendixOf(this); }
    get index(): Map<string, $PublicChapter> { return this.table?.annotations.expressed($IndexedTableOfContents)?.index ?? new Map(); }
    get placed(): string { return `${this.title?.name ?? ''} / `; }
    get margins(): $Margin[] {
        return this.marginsIn(this.text.find($Chapter));
    }
    get presentations(): $Presentation[] { return shownPresentations(this.text.find($PublicChapter)); }
    get at(): Element | null {
        if (this._at === undefined) return this.spot === '' ? null : document.getElementById(this.spot);
        return this._at instanceof Element ? this._at : document.elementFromPoint(...this._at);
    }
    get tabs(): Series {
        return { element: document.querySelector('.pd-illustrator') ?? undefined, step: by => this.moveTab(by) };
    }
    get series(): Series[] {
        const at = this.at;
        const tabs = this.tabs;
        if (this._poppedOut !== undefined || at !== null && tabs.element?.contains(at) === true) return [tabs];
        const line = this._at === undefined ? innerHeight / 2 : this._at instanceof Element ? this._at.getBoundingClientRect().top : this._at[1];
        const open = this.bookmark ?? this.cover;
        const shown = (open === undefined ? [] : seriesIn(open)).flatMap(series => series.element !== undefined && onScreen(series.element) ? [{ series, element: series.element, far: distance(series.element, at, line) }] : []);
        shown.sort((one, other) => one.far - other.far || (one.element.contains(other.element) ? 1 : -1));
        return [...shown.map(({ series }) => series), tabs];
    }
    get catalogue(): $ContentCatalogue | undefined { return this.table?.annotations.expressed($ContentCatalogue); }
    get sections(): $Section[] {
        const sections = this.table?.text.find($Section) ?? [];
        return sections.flatMap(section => [section, ...section.text.find($Section)]);
    }
    get spot(): string { return whereabouts.spot; }
    override get $bookmark(): string | undefined { return super.$bookmark; }
    override set $bookmark(value: string | undefined) {
        const [chapter, spot] = this.chapterAt(value ?? '');
        const address = chapter?.mention?.identifier ?? value;
        if (chapter !== undefined && spot !== '') history.replaceState(null, '', address);
        if (chapter !== undefined && chapter !== this.cover && !this._mounted.includes(chapter)) this._openedEarly = [...this._openedEarly, chapter];
        const isMadeAgain = super.$bookmark === undefined && spot === '' && manuscript.spot !== '';
        this.openAt(address, isMadeAgain && chapter !== undefined && holds(chapter, manuscript.spot) ? manuscript.spot : spot);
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
            if (editing && chemical instanceof $Chapter && chemical !== open && chemical !== table && !this._mounted.includes(chemical)) return null;
            const Chemical = $(chemical);
            if (!(chemical instanceof $Chapter) || chemical === this.cover || chemical === table) return <Chemical key={index} />;
            return (
                <Suspense key={this._openedEarly.includes(chemical) ? `${index} early` : index}>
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
        if (!this._fromWindowMargin || !this.inWindowMargin(event.target)) return;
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
        if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
            this.focusPage();
            return;
        }
        const step = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
        if (step === 0) return;
        if (this.series.some(series => series.step(step))) event.preventDefault();
        else if (step < 0) this.back();
        else this.forward();
    }

    enter(target: EventTarget | null): void {
        if (target instanceof Element && !target.classList.contains('pa-page')) this._at = target;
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

    protected inWindowMargin(target: EventTarget | null): boolean {
        return target instanceof Element && target.closest('.pd-chapter, .pd-paragraph, a, button, [role="button"], textarea') === null;
    }

    protected pointAt({ clientX, clientY }: Point): void {
        if (this._point !== undefined && Math.hypot(clientX - this._point[0], clientY - this._point[1]) <= 4) return;
        this._point = [clientX, clientY];
        this._at = this._point;
        if (document.activeElement?.tagName === 'IFRAME') (document.activeElement as HTMLElement).blur();
    }

    protected focusPage(): void {
        if (this._at instanceof Element || this._poppedOut !== undefined) return;
        const page = document.querySelector<HTMLElement>('.pa-page.pa-open');
        if (page === null || page.contains(document.activeElement)) return;
        page.tabIndex = -1;
        page.focus({ preventScroll: true });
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
        this._point = undefined;
        this.pointAt(event);
        clearTimeout(this._hold);
        this._quiet = false;
        this._fromWindowMargin = this.inWindowMargin(event.target);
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
        this.pointAt(event);
        if (this._from === undefined || Math.hypot(event.clientX - this._from[0], event.clientY - this._from[1]) <= 4) return;
        clearTimeout(this._hold);
        this._from = undefined;
    }

    focusAt(event: PointerEvent): void {
        if (interactions.plain || event.pointerType === 'touch') return;
        focus.point(event.buttons === 0 ? this.sentenceAt(event) : undefined);
    }

    sentenceAt(event: Point): Sentence | undefined {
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
        const inWireframe = element !== null && element.closest('.pd-wireframe') !== null;
        const lit = word === undefined ? undefined : `${doing === undefined ? 'word' : 'doing'} ${word} ${inWireframe}`;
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
        if (inWireframe) return;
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
        if (this._touched) this.light(null);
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
        requestAnimationFrame(() => {
            this.catalogue?.locate();
            requestAnimationFrame(() => this.place());
        });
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
        if (element?.checkVisibility({ visibilityProperty: true }) !== true && this.approach(margin.writing, () => this.arrive(margin, kind))) return;
        if (element === null) return;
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
        if (place === undefined) return false;
        const [chapter, spot] = this.chapterAt(place);
        if (chapter === this.bookmark && spot === this.spot) return false;
        this._approaching = arrive;
        this.go(place);
        return true;
    }

    go(address: string | undefined): void {
        if (address === undefined) return;
        const [chapter, spot] = this.chapterAt(address);
        if (chapter === undefined) location.assign(address);
        else if (chapter !== this.bookmark) {
            history.pushState(null, '', address);
            this.$bookmark = address;
        } else if (spot === this.spot) this.turn();
        else this.openAt(this.$bookmark, spot);
    }

    openLink(event: MouseEvent): void {
        const link = linkAt(event);
        if (link === undefined || this.chapterAt(link)[0] !== this.bookmark) return;
        event.preventDefault();
        this.go(link);
    }

    chapterAt(address: string): [$PublicChapter | undefined, string] {
        const home = this.cover?.mention?.identifier ?? '';
        const [path, spot = ''] = decodeURIComponent(address).split('#');
        if (path !== '' && path !== home) return [undefined, ''];
        const chapters = this.text.find($PublicChapter);
        const place = spot === '' ? home : `${home}#${spot}`;
        const chapter = chapters.find(chapter => chapter.mention?.identifier === place);
        return chapter === undefined ? [chapters.find(chapter => holds(chapter, spot)), spot] : [chapter, ''];
    }

    marginsIn(chapters: $PublicChapter[]): $Margin[] {
        return chapters.flatMap(chapter => writings(chapter)).flatMap(writing => writing.annotations.find($Margin));
    }

    restore(chapters: $PublicChapter[] = this._mounted): void {
        for (const margin of this.marginsIn(chapters)) margin.apply();
    }

    place(): void {
        for (const margin of this.margins) margin.arrange(document.getElementById(String(margin.writing?.id.value ?? '')));
    }

    within(event: Point, margin: $Margin): boolean {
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

    protected openAt(address: string | undefined, spot: string): void {
        const turned = address !== this.$bookmark;
        if (!whereabouts.move(spot) && !turned) return;
        restDiagrams();
        this._at = undefined;
        if (turned) super.$bookmark = address;
        else requestAnimationFrame(() => this.turn());
    }

    protected listen(): void {
        if (manuscript.enter(location.search)) {
            manuscript.spot = this.spot;
            history.replaceState(history.state, '', `${location.pathname}${location.hash}`);
        }
        const link = (event: MouseEvent): void => this.openLink(event);
        const press = (event: MouseEvent): void => this.press(event);
        const key = (event: KeyboardEvent): void => this.key(event);
        const down = (event: PointerEvent): void => this.down(event);
        const enter = (event: Event): void => this.enter(event.target);
        const turn = (event: MouseEvent): void => {
            if (!opensDiagram(event)) this.presentations.forEach(presentation => presentation.turnAt(event));
        };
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
        const pages = new ResizeObserver(place);
        for (const page of document.querySelectorAll('.pa-page')) pages.observe(page);
        document.fonts.addEventListener('loadingdone', place);
        phones.addEventListener('change', restore);
        addEventListener('scroll', scrolled, { passive: true });
        addEventListener('pointerover', over);
        for (const kind of ['wheel', 'touchmove', 'keydown']) addEventListener(kind, moved, { passive: true });
        addEventListener('click', press);
        addEventListener('click', link);
        addEventListener('keydown', key);
        addEventListener('pointerdown', down, true);
        addEventListener('focusin', enter);
        addEventListener('pointermove', move);
        addEventListener('pointerup', up, true);
        addEventListener('pointercancel', up, true);
        addEventListener('mouseup', select);
        addEventListener('click', turn, true);
        addEventListener('click', guard, true);
        void this[next]('unmount').then(() => {
            pages.disconnect();
            document.fonts.removeEventListener('loadingdone', place);
            phones.removeEventListener('change', restore);
            removeEventListener('scroll', scrolled);
            removeEventListener('pointerover', over);
            for (const kind of ['wheel', 'touchmove', 'keydown']) removeEventListener(kind, moved);
            removeEventListener('click', press);
            removeEventListener('click', link);
            removeEventListener('keydown', key);
            removeEventListener('pointerdown', down, true);
            removeEventListener('focusin', enter);
            removeEventListener('pointermove', move);
            removeEventListener('pointerup', up, true);
            removeEventListener('pointercancel', up, true);
            removeEventListener('mouseup', select);
            removeEventListener('click', turn, true);
            removeEventListener('click', guard, true);
        });
    }

    protected reopen(kept: string[]): void {
        this._poppedOut = this.bookmark;
        this.$is = [PoppedOut, ...[this.$is].flat()];
        const file = this.bookmark?.annotations.find($Append).find(append => fileName(append) === kept[0]);
        const editor = this.annotations.expressed($Editor);
        if (file !== undefined && editor !== undefined) editor.$openFile = file;
    }

    protected override turn(): void {
        scrollTo(0, 0);
        if (this.spot !== '') document.getElementById(this.spot)?.scrollIntoView();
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
        this.catalogue?.mark();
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
