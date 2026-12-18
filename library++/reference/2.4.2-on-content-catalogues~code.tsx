import { ElementType, ReactNode } from 'react';
import { $, $check, $Chemical, selection } from '@dna-platform/chemistry';
import { $Append, $Content, $Format, $Paragraph, $Part, $Section, $TableOfContents, $Word, $Writing, AnnotationSpecification, ContainerProps, specify } from '@dna-platform/public';
import { $Chapter } from './1-on-chapters~code.tsx';
import { $Fold, $PartCover, Folder, Toggle as toggle } from './1.4-on-parts~code.tsx';
import { Label as label } from './1.5-on-running-heads~code.tsx';
import { $Listing } from './2.4.4-on-listings~code.tsx';
import { $Editor } from './2.4.3-on-editors~code.tsx';
import { $Option, Tab as tab } from './2.4.6-on-switches~code.tsx';
import { AnnotationCatalogue as annotationCatalogue } from './2.4.7-on-annotation-catalogues~code.tsx';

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
        return this.$file === undefined ? '' : `${this.$file.$identifier}${this.$file.$type}`;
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
    get standing(): boolean { return this.open; }
    get editor(): $Editor | undefined { return this.book?.annotations.expressed($Editor); }
    get meant(): $Chapter | undefined {
        const entry = this.parent;
        const identifier = entry instanceof $Writing ? entry.annotations.expressed($Content)?.identifier : undefined;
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
    get places(): $Chapter[] {
        const covers = this.covers;
        return covers.length > 0 ? covers : this.chapters;
    }
    get at(): number {
        if (this.covers.length === 0) {
            const open = this.book?.bookmark;
            return this.chapters.findIndex(chapter => chapter === open);
        }
        const name = this.chapter?.annotations.expressed($ContentCatalogue)?.name ?? '';
        return name === '' ? -1 : this.covers.findIndex(cover => cover.annotations.expressed($Part)?.name === name);
    }

    override write(): ReactNode {
        const places = this.places;
        const at = this.at;
        const Label = $(label);
        const Turn = $(turn);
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
    override style = selection.div`
        & > .pd-parts, & > .pd-annotation-catalogue, .pd-files, a.pd-canonical-interactive, .pd-toggle { display: none; }
        .pd-book.pa-editing &:has(> .pd-annotation-catalogue:not(:empty)) { display: flex; flex-direction: column; height: 100%; }
        .pd-book.pa-editing &:has(> .pd-annotation-catalogue:not(:empty)) > :not(.pd-parts, .pd-annotation-catalogue) { flex: 0 0 auto; max-height: 60%; min-height: 0; overflow-y: auto; scrollbar-width: none; overscroll-behavior: contain; }
        .pd-book.pa-editing & > .pd-annotation-catalogue:not(:empty) { display: block; flex: 0 1 auto; min-height: 0; margin: auto 0 0; padding: 0 0 10px; overflow-y: auto; scrollbar-width: thin; scrollbar-color: color-mix(in srgb, ${({ theme }) => theme.ink} 18%, ${({ theme }) => theme.paper}) transparent; overscroll-behavior: contain; border-block-start: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 7%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-catalogue-head + * { margin-block-start: 6px; }
        .pd-book.pa-editing & .pd-annotation-catalogue .pd-interactive { position: relative; padding: 0; border: 0; background: none; font: inherit; letter-spacing: inherit; color: inherit; text-align: start; cursor: pointer; }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns { display: flex; gap: 2px; letter-spacing: 0; }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns > .pd-interactive { width: 13px; height: 22px; color: color-mix(in srgb, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns > .pd-interactive::before { content: ''; position: absolute; top: 6px; left: 2px; width: 8px; height: 10px; background: currentColor; -webkit-mask: var(--turn) center / 8px 10px no-repeat; mask: var(--turn) center / 8px 10px no-repeat; }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns > .pd-interactive:first-child::before { --turn: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 10'%3E%3Cpath d='M7 1L1.5 5L7 9z'/%3E%3C/svg%3E"); }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns > .pd-interactive:last-child::before { --turn: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 10'%3E%3Cpath d='M1 1L6.5 5L1 9z'/%3E%3C/svg%3E"); }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns > .pd-interactive:is(:hover, :focus-visible) { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-catalogue-section { display: block; height: 22px; padding: 0 12px 0 1.5rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: color-mix(in srgb, ${({ theme }) => theme.ink} 52%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-catalogue-entry { position: relative; display: flex; align-items: center; height: 22px; padding: 0 12px 0 calc(1.5rem + 4px); border-inline-start: 2px solid transparent; white-space: nowrap; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:first-child { flex: none; width: 16px; height: 22px; margin-inline-end: 4px; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:nth-child(2) { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:first-child::before, .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:first-child::after { content: ''; position: absolute; box-sizing: border-box; transition: opacity .12s ease; }
        .pd-book.pa-editing & .pd-catalogue-note > .pd-interactive:first-child::before { top: 6px; left: 3px; width: 10px; height: 10px; border: 1px solid color-mix(in oklch, ${({ theme }) => theme.holdingInk} 68%, ${({ theme }) => theme.dougsTiffanyBlue}); background: ${({ theme }) => theme.dougsTiffanyBlue}; box-shadow: inset 0 0 0 2px ${({ theme }) => theme.paper}; }
        .pd-book.pa-editing & .pd-catalogue-highlight > .pd-interactive:first-child::before { top: 8px; left: 2px; width: 12px; height: 6px; border-radius: 1px; background: ${({ theme }) => theme.dougsHighlighterBlue}; box-shadow: inset 0 -1px 0 color-mix(in oklch, ${({ theme }) => theme.dougsTiffanyBlue} 55%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-catalogue-bookmark > .pd-interactive:first-child::before { top: 5px; left: 4px; width: 8px; height: 11px; background: ${({ theme }) => theme.dougsTiffanyBlue}; -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 16'%3E%3Cpath d='M1.5 1.2h9v13.2L6 11.2l-4.5 3.2z'/%3E%3C/svg%3E") center / 8px 11px no-repeat; mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 16'%3E%3Cpath d='M1.5 1.2h9v13.2L6 11.2l-4.5 3.2z'/%3E%3C/svg%3E") center / 8px 11px no-repeat; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:first-child::after { top: 5px; left: 2px; width: 12px; height: 12px; border: 1px solid ${({ theme }) => theme.visualStudioCodeRedLight}; background: linear-gradient(45deg, transparent calc(50% - .6px), ${({ theme }) => theme.visualStudioCodeRedLight} calc(50% - .6px), ${({ theme }) => theme.visualStudioCodeRedLight} calc(50% + .6px), transparent calc(50% + .6px)) center / 6px 6px no-repeat, linear-gradient(-45deg, transparent calc(50% - .6px), ${({ theme }) => theme.visualStudioCodeRedLight} calc(50% - .6px), ${({ theme }) => theme.visualStudioCodeRedLight} calc(50% + .6px), transparent calc(50% + .6px)) center / 6px 6px no-repeat; opacity: 0; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:first-child:is(:hover, :focus-visible)::before { opacity: 0; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:first-child:is(:hover, :focus-visible)::after { opacity: 1; }
        .pd-book.pa-editing & .pd-catalogue-figure { flex: none; margin-inline-start: .6em; font-size: 12px; color: color-mix(in srgb, ${({ theme }) => theme.ink} 45%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-catalogue-entry:is(:hover, .pa-here) { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-catalogue-entry.pa-here { border-inline-start-color: ${({ theme }) => theme.link}; }
        .pd-book.pa-editing & { font: 400 13px/22px ${({ theme }) => theme.font}; color: color-mix(in srgb, ${({ theme }) => theme.ink} 78%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-parts:not(:empty), .pd-book.pa-editing & .pd-catalogue-head { position: sticky; top: 0; z-index: 1; display: flex; flex-wrap: nowrap; align-items: center; min-height: 33px; margin: 0; padding: 0 10px 0 1.5rem; background: ${({ theme }) => theme.tint}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({ theme }) => theme.ink} 7%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing.pa-paper & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-paper & .pd-catalogue-head { background: ${({ theme }) => theme.paper}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({ theme }) => theme.ink} 8%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing.pa-band & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-band & .pd-catalogue-head { box-shadow: none; }
        .pd-book.pa-editing.pa-rule & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-rule & .pd-catalogue-head { background: ${({ theme }) => theme.paper}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({ theme }) => theme.dougsTiffanyBlue} 70%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing.pa-wash & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-wash & .pd-catalogue-head { background: ${({ theme }) => theme.paper}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({ theme }) => theme.ink} 6%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > :not(.pd-parts) { padding: 10px 12px 14px 1.5rem; }
        .pd-book.pa-editing & > .pd-parts > .pd-navigator-interactives { order: 3; flex: none; margin-inline: .3em -6px; }
        .pd-book.pa-editing & > .pd-parts > .pd-note { order: 3; flex-basis: 100%; margin-block: 2px 10px; }
        .pd-book.pa-editing & > .pd-parts .pd-label, .pd-book.pa-editing & .pd-catalogue-head .pd-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; font-weight: normal; letter-spacing: .04em; opacity: 1; color: color-mix(in srgb, ${({ theme }) => theme.ink} 70%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-parts .pd-turns, .pd-book.pa-editing & .pd-catalogue-head .pd-turns { order: 2; margin-inline-start: auto; font-size: 11px; white-space: nowrap; letter-spacing: .3em; }
        .pd-book.pa-editing & > .pd-parts .pd-turn { color: color-mix(in srgb, ${({ theme }) => theme.ink} 25%, ${({ theme }) => theme.paper}); text-decoration: none; }
        .pd-book.pa-editing & > .pd-parts .pd-turn[href] { color: color-mix(in srgb, ${({ theme }) => theme.ink} 60%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-parts .pd-turn[href]:hover { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-section { margin: 0; }
        .pd-book.pa-editing & .pd-section .pd-heading, .pd-book.pa-editing & .pd-section .pd-paragraph { display: block; margin: 0; padding: 0; font: inherit; color: color-mix(in srgb, ${({ theme }) => theme.ink} 78%, ${({ theme }) => theme.paper}); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .pd-book.pa-editing & .pd-section > :first-child { display: block; }
        .pd-book.pa-editing & .pd-toggle { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 22px; vertical-align: top; cursor: pointer; color: color-mix(in srgb, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-toggle::before { content: ''; box-sizing: border-box; width: 6px; height: 6px; margin: 0 0 3px; border: solid currentColor; border-width: 0 1.2px 1.2px 0; transform: rotate(45deg); }
        .pd-book.pa-editing & .pd-toggle[aria-expanded='false']::before { margin: 0 2px 0 0; transform: rotate(-45deg); }
        .pd-book.pa-editing & .pd-toggle:hover { color: ${({ theme }) => theme.ink}; }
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
    protected get layer(): ElementType {
        if (this._layer !== undefined) return this._layer;
        const Style = this.style as ElementType;
        const [head, catalogue] = [...this.text];
        const Head = $(head);
        const Catalogue = $(catalogue);
        return this._layer = ({ className, children }: { className?: string; children?: ReactNode }) => (
            <Style className={className}>
                <Head />
                {children}
                <Catalogue />
            </Style>
        );
    }

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-content-catalogue');
        writing.containers.add(this, this.layer);
        const open = this.section;
        const opened = this.parts.find(section => [...section.classes].includes('pa-open'));
        if (opened === open) return;
        opened?.classes.revert(writing);
        open?.classes.add(writing, 'pa-open');
    }

    override erase(writing: $Writing): void {
        writing.containers.revert(this);
        writing.classes.revert(this);
    }

    protected override $Define(): void {
        super.$Define();
        const PartNavigation = $(partNavigation);
        const AnnotationCatalogue = $(annotationCatalogue);
        this.text.add(this,
            <PartNavigation />,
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
    @specify('a content catalogue is said of a table of contents')
    $saidOfATableOfContents(writing: $Writing): void {
        $check(writing instanceof $Chapter && writing.is($TableOfContents), 'a content catalogue is said of a table of contents, and this is not one');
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
