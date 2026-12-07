import { ElementType, ReactNode } from 'react';
import { $, $check, $Chemical, selection } from '@dna-platform/chemistry';
import { $Annotation, $Append, $Book, $Chapter, $Content, $Cover, $Format, $Paragraph, $Part, $Section, $Synopsis, $TableOfContents, $Word, $Writing, AnnotationSpecification, Code as code, ContainerProps, Given, html, specify } from '@dna-platform/public';
import { $Fold, $PartCover, Folder, Toggle as toggle } from './4-the-parts~code.tsx';
import { Label as label } from './8-the-running-head-and-the-byline~code.tsx';

export class OfABookSpecification extends AnnotationSpecification {
    @specify('this is said of a book')
    $saidOfABook(writing: $Writing): void {
        $check(writing instanceof $Book, 'this is said of a book, and this is not one');
    }
}

export class $Mode extends $Annotation {
    specification = new OfABookSpecification();

    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Mode)
                writing.annotations.express(annotation, false);
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class $PageMode extends $Mode {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-page-mode');
    }
}

export class $EditorMode extends $Mode {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-editor-mode');
    }
}

export class $Option extends $Annotation {
    specification = new OfABookSpecification();

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class $WordsAway extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-words-away');
    }
}

export class $LightCode extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-light-code');
    }
}

export class $WrappedCode extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-wrapped-code');
    }
}

export class $UnnumberedCode extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-unnumbered-code');
    }
}

export class $Switch extends $Word {
    $annotation: Given<$Annotation> | undefined = undefined;
    $inverse = false;
    get on(): boolean {
        const chosen = this.$annotation !== undefined && [this.book!.$is].flat().includes(this.$annotation);
        return chosen !== this.$inverse;
    }

    $Switch(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ type: 'button', 'aria-pressed': this.on, onClick: () => this.press(), ...props });
    }

    press(): void {
        const book = this.book!;
        const chosen = this.$annotation;
        if (chosen === undefined) return;
        const annotations = [book.$is].flat();
        book.$is = annotations.includes(chosen)
            ? annotations.filter(annotation => annotation !== chosen)
            : [chosen, ...annotations];
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-switch');
    }
}

export class $Tab extends $Switch {
    $family: Given<$Annotation>[] = [];
    override get on(): boolean {
        const book = this.book!;
        const own = this.$annotation;
        if (own === undefined) return false;
        const chosen = [book.$is].flat();
        if (chosen.some(annotation => this.$family.includes(annotation))) return chosen.includes(own);
        return book.annotations.expressed(own) !== undefined;
    }

    override press(): void {
        const book = this.book!;
        const own = this.$annotation;
        if (own === undefined) return;
        const annotations = [book.$is].flat().filter(annotation => !this.$family.includes(annotation));
        book.$is = [own, ...annotations];
    }
}

export const languages: Record<string, string> = { tsx: 'typescript', ts: 'typescript', mjs: 'javascript', js: 'javascript', css: 'css', html: 'xml', svg: 'xml', json: 'json', md: 'markdown' };

export const fileNameOf = (file: $Append): string => `${file.$identifier}${file.$type}`;

export const filesOf = (chapter: $Chapter | undefined): $Append[] => [...(chapter?.annotations.find($Append) ?? [])].reverse();

export const face = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap';

export const editorOf = (writing: $Writing): $Editor | undefined => writing.book?.annotations.expressed($Editor);

export class $Listing extends $Paragraph {
    $identifier = '';
    $type = '';
    $running = false;
    get files(): $Append[] {
        const appends = filesOf(this.chapter);
        if (this.$identifier === '') return appends;
        return appends.filter(append => append.$identifier === this.$identifier && (this.$type === '' || append.$type === this.$type));
    }
    get openFile(): $Append | undefined {
        const files = this.files;
        const wanted = editorOf(this)?.$openFile;
        return wanted !== undefined && files.includes(wanted) ? wanted : files[0];
    }
    get runs(): boolean { return this.openFile?.$type === '.html'; }

    $Listing(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const file = this.openFile;
        if (file === undefined) return null;
        if (this.parent instanceof $Chapter && [...(this.book?.classes ?? [])].includes('pa-editing')) return null;
        const Bar = $(listingBar);
        const Code = $(code);
        const language = languages[file.$type.replace(/^\./u, '')] ?? '';
        return (
            <>
                <Bar listing={this} />
                <div className="pd-pane">
                    {this.$running && this.runs ? (
                        <iframe
                            className="pd-run"
                            sandbox="allow-scripts"
                            srcDoc={html.copy(file.text)}
                            title={fileNameOf(file)}
                        />
                    ) : (
                        <Code
                            identifier={file.$identifier}
                            type={file.$type}
                            language={language}
                            numbered
                        />
                    )}
                </div>
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-listing');
    }
}

export class $ListingBar extends $Paragraph {
    $listing: $Listing | undefined = undefined;

    $ListingBar(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const listing = this.$listing;
        if (listing === undefined) return null;
        const FileTab = $(fileTab);
        const Run = $(run);
        const Switch = $(switchOf);
        const Tab = $(tab);
        return (
            <>
                {listing.files.map(file => (
                    <FileTab
                        key={fileNameOf(file)}
                        listing={listing}
                        file={file}
                    />
                ))}
                {listing.runs ? (
                    <span className="pd-faces">
                        <Run listing={listing} />
                    </span>
                ) : null}
                <span className="pd-options">
                    <Switch annotation={lightCode}>
                        light
                    </Switch>
                    <Switch annotation={wrappedCode}>
                        wrap
                    </Switch>
                    <Switch
                        annotation={unnumberedCode}
                        inverse
                    >
                        lines
                    </Switch>
                </span>
                <span className="pd-modes">
                    <Switch
                        annotation={wordsAway}
                        inverse
                    >
                        words
                    </Switch>
                    <Tab
                        annotation={pageMode}
                        family={modes}
                    >
                        the page
                    </Tab>
                    <Tab
                        annotation={editorMode}
                        family={modes}
                    >
                        the editor
                    </Tab>
                </span>
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-listing-bar');
    }
}

export class $FileTab extends $Word {
    $listing: $Listing | undefined = undefined;
    $file: $Append | undefined = undefined;
    get on(): boolean { return this.$file !== undefined && this.$listing?.openFile === this.$file; }

    $FileTab(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ type: 'button', 'aria-pressed': this.on, onClick: () => this.press(), ...props });
    }

    press(): void {
        const listing = this.$listing;
        if (listing === undefined || this.$file === undefined) return;
        const editor = editorOf(listing);
        if (editor !== undefined) editor.$openFile = this.$file;
        listing.$running = false;
    }

    override write(): ReactNode {
        return (
            <>
                <span className="pd-mark">
                    ‹›
                </span>
                {this.$file === undefined ? '' : fileNameOf(this.$file)}
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-file-tab');
    }
}

export class $Run extends $Word {
    $listing: $Listing | undefined = undefined;

    $Run(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ type: 'button', 'aria-pressed': this.$listing?.$running === true, onClick: () => this.press(), ...props });
    }

    press(): void {
        const listing = this.$listing;
        if (listing !== undefined) listing.$running = !listing.$running;
    }

    override write(): ReactNode {
        return 'run';
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-run-switch');
    }
}

export class $Editor extends $Format {
    specification = new OfABookSpecification();
    $openFile: $Append | undefined = undefined;
    override style: ElementType = selection.div`
        &:has(> .pd-book.pa-editing) { display: grid; grid-template-columns: 15rem minmax(0, 44rem) minmax(0, 1fr); align-items: start; min-height: 100vh; }
        &:has(> .pd-book.pa-editing.pa-words-away) { grid-template-columns: 15rem minmax(0, 1fr); }
        & > .pd-book.pa-editing { display: contents; }
        & > .pd-book.pa-editing > * { grid-column: 2; box-sizing: border-box; min-width: 0; padding-inline: 1.5rem; }
        & > .pd-book.pa-editing > .pd-running-head { padding-block-start: calc(2 * ${({ theme }) => theme.space}); }
        & > .pd-book.pa-editing.pa-words-away > :not(.pd-file-page):not(.pd-container:has(.pa-table-of-contents)) { display: none; }
        & > .pd-book.pa-editing .pa-page.pa-open > .pd-listing { display: none; }
        & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents) { grid-column: 1; grid-row: 1 / span 99; position: sticky; top: 0; height: 100vh; overflow: auto; padding: calc(2 * ${({ theme }) => theme.space}) .5rem ${({ theme }) => theme.space} 1.5rem; font-size: .86em; scrollbar-width: thin; scrollbar-color: transparent transparent; }
        & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents):hover { scrollbar-color: color-mix(in srgb, ${({ theme }) => theme.ink} 25%, transparent) transparent; }
        & > .pd-book.pa-editing .pa-table-of-contents.pa-page:not(.pa-open) { display: block; }
        & > .pd-book.pa-editing .pd-container:has(> .pa-table-of-contents) { display: block; }
        & > .pd-book.pa-editing .pd-container:has(> .pa-table-of-contents) > .pd-navigation { display: none; }
        & > .pd-book.pa-editing .pa-table-of-contents { margin-block: 0; }
        & > .pd-book.pa-editing .pa-table-of-contents .pd-title, & > .pd-book.pa-editing .pa-table-of-contents .pd-paragraph:has(> .pa-parenthetical), & > .pd-book.pa-editing .pa-table-of-contents .pa-parenthetical { display: none; }
        & > .pd-book.pa-editing > .pd-file-page { display: grid; grid-column: 3; grid-row: 1 / span 99; grid-template-rows: auto minmax(0, 1fr); position: sticky; top: 0; height: 100vh; padding: calc(2 * ${({ theme }) => theme.space}) 2rem ${({ theme }) => theme.space}; margin-block: 0; background: ${({ theme }) => theme.paper}; }
        & > .pd-book.pa-editing > .pd-file-page .pd-listing { margin: 0; min-height: 0; }
        & > .pd-book.pa-editing > .pd-file-page .pd-pane { max-height: none; }
        & > .pd-book.pa-editing > .pd-file-page .pd-run { height: 100%; }
        .pd-file-page, .pa-table-of-contents .pd-files, .pa-table-of-contents .pd-square, .pa-table-of-contents .pd-toggle { display: none; }
        @media (max-width: 640px) {
            &:has(> .pd-book.pa-editing), &:has(> .pd-book.pa-editing.pa-words-away) { display: block; }
            & > .pd-book.pa-editing { display: block; }
            & > .pd-book.pa-editing > * { padding-inline: 0; }
            & > .pd-book.pa-editing > .pd-container:has(.pa-table-of-contents) { display: none; }
            & > .pd-book.pa-editing.pa-words-away > :not(.pd-file-page):not(.pd-container:has(.pa-table-of-contents)) { display: revert; }
            & > .pd-book.pa-editing > .pd-file-page { position: static; height: auto; padding: 0 0 ${({ theme }) => theme.space}; }
            & > .pd-book.pa-editing > .pd-file-page .pd-pane { max-height: 70vh; }
        }
    `;

    override note(): ReactNode {
        return (
            <link
                rel="stylesheet"
                href={face}
            />
        );
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-editor');
        if (!(writing instanceof $Book)) return;
        const open = writing.bookmark ?? writing.cover;
        const front = open === undefined || open.is($Cover) || open.is($Synopsis) || open.is($TableOfContents);
        if (writing.annotations.expressed($EditorMode) !== undefined && !front)
            writing.classes.add(this, 'pa-editing');
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

export class $FilePage extends $Paragraph {
    $FilePage(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const book = this.book;
        if (book === undefined) return null;
        const open = book.bookmark ?? book.cover;
        const written = open?.text.find($Listing)[0];
        if (open === undefined || written === undefined) return null;
        const Listing = $(listing);
        return (
            <Listing
                chapter={open}
                identifier={written.$identifier}
                type={written.$type}
            />
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-file-page');
    }
}

export class $Leaf extends $Word {
    $branch: $Branch | undefined = undefined;
    $file: $Append | undefined = undefined;
    get mode(): Given<$Annotation> { return editorMode; }
    get on(): boolean { return this.$branch?.open === true && this.$branch.openFile === this.$file; }

    $Leaf(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'a');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ href: this.$branch?.meant?.mention?.identifier, 'aria-current': this.on, onClick: () => this.press(), ...props });
    }

    press(): void {
        this.$branch?.press(this.$file, this.mode);
    }

    override write(): ReactNode {
        return this.$file === undefined ? '' : fileNameOf(this.$file);
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-leaf');
    }
}

export class $PageLeaf extends $Leaf {
    override get mode(): Given<$Annotation> { return pageMode; }
    override get on(): boolean { return false; }

    override write(): ReactNode {
        return '☐';
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.remove(this, 'pd-leaf');
        this.classes.add(this, 'pd-square');
    }
}

export class $Branch extends $Format implements Folder {
    $shut = false;
    get meant(): $Chapter | undefined {
        const identifier = this.parent?.annotations.expressed($Content)?.identifier;
        if (identifier === undefined || identifier === '') return undefined;
        return this.book?.text.find($Chapter).find(chapter => chapter.mention?.identifier === identifier);
    }
    get files(): $Append[] {
        return this.meant?.text.find($Listing)[0]?.files ?? [];
    }
    get open(): boolean {
        const chapter = this.meant;
        return chapter !== undefined && this.book?.bookmark === chapter;
    }
    get openFile(): $Append | undefined {
        const files = this.files;
        const wanted = editorOf(this)?.$openFile;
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
                                key={fileNameOf(file)}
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

    press(file: $Append | undefined, mode: Given<$Annotation>): void {
        const book = this.book;
        if (book === undefined) return;
        const editor = editorOf(this);
        if (editor !== undefined && file !== undefined) editor.$openFile = file;
        const annotations = [book.$is].flat().filter(annotation => !modes.includes(annotation));
        book.$is = [mode, ...annotations];
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-branch');
        const book = this.book;
        const chapter = this.meant;
        if (book === undefined) return;
        const open = chapter !== undefined && book.bookmark === chapter;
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
    $cover: $Chapter | undefined = undefined;

    $Turn(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'a');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ href: this.$cover?.mention?.identifier, ...props });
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
    get at(): number {
        const name = this.chapter?.annotations.expressed($ContentTree)?.name ?? '';
        return name === '' ? -1 : this.covers.findIndex(cover => cover.annotations.expressed($Part)?.name === name);
    }

    override write(): ReactNode {
        const covers = this.covers;
        if (covers.length === 0) return null;
        const at = this.at;
        const Label = $(label);
        const Turn = $(turn);
        return (
            <>
                <Label>
                    parts
                </Label>
                <span className="pd-turns">
                    <Turn cover={at < 1 ? undefined : covers[at - 1]}>
                        ◁
                    </Turn>
                    <Turn cover={at < 0 ? undefined : covers[at + 1]}>
                        ▷
                    </Turn>
                </span>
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
    protected _layer?: ElementType;
    override style = selection.div`
        & > .pd-parts, .pd-files, .pd-square, .pd-toggle { display: none; }
        .pd-book.pa-editing & { font: 400 13px/22px ${({ theme }) => theme.font}; color: color-mix(in srgb, ${({ theme }) => theme.ink} 78%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-parts:not(:empty) { display: flex; align-items: center; justify-content: space-between; margin: 0 0 2px; }
        .pd-book.pa-editing & > .pd-parts .pd-label { font-size: 11px; font-weight: 600; letter-spacing: .04em; opacity: 1; color: color-mix(in srgb, ${({ theme }) => theme.ink} 55%, ${({ theme }) => theme.paper}); }
        .pd-book.pa-editing & > .pd-parts .pd-turns { font-size: 11px; white-space: nowrap; letter-spacing: .3em; }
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
        .pd-book.pa-editing & .pd-section > :first-child:has(.pd-toggle[aria-expanded='false']) ~ * { display: none; }
        .pd-book.pa-editing & .pd-section.pa-open .pd-heading, .pd-book.pa-editing & .pd-section:not(:has(.pd-fold)) .pd-heading, .pd-book.pa-editing & .pd-section .pd-paragraph.pa-open, .pd-book.pa-editing & .pd-leaf[aria-current='true'] { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-square { display: flex; align-items: center; justify-content: center; width: 16px; height: 22px; font-size: 0; color: color-mix(in srgb, ${({ theme }) => theme.ink} 45%, ${({ theme }) => theme.paper}); text-decoration: none; }
        .pd-book.pa-editing & .pd-square::before { content: ''; box-sizing: border-box; width: 8px; height: 8px; border: 1px solid currentColor; }
        .pd-book.pa-editing & .pd-square:hover { color: ${({ theme }) => theme.ink}; }
        .pd-book.pa-editing & .pd-folder > .pd-files { display: block; grid-column: 1 / -1; }
        .pd-book.pa-editing & .pd-folder > .pd-toggle[aria-expanded='false'] ~ .pd-files { display: none; }
        .pd-book.pa-editing & .pd-file { display: grid; grid-template-columns: 16px minmax(0, 1fr); align-items: center; padding: 0 0 0 8px; }
        .pd-book.pa-editing & .pd-leaf { display: block; color: inherit; text-decoration: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    `;
    get parts(): $Section[] {
        return (this.chapter?.text.find($Section) ?? []).filter(section => section.text.find($Fold).length > 0);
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
        const [head] = [...this.text];
        const Head = $(head);
        return this._layer = ({ className, children }: { className?: string; children?: ReactNode }) => (
            <Style className={className}>
                <Head />
                {children}
            </Style>
        );
    }

    protected override $Define(): void {
        super.$Define();
        const Head = $(partNavigation);
        this.text.add(this,
            <Head />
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
}

export class ContentTreeSpecification extends AnnotationSpecification {
    @specify('a content tree is said of a table of contents')
    $saidOfATableOfContents(writing: $Writing): void {
        $check(writing instanceof $Chapter && writing.is($TableOfContents), 'a content tree is said of a table of contents, and this is not one');
    }
}

export class $Appendix extends $Annotation {
    specification = new AppendixSpecification();

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-appendix');
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class AppendixSpecification extends AnnotationSpecification {
    @specify('an appendix is said of a section')
    $saidOfASection(writing: $Writing): void {
        $check(writing instanceof $Section, 'an appendix is said of a section of the table of contents, and this is not a section');
    }
}

export const PageMode = $($PageMode);
export const EditorMode = $($EditorMode);
export const WordsAway = $($WordsAway);
export const LightCode = $($LightCode);
export const WrappedCode = $($WrappedCode);
export const UnnumberedCode = $($UnnumberedCode);
export const Switch = $($Switch);
export const Tab = $($Tab);
export const Listing = $($Listing);
export const ListingBar = $($ListingBar);
export const FileTab = $($FileTab);
export const Run = $($Run);
export const Editor = $($Editor);
export const FilePage = $($FilePage);
export const Leaf = $($Leaf);
export const PageLeaf = $($PageLeaf);
export const Branch = $($Branch);
export const Turn = $($Turn);
export const PartNavigation = $($PartNavigation);
export const ContentTree = $($ContentTree);
export const Appendix = $($Appendix);
export const modes: Given<$Annotation>[] = [PageMode, EditorMode];
const pageMode = PageMode;
const editorMode = EditorMode;
const wordsAway = WordsAway;
const lightCode = LightCode;
const wrappedCode = WrappedCode;
const unnumberedCode = UnnumberedCode;
const switchOf = Switch;
const tab = Tab;
const listing = Listing;
const listingBar = ListingBar;
const fileTab = FileTab;
const run = Run;
const leaf = Leaf;
const pageLeaf = PageLeaf;
const turn = Turn;
const partNavigation = PartNavigation;
