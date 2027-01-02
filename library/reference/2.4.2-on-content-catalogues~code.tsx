import { ElementType, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { $, $Atom, $check, $Chemical, selection } from '@dna-platform/chemistry';
import { $Append, $Content, $Format, $Paragraph, $Parenthetical, $Part, $Section, $TableOfContents, $Word, $Writing, AnnotationSpecification, ContainerProps, specify } from '@dna-platform/public';
import { $Chapter } from './1-on-chapters~code.tsx';
import { $Fold, $PartCover, Folder, Toggle as toggle } from './1.4-on-parts~code.tsx';
import { Label as label } from './1.5-on-running-heads~code.tsx';
import { $Listing } from './2.4.4-on-listings~code.tsx';
import { $Editor } from './2.4.3-on-editors~code.tsx';
import { $Option, Tab as tab } from './2.4.6-on-switches~code.tsx';
import { $AnnotationCatalogue, AnnotationCatalogue as annotationCatalogue } from './2.4.7-on-annotation-catalogues~code.tsx';
import { fileName } from './2.4.1-on-appendices~code.tsx';
import { $SectionCatalogue, SectionCatalogue as sectionCatalogue } from './2.4.9-on-section-catalogues~code.tsx';
import { SwapInteractive as swapInteractive } from './3.3-on-interactives~code.tsx';

export class $Arrangement extends $Atom {
    split = 0;
    swapped = false;
    folded = '';
    get closed(): string[] {
        try {
            return JSON.parse(this.folded || '[]');
        } catch {
            return [];
        }
    }

    fold(group: string, closed = !this.closed.includes(group)): void {
        const others = this.closed.filter(one => one !== group);
        const now = JSON.stringify(closed ? [...others, group] : others);
        if (now !== (this.folded || '[]')) this.folded = now;
    }
}

export const arrangement = new $Arrangement();

export class $Leaf extends $Word {
    $branch: $Branch | undefined = undefined;
    $file: $Append | undefined = undefined;
    get on(): boolean { return this.$branch?.open === true && this.$branch.openFile === this.$file; }

    $Leaf(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'a');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ href: this.$branch?.meant?.mention?.identifier, 'aria-current': this.on, onClick: () => this.press(), ...props });
    }

    override write(): ReactNode {
        return this.$file === undefined ? '' : fileName(this.$file);
    }

    press(): void {
        this.$branch?.press(this.$file);
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-leaf');
    }
}

export class $PageLeaf extends $Leaf {
    override get on(): boolean { return false; }

    override write(): ReactNode {
        return '☐';
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.remove(this, 'pd-leaf');
        this.classes.add(this, 'pd-canonical-interactive');
    }
}

export class $Branch extends $Format implements Folder {
    $shut: boolean | undefined = undefined;
    get standing(): boolean { return false; }
    get editor(): $Editor | undefined { return this.book?.annotations.expressed($Editor); }
    get meant(): $Chapter | undefined {
        const entry = this.parent;
        if (!(entry instanceof $Writing) || entry.is($Parenthetical)) return undefined;
        const [named] = [entry, ...entry.text.find($Word)].filter(writing => writing.annotations.expressed($Content) !== undefined);
        const identifier = named?.annotations.expressed($Content)?.identifier;
        if (identifier === undefined || identifier === '') return undefined;
        return this.book?.text.find($Chapter).find(chapter => chapter.mention?.identifier === identifier);
    }
    get files(): $Append[] { return this.meant?.text.find($Listing)[0]?.files ?? []; }
    get open(): boolean {
        const chapter = this.meant;
        return chapter !== undefined && this.book?.bookmark === chapter;
    }
    get openFile(): $Append | undefined {
        const files = this.files;
        const wanted = this.editor?.$openFile;
        return wanted !== undefined && files.includes(wanted) ? wanted : files[0];
    }

    $Branch(...chemicals: $Chemical[]) {
        this.$Format(...chemicals);
        const Leaf = $(leaf);
        const PageLeaf = $(pageLeaf);
        const Toggle = $(toggle);
        this.style = ({ className, children }: { className?: string; children?: ReactNode }) => {
            const files = this.files;
            if (this.meant === undefined)
                return (
                    <div className={className}>
                        {children}
                    </div>
                );
            if (files.length < 2)
                return (
                    <div className={className}>
                        <PageLeaf
                            branch={this}
                            file={files[0]}
                        />
                        {children}
                    </div>
                );
            return (
                <div className={`${className ?? ''} pd-folder`}>
                    <Toggle folder={this} />
                    {children}
                    <span className="pd-files">
                        {files.map(file => (
                            <span
                                key={`${file.$identifier}${file.$type}`}
                                className="pd-file"
                            >
                                <PageLeaf
                                    branch={this}
                                    file={file}
                                />
                                <Leaf
                                    branch={this}
                                    file={file}
                                />
                            </span>
                        ))}
                    </span>
                </div>
            );
        };
    }

    press(file: $Append | undefined): void {
        const editor = this.editor;
        if (editor !== undefined && file !== undefined) editor.$openFile = file;
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-branch');
        const book = this.book;
        if (book === undefined) return;
        const open = this.open;
        const lit = [...writing.classes].includes('pa-open');
        if (open && !lit) writing.classes.add(book, 'pa-open');
        if (!open && lit) writing.classes.revert(book);
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

export class $Turn extends $Word {
    $chapter: $Chapter | undefined = undefined;

    $Turn(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'a');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ href: this.$chapter?.mention?.identifier, ...props });
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-turn');
    }
}

export class $PartNavigation extends $Paragraph {
    get covers(): $Chapter[] {
        return this.book?.text.find($Chapter).filter(chapter => chapter.annotations.expressed($PartCover) !== undefined) ?? [];
    }
    get chapters(): $Chapter[] {
        return this.book?.text.find($Chapter).filter(chapter => chapter.numbered) ?? [];
    }
    get gathered(): boolean {
        return this.covers.length > 0 && this.chapters.every(chapter => chapter.annotations.expressed($Part) !== undefined);
    }
    get places(): $Chapter[] {
        return this.gathered ? this.covers : this.chapters;
    }
    get at(): number {
        if (!this.gathered) {
            const open = this.book?.bookmark;
            return this.chapters.findIndex(chapter => chapter === open);
        }
        const name = this.chapter?.annotations.expressed($ContentCatalogue)?.name ?? '';
        return name === '' ? -1 : this.covers.findIndex(cover => cover.annotations.expressed($Part)?.name === name);
    }
    get navigator(): $ContentCatalogue | undefined { return this.chapter?.annotations.expressed($ContentCatalogue); }

    override write(): ReactNode {
        const places = this.places;
        const at = this.at;
        const swapped = arrangement.swapped;
        const Label = $(label);
        const Turn = $(turn);
        const SwapInteractive = $(swapInteractive);
        return (
            <>
                <Label>
                    contents
                </Label>
                {places.length === 0 ? null : (
                    <span className="pd-turns">
                        <Turn chapter={at < 1 ? undefined : places[at - 1]}>
                            ◁
                        </Turn>
                        <Turn chapter={places[at + 1]}>
                            ▷
                        </Turn>
                    </span>
                )}
                <SwapInteractive
                    label={swapped ? 'Move the contents up' : 'Move the contents down'}
                    state={swapped ? 'up' : 'down'}
                    press={() => this.navigator?.swap()}
                />
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-parts');
    }
}

export class $ContentCatalogue extends $Format {
    specification = new ContentCatalogueSpecification();
    override style = selection.div.withConfig({ componentId: 'content-catalogue-style' })`
        & > .pd-parts, & > .pd-annotation-catalogue, & > .pd-divider, .pd-section-catalogue, .pd-files, a.pd-canonical-interactive, .pd-toggle { display: none; }
        .pd-book.pa-editing &:has(> .pd-annotation-catalogue:not(:empty)) { display: grid; grid-template-rows: auto minmax(0, 1fr) 9px fit-content(30%); grid-template-areas: 'head' 'tree' 'divider' 'annotations'; height: 100%; }
        .pd-book.pa-editing &[data-split]:has(> .pd-annotation-catalogue:not(:empty)) { grid-template-rows: auto minmax(0, 1fr) 9px minmax(0, calc((1 - var(--split)) * 100% - 9px)); }
        .pd-book.pa-editing &[data-swapped]:has(> .pd-annotation-catalogue:not(:empty)) { grid-template-rows: minmax(0, calc(var(--split, .5) * 100%)) 9px auto minmax(0, 1fr); grid-template-areas: 'annotations' 'divider' 'head' 'tree'; }
        .pd-book.pa-editing &:has(> .pd-annotation-catalogue:not(:empty)) > .pd-parts { grid-area: head; }
        .pd-book.pa-editing &:has(> .pd-annotation-catalogue:not(:empty)) > .pd-places { grid-area: tree; min-height: 0; overflow-y: auto; scrollbar-width: none; overscroll-behavior: contain; }
        .pd-book.pa-editing & > .pd-annotation-catalogue:not(:empty) { display: block; grid-area: annotations; min-height: 0; margin: 0; padding: 0 0 10px; overflow-y: auto; scrollbar-width: thin; scrollbar-color: color-mix(in srgb, ${({ theme }) => theme.ink} 18%, ${({ theme }) => theme.paper}) transparent; overscroll-behavior: contain; }
        .pd-book.pa-editing &:has(> .pd-annotation-catalogue:not(:empty)) > .pd-divider { display: block; grid-area: divider; position: relative; cursor: row-resize; touch-action: none; outline: 0; }
        .pd-book.pa-editing & > .pd-divider::before { content: ''; position: absolute; inset-inline: 0; inset-block-start: 4px; block-size: 1px; background: color-mix(in srgb, ${({ theme }) => theme.ink} 9%, ${({ theme }) => theme.paper}); transition: background .15s ease; }
        .pd-book.pa-editing & > .pd-divider::after { content: ''; position: absolute; inset-block-start: 3px; inset-inline-start: 50%; inline-size: 28px; block-size: 3px; margin-inline-start: -14px; border-radius: 2px; background: color-mix(in srgb, ${({ theme }) => theme.ink} 32%, ${({ theme }) => theme.paper}); opacity: 0; transition: opacity .15s ease; }
        .pd-book.pa-editing & > .pd-divider:is(:hover, :focus-visible, :active)::before { background: color-mix(in srgb, ${({ theme }) => theme.dougsTiffanyBlue} 65%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-divider:is(:hover, :focus-visible, :active)::after { opacity: 1; }
        .pd-book.pa-editing & .pd-swap-interactive { position: relative; display: grid; place-items: center; order: 4; flex: none; width: 16px; height: 22px; margin-inline: 6px -4px; padding: 0; border: 0; background: none; color: color-mix(in srgb, ${({ theme }) => theme.ink} 50%, ${({ theme }) => theme.paper}); cursor: pointer; }
        .pd-book.pa-editing & .pd-swap-interactive:is(:hover, :focus-visible) { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-swap-interactive > .pd-tip, .pd-book.pa-editing & .pd-catalogue-head .pd-turns .pd-tip { inset-inline: auto -4px; transform: none; }
        .pd-book.pa-editing &:not(:has(> .pd-annotation-catalogue:not(:empty))) .pd-swap-interactive { display: none; }
        .pd-book.pa-editing & .pd-catalogue-head + * { margin-block-start: 6px; }
        .pd-book.pa-editing & .pd-annotation-catalogue .pd-interactive { position: relative; padding: 0; border: 0; background: none; font: inherit; letter-spacing: inherit; color: inherit; text-align: start; cursor: pointer; }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns { display: flex; gap: 2px; letter-spacing: 0; }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns > .pd-interactive { display: grid; place-items: center; width: 13px; height: 22px; color: color-mix(in srgb, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns > .pd-interactive:is(:hover, :focus-visible) { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-catalogue-group { display: block; height: 22px; padding: 0 12px 0 1.5rem; }
        .pd-book.pa-editing & .pd-catalogue-group > .pd-interactive { display: block; box-sizing: border-box; width: 100%; height: 22px; padding-inline-start: 16px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-catalogue-group > .pd-interactive::before { content: ''; position: absolute; inset-block-start: 6px; inset-inline-start: 5px; box-sizing: border-box; width: 6px; height: 6px; border: solid color-mix(in srgb, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); border-width: 0 1.2px 1.2px 0; transform: rotate(45deg); }
        .pd-book.pa-editing & .pd-catalogue-group > .pd-interactive[data-state='closed']::before { inset-block-start: 8px; inset-inline-start: 3px; transform: rotate(-45deg); }
        .pd-book.pa-editing & .pd-catalogue-group > .pd-interactive:is(:hover, :focus-visible) { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-catalogue-group > .pd-interactive:is(:hover, :focus-visible)::before { border-color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-catalogue-entry { position: relative; display: flex; align-items: center; height: 22px; padding: 0 12px 0 calc(1.5rem + 8px); border-inline-start: 2px solid transparent; white-space: nowrap; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-remove-interactive { display: grid; place-items: center start; flex: none; box-sizing: border-box; width: 16px; height: 22px; padding-inline-start: 2px; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:nth-child(2) { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
        .pd-book.pa-editing & .pd-remove-interactive > .pd-shape { grid-area: 1 / 1; transition: opacity .12s ease; }
        .pd-book.pa-editing & .pd-remove-interactive:not(:hover, :focus-visible) > .pd-shape + .pd-shape, .pd-book.pa-editing & .pd-remove-interactive:is(:hover, :focus-visible) > .pd-shape:first-child { opacity: 0; }
        .pd-book.pa-editing & .pd-catalogue-figure { flex: none; margin-inline-start: .6em; font-size: 12px; color: color-mix(in srgb, ${({ theme }) => theme.ink} 45%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-catalogue-entry:is(:hover, .pa-here) { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-catalogue-entry.pa-here { border-inline-start-color: ${({ theme }) => theme.link}; }
        .pd-book.pa-editing & .pd-section-catalogue:not(:empty) { display: block; margin: 0; padding: 0 0 14px; border-block-start: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 7%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-section-catalogue a { color: inherit; text-decoration: none; }
        .pd-book.pa-editing & .pd-section-catalogue .pd-turns { color: color-mix(in srgb, ${({ theme }) => theme.ink} 25%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-section-catalogue .pd-turns > a { color: color-mix(in srgb, ${({ theme }) => theme.ink} 60%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-section-catalogue .pd-turns > a:hover { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-section-catalogue .pd-catalogue-group { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-section-catalogue .pd-catalogue-entry > a { display: flex; flex: 1; align-items: center; min-width: 0; }
        .pd-book.pa-editing & .pd-section-catalogue .pd-catalogue-entry > a::before { content: ''; flex: none; box-sizing: border-box; width: 8px; height: 8px; margin-inline: 4px; border: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 45%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-section-catalogue .pd-catalogue-entry > a > * { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
        .pd-book.pa-editing & .pd-section-catalogue > .pd-folder { display: block; font-family: ${({ theme }) => theme.codeFont}; font-size: .92em; }
        .pd-book.pa-editing & .pd-section-catalogue > .pd-folder:first-child { margin-block-start: 10px; }
        .pd-book.pa-editing & .pd-section-catalogue > .pd-folder > .pd-toggle { display: flex; justify-content: flex-start; width: auto; padding: 0 12px 0 calc(1.5rem - 16px); color: color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-section-catalogue > .pd-folder > .pd-toggle::before { flex: none; margin: 0 5px 3px; color: color-mix(in srgb, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-section-catalogue > .pd-folder > .pd-toggle[aria-expanded='false']::before { margin: 0 6px 0 4px; }
        .pd-book.pa-editing & .pd-section-catalogue > .pd-folder > .pd-toggle:hover { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-section-catalogue .pd-file { display: flex; align-items: center; height: 22px; padding: 0 12px 0 calc(1.5rem + 26px); white-space: nowrap; }
        .pd-book.pa-editing & .pd-section-catalogue .pd-file > a { min-width: 0; overflow: hidden; text-overflow: ellipsis; cursor: pointer; color: color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-section-catalogue .pd-file > a:is(:hover, [aria-pressed='true']) { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & :is(a.pd-canonical-interactive:has(+ a > .pd-paragraph.pa-open), .pd-catalogue-entry.pa-here > a)::before { border-color: oklch(from ${({ theme }) => theme.dougsTiffanyBlue} .58 max(c, .085) h); background: color-mix(in srgb, ${({ theme }) => theme.dougsTiffanyBlue} 45%, transparent); }
        .pd-book.pa-editing & { font: 400 13px/22px ${({ theme }) => theme.font}; color: color-mix(in srgb, ${({ theme }) => theme.ink} 78%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-parts:not(:empty), .pd-book.pa-editing & .pd-catalogue-head { position: sticky; top: 0; z-index: 1; display: flex; flex-wrap: nowrap; align-items: center; min-height: 33px; margin: 0; padding: 0 10px 0 1.5rem; background: ${({ theme }) => theme.tint}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({ theme }) => theme.ink} 7%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing.pa-paper & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-paper & .pd-catalogue-head { background: ${({ theme }) => theme.paper}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({ theme }) => theme.ink} 8%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing.pa-band & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-band & .pd-catalogue-head { box-shadow: none; }
        .pd-book.pa-editing.pa-rule & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-rule & .pd-catalogue-head { background: ${({ theme }) => theme.paper}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({ theme }) => theme.dougsTiffanyBlue} 70%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing.pa-wash & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-wash & .pd-catalogue-head { background: ${({ theme }) => theme.paper}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({ theme }) => theme.ink} 6%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-places > :not(.pd-section-catalogue) { padding: 10px 12px 14px 1.5rem; }
        .pd-book.pa-editing & > .pd-parts > .pd-navigator-interactives { order: 1; flex: none; margin-inline: auto .3em; }
        .pd-book.pa-editing & > .pd-parts > .pd-navigator-interactives > * { opacity: 1; visibility: visible; }
        .pd-book.pa-editing & > .pd-parts:has(> .pd-navigator-interactives) .pd-turns { margin-inline-start: 0; }
        .pd-book.pa-editing & > .pd-parts:has(> .pd-note) { flex-wrap: wrap; }
        .pd-book.pa-editing & > .pd-parts:has(> .pd-note) > :not(.pd-note) { min-block-size: 33px; align-content: center; }
        .pd-book.pa-editing & > .pd-parts > .pd-note { flex: 0 0 calc(100% + 10px + 1.5rem); order: 5; box-sizing: border-box; width: auto; margin: 0 -10px 0 -1.5rem; }
        .pd-book.pa-editing & > .pd-parts .pd-label, .pd-book.pa-editing & .pd-catalogue-head .pd-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; font-weight: normal; letter-spacing: .04em; opacity: 1; color: color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-parts .pd-turns, .pd-book.pa-editing & .pd-catalogue-head .pd-turns { order: 2; margin-inline-start: auto; font-size: 11px; white-space: nowrap; letter-spacing: .3em; }
        .pd-book.pa-editing & > .pd-parts .pd-turn { color: color-mix(in srgb, ${({ theme }) => theme.ink} 25%, ${({ theme }) => theme.paper}); text-decoration: none; }
        .pd-book.pa-editing & > .pd-parts .pd-turn[href] { color: color-mix(in srgb, ${({ theme }) => theme.ink} 60%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-parts .pd-turn[href]:hover { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-section { margin: 0; }
        .pd-book.pa-editing & .pd-section .pd-heading, .pd-book.pa-editing & .pd-section .pd-paragraph { display: block; margin: 0; padding: 0; font: inherit; color: color-mix(in srgb, ${({ theme }) => theme.ink} 78%, ${({ theme }) => theme.paper}); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .pd-book.pa-editing & .pd-section .pd-paragraph:has(> a + a) { display: flex; gap: .3em; }
        .pd-book.pa-editing & .pd-section .pd-paragraph:has(> a + a) > a:first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
        .pd-book.pa-editing & .pd-section > :first-child { display: block; }
        .pd-book.pa-editing & .pd-toggle { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 22px; vertical-align: top; cursor: pointer; color: color-mix(in srgb, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-toggle::before { content: ''; box-sizing: border-box; width: 6px; height: 6px; margin: 0 0 3px; border: solid currentColor; border-width: 0 1.2px 1.2px 0; transform: rotate(45deg); }
        .pd-book.pa-editing & .pd-toggle[aria-expanded='false']::before { margin: 0 2px 0 0; transform: rotate(-45deg); }
        .pd-book.pa-editing & .pd-toggle:hover { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-chapter:has(> .pd-section > :first-child > .pd-heading:not(.pd-fold)) > .pd-section > :first-child:has(> .pd-fold) { margin-inline-start: -16px; }
        .pd-book.pa-editing & .pd-section > :not(:first-child) { display: grid; grid-template-columns: 16px minmax(0, 1fr); align-items: center; margin: 0 0 0 -1.5rem; padding: 0 0 0 calc(1.5rem + 8px); border-inline-start: 2px solid transparent; }
        .pd-book.pa-editing & .pd-section > :not(:first-child):has(.pd-paragraph.pa-open) { border-inline-start-color: ${({ theme }) => theme.link}; }
        .pd-book.pa-editing.pa-wash & .pd-section > :not(:first-child):has(.pd-paragraph.pa-open) { background: color-mix(in srgb, ${({ theme }) => theme.dougsTiffanyBlue} 10%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-section > .pd-section { display: block; margin: 0; padding: 0 0 0 8px; border: 0; }
        .pd-book.pa-editing & .pd-section > .pd-section > :not(:first-child) { margin: 0 0 0 calc(-1.5rem - 8px); padding: 0 0 0 calc(1.5rem + 16px); }
        .pd-book.pa-editing & .pd-section > :first-child:has(.pd-toggle[aria-expanded='false']) ~ * { display: none; }
        .pd-book.pa-editing & .pd-section.pa-open > :first-child .pd-heading, .pd-book.pa-editing & .pd-section:has(> .pd-section.pa-open) > :first-child .pd-heading, .pd-book.pa-editing & .pd-section:not(:has(.pd-fold)) .pd-heading, .pd-book.pa-editing & .pd-section .pd-paragraph.pa-open, .pd-book.pa-editing & .pd-leaf[aria-current='true'] { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & a.pd-canonical-interactive { display: flex; align-items: center; justify-content: center; width: 16px; height: 22px; font-size: 0; color: color-mix(in srgb, ${({ theme }) => theme.ink} 45%, ${({ theme }) => theme.paper}); text-decoration: none; }
        .pd-book.pa-editing & a.pd-canonical-interactive::before { content: ''; box-sizing: border-box; width: 8px; height: 8px; border: 1px solid currentColor; }
        .pd-book.pa-editing & a.pd-canonical-interactive:hover { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-folder > .pd-files { display: block; grid-column: 1 / -1; }
        .pd-book.pa-editing & .pd-folder > .pd-toggle[aria-expanded='false'] ~ .pd-files { display: none; }
        .pd-book.pa-editing & .pd-file { display: grid; grid-template-columns: 16px minmax(0, 1fr); align-items: center; padding: 0 0 0 8px; }
        .pd-book.pa-editing & .pd-leaf { display: block; color: inherit; text-decoration: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    `;
    protected _layer?: ElementType;
    protected _element?: HTMLElement;
    protected _dragging = false;
    get closed(): string[] { return arrangement.closed; }
    get swapped(): boolean { return arrangement.swapped; }
    get share(): number {
        const element = this._element;
        const divider = element?.querySelector(':scope > .pd-divider');
        if (element === undefined || divider === null || divider === undefined || element.clientHeight === 0) return arrangement.split;
        return (divider.getBoundingClientRect().top - element.getBoundingClientRect().top) / element.clientHeight;
    }
    get parts(): $Section[] {
        const sections = this.chapter?.text.find($Section) ?? [];
        return sections.flatMap(section => [section, ...section.text.find($Section)]).filter(section => section.text.find($Fold).length > 0);
    }
    get name(): string {
        const standing = this.chapter?.book?.bookmark?.annotations.expressed($Part)?.name ?? '';
        return standing === '' ? this.parts[0]?.text.find($Fold)[0]?.name ?? '' : standing;
    }
    get section(): $Section | undefined {
        return this.name === '' ? undefined : this.parts.find(section => section.text.find($Fold)[0]?.name === this.name);
    }
    protected get marked(): $Section | undefined { return this.parts.find(section => [...section.classes].includes('pa-open')); }
    protected get layer(): ElementType {
        if (this._layer !== undefined) return this._layer;
        const Style = this.style as ElementType;
        const [head, sections, annotations] = [...this.text];
        const Head = $(head);
        const Sections = $(sections);
        const Annotations = $(annotations);
        return this._layer = ({ className, children }: { className?: string; children?: ReactNode }) => (
            <Style
                className={className}
                ref={(element: HTMLElement | null) => this.hold(element)}
            >
                <Head />
                <div className="pd-places">
                    {children}
                    <Sections />
                </div>
                <span
                    className="pd-divider"
                    role="separator"
                    aria-orientation="horizontal"
                    aria-label="Share the Navigator between the contents and the annotations"
                    tabIndex={0}
                    onPointerDown={event => this.grab(event)}
                    onPointerMove={event => this.drag(event)}
                    onPointerUp={event => this.drop(event)}
                    onKeyDown={event => this.nudge(event)}
                />
                <Annotations />
            </Style>
        );
    }

    mark(): void {
        const writing = this.chapter;
        const open = this.section;
        const marked = this.marked;
        if (writing === undefined || marked === open) return;
        marked?.classes.revert(writing);
        open?.classes.add(writing, 'pa-open');
    }

    hold(element: HTMLElement | null): void {
        if (element === null) return;
        this._element = element;
        this.arrange(arrangement.split);
    }

    arrange(split: number): void {
        const element = this._element;
        if (element === undefined) return;
        element.toggleAttribute('data-swapped', arrangement.swapped);
        element.toggleAttribute('data-split', split > 0);
        if (split > 0) element.style.setProperty('--split', String(split));
        else element.style.removeProperty('--split');
        element.querySelector(':scope > .pd-divider')?.setAttribute('aria-valuenow', String(Math.round(this.share * 100)));
    }

    swap(): void {
        arrangement.split = this.share;
        arrangement.swapped = !arrangement.swapped;
        this.arrange(arrangement.split);
    }

    fold(group: string, closed?: boolean): void {
        arrangement.fold(group, closed);
    }

    locate(): void {
        this.text.find($SectionCatalogue)[0]?.locate();
        this.text.find($AnnotationCatalogue)[0]?.locate();
    }

    release(): void {
        this.text.find($AnnotationCatalogue)[0]?.release();
    }

    grab(event: PointerEvent<HTMLElement>): void {
        if (event.button !== 0) return;
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        this._dragging = true;
    }

    drag(event: PointerEvent<HTMLElement>): void {
        if (this._dragging) this.arrange(this.shareAt(event.clientY));
    }

    drop(event: PointerEvent<HTMLElement>): void {
        if (!this._dragging) return;
        this._dragging = false;
        arrangement.split = this.shareAt(event.clientY);
        this.arrange(arrangement.split);
    }

    nudge(event: KeyboardEvent<HTMLElement>): void {
        const by = event.key === 'ArrowUp' ? -22 : event.key === 'ArrowDown' ? 22 : 0;
        const element = this._element;
        if (by === 0 || element === undefined) return;
        event.preventDefault();
        const box = element.getBoundingClientRect();
        arrangement.split = this.shareAt(box.top + this.share * box.height + 4 + by);
        this.arrange(arrangement.split);
    }

    protected shareAt(y: number): number {
        const element = this._element;
        if (element === undefined || element.clientHeight === 0) return arrangement.split;
        const box = element.getBoundingClientRect();
        const least = 33 + 2 * 22;
        return Math.min(Math.max(y - 4 - box.top, least), box.height - 9 - least) / box.height;
    }

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-content-catalogue');
        writing.containers.add(this, this.layer);
        if (this.marked === undefined) this.mark();
    }

    override erase(writing: $Writing): void {
        writing.containers.revert(this);
        writing.classes.revert(this);
    }

    protected override $Define(): void {
        super.$Define();
        const PartNavigation = $(partNavigation);
        const SectionCatalogue = $(sectionCatalogue);
        const AnnotationCatalogue = $(annotationCatalogue);
        this.text.add(this,
            <PartNavigation />,
            <SectionCatalogue />,
            <AnnotationCatalogue />
        );
    }
}

export class $NavigatorLook extends $Option {
    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $NavigatorLook)
                writing.annotations.express(annotation, false);
    }
}

export class $Whisper extends $NavigatorLook {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-whisper');
    }
}

export class $Paper extends $NavigatorLook {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-paper');
    }
}

export class $Band extends $NavigatorLook {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-band');
    }
}

export class $Rule extends $NavigatorLook {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-rule');
    }
}

export class $Wash extends $NavigatorLook {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-wash');
    }
}

export class $Looks extends $Paragraph {
    override write(): ReactNode {
        const Tab = $(tab);
        const looks = [Whisper, Paper, Band, Rule, Wash];
        return (
            <>
                <Tab
                    annotation={Whisper}
                    family={looks}
                >
                    A Whisper
                </Tab>
                <Tab
                    annotation={Paper}
                    family={looks}
                >
                    B Paper
                </Tab>
                <Tab
                    annotation={Band}
                    family={looks}
                >
                    C Band
                </Tab>
                <Tab
                    annotation={Rule}
                    family={looks}
                >
                    D Rule
                </Tab>
                <Tab
                    annotation={Wash}
                    family={looks}
                >
                    E Wash
                </Tab>
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-looks');
    }
}

export class ContentCatalogueSpecification extends AnnotationSpecification {
    @specify('a content catalogue is an annotation on a table of contents')
    $isOnATableOfContents(writing: $Writing): void {
        $check(writing instanceof $Chapter && writing.is($TableOfContents), 'a content catalogue is an annotation on a table of contents, and this is not one');
    }
}

export const Leaf = $($Leaf);
export const PageLeaf = $($PageLeaf);
export const Branch = $($Branch);
export const Turn = $($Turn);
export const PartNavigation = $($PartNavigation);
export const ContentCatalogue = $($ContentCatalogue);
export const Whisper = $($Whisper);
export const Paper = $($Paper);
export const Band = $($Band);
export const Rule = $($Rule);
export const Wash = $($Wash);
export const Looks = $($Looks);

const leaf = Leaf;
const pageLeaf = PageLeaf;
const turn = Turn;
const partNavigation = PartNavigation;
