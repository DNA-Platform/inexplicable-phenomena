import { ReactNode } from 'react';
import { $, $Chemical, next } from '@dna-platform/chemistry';
import { $Append, $Book as $PublicBook, $Chapter as $PublicChapter, $Cover, $Paragraph, $Referent, $Section, $TableOfContents, $Writing, Paginated as paginated, Theme as PublicTheme } from '@dna-platform/public';
import { $Chapter } from './1-on-chapters~code.tsx';
import { $Fold } from './1.4-on-parts~code.tsx';
import { Front as front } from './1.2-on-covers~code.tsx';
import { RunningHead as runningHead } from './1.5-on-running-heads~code.tsx';
import { Theme } from './3.2-on-themes~code.tsx';
import { journey } from './3.1-on-journeys~code.tsx';
import { Illustrator as illustrator, PoppedOut, tabsOf } from './2.4.4-on-listings~code.tsx';
import { appendixOf } from './2.4.1-on-appendices~code.tsx';
import { $Editor, $EditorMode, Editor as editor, PageMode as pageMode } from './2.4.3-on-editors~code.tsx';
import { $Branch, $ContentTree, $PartNavigation, Branch as branch, ContentTree as contentTree } from './2.4.2-on-content-trees~code.tsx';
import { margins, withMargin, withNotesSwitch } from './1.7-on-margins~code.tsx';

const holds = (writing: $Writing, spot: string): boolean =>
    writing.annotations.expressed($Referent)?.identifier === spot
    || [...writing.text].some(chemical => chemical instanceof $Writing && holds(chemical, spot));

export class $Book extends $PublicBook {
    protected _held?: [string, $PublicChapter | undefined];
    get start() { return this.table; }
    get editing(): boolean { return this.annotations.expressed($Editor)?.editing === true; }
    get appendix() { return appendixOf(this); }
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
        void this[next]('mount').then(() => this.listen());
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
        addEventListener('click', press);
        addEventListener('keydown', key);
        void this[next]('unmount').then(() => {
            removeEventListener('click', press);
            removeEventListener('keydown', key);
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
        const PageMode = $(pageMode);
        this.annotations.add(this,
            <Editor />,
            <Paginated />,
            <PageMode />
        );
    }

    protected override $Bound(): void {
        const table = this.table;
        if (table !== undefined && table.annotations.expressed($ContentTree) === undefined && (this.is($EditorMode) || this.appendix.length > 0)) {
            const ContentTree = $(contentTree);
            table.annotations.add(this,
                <ContentTree />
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
        const navigation = table?.annotations.expressed($ContentTree)?.text.find($PartNavigation)[0];
        if (navigation === undefined) return;
        withMargin(navigation, `${this.title?.name ?? ''} / Navigator`, this);
        withNotesSwitch(navigation, this);
    }
}

export const Book = $($Book);
$(Book, PublicTheme)(Theme);
