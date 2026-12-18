import { ReactNode } from 'react';
import { $, $Chemical, next } from '@dna-platform/chemistry';
import { $Append, $Book as $PublicBook, $Chapter as $PublicChapter, $Cover, $Figure, $Heading, $Paragraph, $Referent, $Section, $TableOfContents, $Writing, Paginated as paginated, Theme as PublicTheme } from '@dna-platform/public';
import { $Chapter } from './1-on-chapters~code.tsx';
import { $Fold } from './1.4-on-parts~code.tsx';
import { Front as front } from './1.2-on-covers~code.tsx';
import { RunningHead as runningHead } from './1.5-on-running-heads~code.tsx';
import { Theme } from './3.2-on-themes~code.tsx';
import { journey } from './3.1-on-journeys~code.tsx';
import { Illustrator as illustrator, PoppedOut, tabsOf } from './2.4.4-on-listings~code.tsx';
import { appendixOf } from './2.4.1-on-appendices~code.tsx';
import { $Editor, $EditorMode, Editor as editor, EditorMode as editorMode } from './2.4.3-on-editors~code.tsx';
import { $Branch, $ContentCatalogue, $PartNavigation, Branch as branch, ContentCatalogue as contentCatalogue } from './2.4.2-on-content-catalogues~code.tsx';
import { $Margin, margins, NavigatorInteractives, notes, withMargin, writings } from './1.7-on-margins~code.tsx';
import { interactions, offsetOf, rangeOf } from './1.8-on-interactions~code.tsx';
import { $AnnotationCatalogue } from './2.4.7-on-annotation-catalogues~code.tsx';

const holds = (writing: $Writing, spot: string): boolean =>
    writing.annotations.expressed($Referent)?.identifier === spot
    || [...writing.text].some(chemical => chemical instanceof $Writing && holds(chemical, spot));

export class $Book extends $PublicBook {
    protected _held?: [string, $PublicChapter | undefined];
    protected _hold?: ReturnType<typeof setTimeout>;
    protected _holding?: $Margin;
    protected _from?: [number, number];
    protected _quiet = false;
    get start() { return this.table; }
    get editing(): boolean { return this.annotations.expressed($Editor)?.editing === true; }
    get appendix() { return appendixOf(this); }
    get placed(): string { return `${this.title?.name ?? ''} / `; }
    get margins(): $Margin[] {
        return this.text.find($Chapter).flatMap(chapter => writings(chapter)).flatMap(writing => writing.annotations.find($Margin));
    }
    get catalogue(): $AnnotationCatalogue | undefined {
        return this.table?.annotations.expressed($ContentCatalogue)?.text.find($AnnotationCatalogue)[0];
    }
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

    $Book(...chemicals: $Chemical[]) {
        super.$Book(...chemicals);
        void this[next]('mount').then(() => {
            this.listen();
            this.restore();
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
            return <Chemical key={index} />;
        });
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
        if (event.key === 'Escape' && [this.$is].flat().includes(PoppedOut)) {
            this.$is = [this.$is].flat().filter(annotation => annotation !== PoppedOut);
            return;
        }
        const step = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
        if (step === 0) return;
        if (this.moveTab(step)) event.preventDefault();
        else if (step < 0) this.back();
        else this.forward();
    }

    moveTab(step: number): boolean {
        const tabs = this.editing ? tabsOf(this.bookmark ?? this.cover) : [];
        const editor = this.annotations.expressed($Editor);
        if (tabs.length < 2 || editor === undefined) return false;
        const at = Math.max(0, editor.$openFile === undefined ? 0 : tabs.indexOf(editor.$openFile));
        const following = document.activeElement?.classList.contains('pd-file-tab') === true;
        editor.$openFile = tabs[(at + step + tabs.length) % tabs.length];
        if (following) requestAnimationFrame(() => requestAnimationFrame(() => this.focusOpenTab()));
        return true;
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
        if (interactions.plain || event.button !== 0 || !event.isPrimary || !(event.target instanceof Element) || event.target.closest('button, textarea') !== null) return;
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
        if (this._from === undefined || Math.hypot(event.clientX - this._from[0], event.clientY - this._from[1]) <= 4) return;
        clearTimeout(this._hold);
        this._from = undefined;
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
        if (interactions.plain || selection === null || selection.isCollapsed || selection.rangeCount === 0) return;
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
        const places = [margin.$place, ...this.boundTo(margin).map(one => one.$place)];
        this.applyAt(interactions.change(places.map(place => [place, 'fold', folded ? undefined : place === margin.$place ? '' : margin.$place])));
    }

    bookmarkAt(margin: $Margin): void {
        const set = interactions.content(margin.$place, 'bookmark') !== undefined;
        const others = Object.keys(interactions.all).filter(place => place !== margin.$place && place.startsWith(this.placed) && interactions.content(place, 'bookmark') !== undefined);
        this.applyAt(interactions.change([...others.map((place): [string, string, undefined] => [place, 'bookmark', undefined]), [margin.$place, 'bookmark', set ? undefined : '']]));
    }

    reset(margin: $Margin): void {
        const bound = this.boundTo(margin).map(one => one.$place);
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
        for (const one of order.slice(order.indexOf(writing) + 1)) {
            if (!(one instanceof $Paragraph)) break;
            bound.push(...one.annotations.find($Margin));
        }
        return bound;
    }

    visit(margin: $Margin, kind = ''): void {
        const figure = interactions.content(margin.$place, 'fold');
        if (figure !== undefined && figure !== '') {
            const folded = this.margins.find(one => one.$place === figure);
            if (folded !== undefined) this.fold(folded);
        }
        for (let one = margin.writing; one !== undefined && one.parent instanceof $Writing && one.parent !== one && !(one instanceof $Chapter); one = one.parent) {
            if (!(one.parent instanceof $Section)) continue;
            const heading = one.parent.text.find($Heading)[0]?.annotations.find($Margin)[0];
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

    restore(): void {
        for (const margin of this.margins) margin.apply();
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
        let locating = 0;
        const scrolled = (): void => {
            cancelAnimationFrame(locating);
            locating = requestAnimationFrame(() => this.catalogue?.locate());
        };
        const moved = (event: Event): void => {
            if (!(event.target instanceof Element) || event.target.closest('.pd-annotation-catalogue') === null) this.catalogue?.release();
        };
        const pages = new ResizeObserver(place);
        for (const page of document.querySelectorAll('.pa-page')) pages.observe(page);
        document.fonts.addEventListener('loadingdone', place);
        addEventListener('scroll', scrolled, { passive: true });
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
            removeEventListener('scroll', scrolled);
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
        this.$is = [PoppedOut, ...[this.$is].flat()];
        const file = this.bookmark?.annotations.find($Append).find(append => `${append.$identifier}${append.$type}` === kept[0]);
        const editor = this.annotations.expressed($Editor);
        if (file !== undefined && editor !== undefined) editor.$openFile = file;
    }

    protected override turn(): void {
        scrollTo(0, 0);
        if (this.spot !== undefined && this.bookmark?.mention?.identifier !== this.$bookmark) document.getElementById(this.spot)?.scrollIntoView();
        if (this.$bookmark !== undefined) journey.arrive(this.$bookmark);
        const [place, ...kept] = journey.opening.split('\n');
        if (place !== '' && place === this.$bookmark) {
            journey.opening = '';
            this.reopen(kept);
        }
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
        if (table !== undefined && table.annotations.expressed($ContentCatalogue) === undefined && (this.is($EditorMode) || this.appendix.length > 0)) {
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
        const navigation = table?.annotations.expressed($ContentCatalogue)?.text.find($PartNavigation)[0];
        if (navigation === undefined) return;
        withMargin(navigation, `${this.title?.name ?? ''} / Navigator`, this, NavigatorInteractives);
    }
}

export const Book = $($Book);
$(Book, PublicTheme)(Theme);
