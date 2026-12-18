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
        const name = this.chapter?.annotations.expressed($ContentTree)?.name ?? '';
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
                    content catalogue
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

export class $ContentTree extends $Format {
    specification = new ContentTreeSpecification();
    override style = selection.div`
        & > .pd-parts, & > .pd-annotation-catalogue, .pd-files, a.pd-canonical-interactive, .pd-toggle { display: none; }
        .pd-book.pa-editing &:has(> .pd-annotation-catalogue:not(:empty)) { display: flex; flex-direction: column; height: 100%; }
        .pd-book.pa-editing &:has(> .pd-annotation-catalogue:not(:empty)) > :not(.pd-parts, .pd-annotation-catalogue) { flex: 1 1 auto; min-height: 0; overflow-y: auto; scrollbar-width: none; overscroll-behavior: contain; }
        .pd-book.pa-editing & > .pd-annotation-catalogue:not(:empty) { display: block; flex: 0 1 auto; max-height: 45%; min-height: 0; margin: 0; padding: 0 0 10px; overflow-y: auto; scrollbar-width: none; overscroll-behavior: contain; border-block-start: 1px solid color-mix(in srgb, ${({ theme }) => theme.ink} 7%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-catalogue-head + * { margin-block-start: 6px; }
        .pd-book.pa-editing & .pd-annotation-catalogue .pd-interactive { padding: 0; border: 0; background: none; font: inherit; letter-spacing: inherit; color: inherit; text-align: start; cursor: pointer; }
        .pd-book.pa-editing & .pd-catalogue-head .pd-interactive { color: color-mix(in srgb, ${({ theme }) => theme.ink} 60%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-catalogue-head .pd-interactive:not(:disabled):hover { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-catalogue-head .pd-interactive:disabled { opacity: .3; cursor: default; }
        .pd-book.pa-editing & .pd-catalogue-head .pd-turns[hidden] { display: none; }
        .pd-book.pa-editing & .pd-catalogue-section { display: block; padding: 0 12px 0 1.5rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: color-mix(in srgb, ${({ theme }) => theme.ink} 52%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-catalogue-entry { position: relative; display: flex; align-items: center; height: 22px; padding: 0 24px 0 calc(1.5rem + 8px); border-inline-start: 2px solid transparent; white-space: nowrap; }
        .pd-book.pa-editing & .pd-catalogue-entry::before { content: ''; flex: none; box-sizing: border-box; width: 8px; height: 8px; margin: 0 4px; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:first-child { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
        .pd-book.pa-editing & .pd-catalogue-figure { flex: none; margin-inline-start: .6em; font-size: 12px; color: color-mix(in srgb, ${({ theme }) => theme.ink} 45%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-catalogue-entry:is(:hover, .pa-here) { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-catalogue-entry.pa-here { border-inline-start-color: ${({ theme }) => theme.link}; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:last-child:not(:first-child) { position: absolute; top: 0; right: 8px; width: 18px; height: 22px; font-size: 14px; line-height: 22px; text-align: center; color: color-mix(in srgb, ${({ theme }) => theme.ink} 45%, ${({ theme }) => theme.paper}); opacity: 0; transition: opacity .15s ease; }
        .pd-book.pa-editing & .pd-catalogue-entry:hover > .pd-interactive:last-child:not(:first-child), .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:last-child:not(:first-child):focus-visible { opacity: 1; }
        .pd-book.pa-editing & .pd-catalogue-entry > .pd-interactive:last-child:not(:first-child):hover { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-catalogue-highlight::before { background: color-mix(in oklch, ${({ theme }) => theme.dougsTiffanyBlue} 34%, ${({ theme }) => theme.paper}); box-shadow: inset 0 0 0 1px color-mix(in oklch, ${({ theme }) => theme.dougsTiffanyBlue} 55%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & .pd-catalogue-note::before { border: 1px solid ${({ theme }) => theme.dougsTiffanyBlue}; background: ${({ theme }) => theme.dougsTiffanyBlue}; box-shadow: inset 0 0 0 2px ${({ theme }) => theme.paper}; }
        .pd-book.pa-editing & .pd-catalogue-bookmark::before { height: 11px; background: ${({ theme }) => theme.dougsTiffanyBlue}; -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 16'%3E%3Cpath d='M1.5 1.2h9v13.2L6 11.2l-4.5 3.2z'/%3E%3C/svg%3E") center / 8px 11px no-repeat; mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 16'%3E%3Cpath d='M1.5 1.2h9v13.2L6 11.2l-4.5 3.2z'/%3E%3C/svg%3E") center / 8px 11px no-repeat; }
        .pd-book.pa-editing & { font: 400 13px/22px ${({ theme }) => theme.font}; color: color-mix(in srgb, ${({ theme }) => theme.ink} 78%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-parts:not(:empty), .pd-book.pa-editing & .pd-catalogue-head { position: sticky; top: 0; z-index: 1; display: flex; flex-wrap: nowrap; align-items: center; min-height: 33px; margin: 0; padding: 0 10px 0 1.5rem; background: ${({ theme }) => theme.tint}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({ theme }) => theme.ink} 7%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing.pa-paper & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-paper & .pd-catalogue-head { background: ${({ theme }) => theme.paper}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({ theme }) => theme.ink} 8%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing.pa-band & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-band & .pd-catalogue-head { box-shadow: none; }
        .pd-book.pa-editing.pa-rule & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-rule & .pd-catalogue-head { background: ${({ theme }) => theme.paper}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({ theme }) => theme.dougsTiffanyBlue} 70%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing.pa-wash & > .pd-parts:not(:empty), .pd-book.pa-editing.pa-wash & .pd-catalogue-head { background: ${({ theme }) => theme.paper}; box-shadow: inset 0 -1px 0 color-mix(in srgb, ${({ theme }) => theme.ink} 6%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > :not(.pd-parts) { padding: 10px 12px 14px 1.5rem; }
        .pd-book.pa-editing &:hover > .pd-parts > .pd-canonical-interactive { opacity: 1; }
        .pd-book.pa-editing & > .pd-parts > .pd-canonical-interactive { order: 1; flex: none; width: 13px; height: 13px; margin-inline-start: .5em; }
        .pd-book.pa-editing & > .pd-parts > .pd-canonical-interactive::before { inset: 0; width: auto; }
        .pd-book.pa-editing & > .pd-parts > .pd-canonical-interactive::after { inset: 3px; width: auto; }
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
        writing.classes.add(this, 'pa-content-tree');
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

export class ContentTreeSpecification extends AnnotationSpecification {
    @specify('a content tree is said of a table of contents')
    $saidOfATableOfContents(writing: $Writing): void {
        $check(writing instanceof $Chapter && writing.is($TableOfContents), 'a content tree is said of a table of contents, and this is not one');
    }
}

export const Leaf = $($Leaf);
export const PageLeaf = $($PageLeaf);
export const Branch = $($Branch);
export const Turn = $($Turn);
export const PartNavigation = $($PartNavigation);
export const ContentTree = $($ContentTree);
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
