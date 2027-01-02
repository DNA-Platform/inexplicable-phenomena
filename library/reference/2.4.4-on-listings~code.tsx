import { ElementType, KeyboardEvent, ReactNode } from 'react';
import { $, $check, $Chemical } from '@dna-platform/chemistry';
import { $Annotation, $Append, $Chapter, $Figure, $Paragraph, $Section, $Word, $Writing, AnnotationSpecification, Code as code, ContainerProps, specify } from '@dna-platform/public';
import { chapterPlace } from './1-on-chapters~code.tsx';
import { appendixFile, fileName } from './2.4.1-on-appendices~code.tsx';
import { specifying } from './2.4.5-on-specifications~code.tsx';
import { $Option, $Switch } from './2.4.6-on-switches~code.tsx';
import { $Editor, WordsAwaySwitch as wordsAwaySwitch } from './2.4.3-on-editors~code.tsx';
import { IllustratorInteractives, Margin as margin, notes } from './1.7-on-margins~code.tsx';
import { CanonicalInteractive as canonicalInteractive } from './3.3-on-interactives~code.tsx';

export class $LightCode extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-light-code');
    }
}

export class $LightSwitch extends $Switch {
    override $annotation = LightCode;

    override container(props: ContainerProps): ReactNode {
        return super.container({ 'aria-label': this.on ? 'dark illustrations' : 'light illustrations', ...props });
    }

    override write(): ReactNode {
        return (
            <>
                <span className="pd-dark" />
                <span className="pd-light" />
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-light-switch');
    }
}

export class $WrappedCode extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-wrapped-code');
    }
}

export class $WrapSwitch extends $Switch {
    override $annotation = WrappedCode;

    override container(props: ContainerProps): ReactNode {
        return super.container({ 'aria-label': this.on ? 'stop wrapping the lines' : 'wrap the lines', ...props });
    }

    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-wrap-switch');
    }
}

export class $UnnumberedCode extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-unnumbered-code');
    }
}

export class $NumbersSwitch extends $Switch {
    override $annotation = UnnumberedCode;
    override $inverse = true;

    override container(props: ContainerProps): ReactNode {
        return super.container({ 'aria-label': this.on ? 'hide the line numbers' : 'show the line numbers', ...props });
    }

    override write(): ReactNode {
        return null;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-numbers-switch');
    }
}

export class $PoppedOut extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-popped-out');
    }
}

export class $Unlisted extends $Annotation {
    override specification = new UnlistedSpecification();
}

export class UnlistedSpecification extends AnnotationSpecification {
    @specify('unlisted is an annotation on a file that a chapter appends')
    $isOnAnAppend(writing: $Writing): void {
        $check(writing instanceof $Append, 'unlisted is an annotation on a file that a chapter appends, and this is not one');
    }
}

export class $Listing extends $Paragraph {
    $identifier = '';
    $type = '';
    $illustrator: $Illustrator | undefined = undefined;
    protected _drafts?: Record<string, string>;
    protected _editor?: $Editor;
    protected _chapterPlace?: string;
    protected _appends?: $Append[];
    protected _figures?: $Figure[];
    protected _shared?: $Append;
    protected languages: Record<string, string> = { tsx: 'typescript', ts: 'typescript', mjs: 'javascript', js: 'javascript', css: 'css', html: 'xml', svg: 'xml', json: 'json', md: 'markdown' };
    get editor(): $Editor | undefined { return this._editor ??= this.book?.annotations.expressed($Editor); }
    get appends(): $Append[] { return this._appends ??= this.chapter?.annotations.find($Append).reverse() ?? []; }
    get files(): $Append[] {
        const appends = this.appends;
        if (this.$identifier !== '') {
            const named = appends.filter(append => append.$identifier === this.$identifier && (this.$type === '' || append.$type === this.$type));
            const shared = named.length > 0 ? undefined : this._shared ??= appendixFile(this.chapter, this.$identifier, this.$type);
            return shared === undefined ? named : [shared];
        }
        const figures = this.figures;
        return appends.filter(append => append.annotations.expressed($Unlisted) === undefined && !figures.some(figure => figure.append === append));
    }
    get figures(): $Figure[] {
        if (this._figures !== undefined) return this._figures;
        const chapter = this.chapter;
        if (chapter === undefined) return [];
        return this._figures = [chapter, ...chapter.text.find($Section)].flatMap(writing => writing.text.find($Figure));
    }
    get openFile(): $Append | undefined {
        const files = this.files;
        const wanted = this.editor?.$openFile;
        return wanted !== undefined && files.includes(wanted) ? wanted : files[0];
    }
    get language(): string { return this.languages[this.openFile?.$type.replace(/^\./u, '') ?? ''] ?? ''; }
    get component(): ElementType { return listing; }
    get hidden(): boolean { return this.$illustrator === undefined && this.parent instanceof $Chapter && this.editor?.editing === true; }
    get noting(): string[] { return notes.shown ? notes.open : []; }
    get drafts(): Record<string, string> { return this._drafts ??= {}; }

    $Listing(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const file = this.openFile;
        if (file === undefined || this.hidden) return null;
        const Bar = $(listingBar);
        const Code = $(code);
        return (
            <>
                {this.$illustrator === undefined ? <Bar listing={this} /> : this.options()}
                <div className="pd-pane">
                    <Code
                        identifier={file.$identifier}
                        type={file.$type}
                        language={this.language}
                        highlighter={specifying}
                        numbered
                    />
                </div>
            </>
        );
    }

    options(): ReactNode {
        const WrapSwitch = $(wrapSwitch);
        const NumbersSwitch = $(numbersSwitch);
        return (
            <span className="pd-options">
                <WrapSwitch />
                <NumbersSwitch />
            </span>
        );
    }

    place(...names: string[]): string {
        const file = this.openFile;
        this._chapterPlace ??= chapterPlace(this.chapter);
        return [this._chapterPlace, file === undefined ? '' : fileName(file), ...names].join(' / ');
    }

    square(place: string, what: string): ReactNode {
        if (!notes.shown) return null;
        const CanonicalInteractive = $(canonicalInteractive);
        return (
            <CanonicalInteractive
                pressed={this.noting.includes(place)}
                label={`a note on ${what}`}
                press={() => this.note(place)}
            />
        );
    }

    writing(place: string, what: string): ReactNode {
        return (
            <textarea
                key={place}
                className="pd-note"
                aria-label={`the note on ${what}`}
                defaultValue={notes.of(place)}
                autoFocus
                onChange={event => { this.drafts[place] = event.currentTarget.value; }}
                onBlur={event => this.wrote(place, event.currentTarget.value)}
                onKeyDown={event => this.closing(event, place)}
            />
        );
    }

    note(place: string): void {
        const noting = this.noting;
        if (noting.includes(place) && this.drafts[place] !== undefined) this.wrote(place, this.drafts[place]);
        notes.expand(place, !noting.includes(place));
    }

    wrote(place: string, text: string): void {
        notes.write(place, text);
        delete this.drafts[place];
    }

    closing(event: KeyboardEvent<HTMLTextAreaElement>, place: string): void {
        if (event.key !== 'Escape') return;
        event.currentTarget.blur();
        notes.expand(place, false);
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
        const LightSwitch = $(lightSwitch);
        return (
            <>
                {listing.files.map(file => (
                    <FileTab
                        key={`${file.$identifier}${file.$type}`}
                        listing={listing}
                        file={file}
                    />
                ))}
                {listing.options()}
                <span className="pd-modes">
                    <LightSwitch />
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
    $illustrator: $Illustrator | undefined = undefined;
    $file: $Append | undefined = undefined;
    get holder(): $Listing | $Illustrator | undefined { return this.$illustrator ?? this.$listing; }
    get on(): boolean { return this.$file !== undefined && this.holder?.openFile === this.$file; }
    get name(): string { return this.$file === undefined ? '' : fileName(this.$file); }

    $FileTab(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ type: 'button', 'aria-pressed': this.on, onClick: () => this.press(), ...props });
    }

    override write(): ReactNode {
        return (
            <>
                <span className="pd-mark">
                    ‹›
                </span>
                <span className="pd-tab-name">
                    {this.name}
                </span>
            </>
        );
    }

    press(): void {
        const editor = this.holder?.editor;
        if (editor !== undefined && this.$file !== undefined) editor.$openFile = this.$file;
        if (this.$illustrator !== undefined) this.$illustrator.$expanded = false;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-file-tab');
    }
}

export const chapterTabs = (chapter: $Chapter | undefined): $Append[] =>
    [...new Set((chapter?.text.find($Listing) ?? []).flatMap(illustration => illustration.files))];

export class $Illustrator extends $Paragraph {
    $popOut: ((name: string) => void) | undefined = undefined;
    $expanded = false;
    shown = 3;
    protected _drawn: $Listing[] = [];
    get editor(): $Editor | undefined { return this.book?.annotations.expressed($Editor); }
    get open(): $Chapter | undefined {
        const book = this.book;
        return book?.bookmark ?? book?.cover;
    }
    get illustrations(): $Listing[] { return this.open?.text.find($Listing) ?? []; }
    get tabs(): $Append[] {
        const tabs = chapterTabs(this.open);
        const wanted = this.editor?.$openFile;
        const isResource = wanted !== undefined && !tabs.includes(wanted) && this.open?.annotations.find($Append).includes(wanted) === true;
        return isResource ? [...tabs, wanted] : tabs;
    }
    get openFile(): $Append | undefined {
        const tabs = this.tabs;
        const wanted = this.editor?.$openFile;
        return wanted !== undefined && tabs.includes(wanted) ? wanted : tabs[0];
    }
    get front(): $Append[] {
        const tabs = this.tabs;
        if (tabs.length <= this.shown) return tabs;
        const open = this.openFile;
        const first = tabs.slice(0, this.shown - 1);
        return [...first, open !== undefined && !first.includes(open) ? open : tabs[this.shown - 1]];
    }
    get rest(): $Append[] {
        const front = this.front;
        return this.tabs.filter(file => !front.includes(file));
    }

    $Illustrator(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const open = this.open;
        const file = this.openFile;
        if (open === undefined || file === undefined) return null;
        const Bar = $(illustratorBar);
        const Margin = $(margin);
        const Listing = $(listing);
        const shown = this.illustrations.filter(illustration => illustration.files.includes(file));
        this._drawn = this.kept(shown);
        return (
            <>
                <Bar illustrator={this}>
                    <Margin
                        place={`${this.book?.title?.name ?? ''} / Illustrator`}
                        interactives={IllustratorInteractives}
                    />
                </Bar>
                <div className="pd-illustrations">
                    {this._drawn.map(illustration => {
                        const Drawn = illustration.component;
                        const place = this.place(illustration);
                        return (
                            <div
                                key={place}
                                className={shown.includes(illustration) ? 'pd-drawn pa-shown' : 'pd-drawn'}
                                data-place={place}
                            >
                                <Drawn
                                    chapter={illustration.chapter}
                                    identifier={illustration.$identifier}
                                    type={illustration.$type}
                                    illustrator={this}
                                />
                            </div>
                        );
                    })}
                    {shown.length > 0 ? null : (
                        <div
                            key={fileName(file)}
                            className="pd-drawn pa-shown"
                        >
                            <Listing
                                chapter={open}
                                identifier={file.$identifier}
                                type={file.$type}
                                illustrator={this}
                            />
                        </div>
                    )}
                </div>
            </>
        );
    }

    place(illustration: $Listing): string {
        const { chapter } = illustration;
        return [chapterPlace(chapter), chapter?.text.find($Listing).indexOf(illustration)].join(' / ');
    }

    protected kept(shown: $Listing[]): $Listing[] {
        const places = shown.map(illustration => this.place(illustration));
        const kept = this._drawn.filter(illustration => {
            const place = this.place(illustration);
            return shown.includes(illustration) || !places.includes(place) && this.isLoaded(place);
        });
        return [...new Set([...kept, ...shown])];
    }

    protected isLoaded(place: string): boolean {
        const drawn = [...document.querySelectorAll<HTMLElement>('.pd-illustrator .pd-drawn')].find(({ dataset }) => dataset.place === place);
        return [...drawn?.querySelectorAll('iframe') ?? []].every(({ contentDocument }) => contentDocument?.readyState === 'complete' && contentDocument.URL !== 'about:blank');
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-illustrator');
    }
}

export class $IllustratorBar extends $Paragraph {
    $illustrator: $Illustrator | undefined = undefined;

    $IllustratorBar(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const illustrator = this.$illustrator;
        if (illustrator === undefined) return null;
        const FileTab = $(fileTab);
        const TabCount = $(tabCount);
        const LightSwitch = $(lightSwitch);
        const PopOut = $(popOut);
        const WordsAwaySwitch = $(wordsAwaySwitch);
        const rest = illustrator.rest;
        return (
            <>
                {illustrator.front.map(file => (
                    <FileTab
                        key={`${file.$identifier}${file.$type}`}
                        illustrator={illustrator}
                        file={file}
                    />
                ))}
                {rest.length === 0 ? null : <TabCount illustrator={illustrator} />}
                <span className="pd-modes">
                    <LightSwitch />
                    <PopOut illustrator={illustrator} />
                    <WordsAwaySwitch />
                </span>
                {rest.length === 0 || !illustrator.$expanded ? null : (
                    <span className="pd-tab-list">
                        {rest.map(file => (
                            <FileTab
                                key={`${file.$identifier}${file.$type}`}
                                illustrator={illustrator}
                                file={file}
                            />
                        ))}
                    </span>
                )}
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-listing-bar', 'pd-illustrator-bar');
    }
}

export class $TabCount extends $Word {
    $illustrator: $Illustrator | undefined = undefined;
    get count(): number { return this.$illustrator?.rest.length ?? 0; }

    $TabCount(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        const count = this.count;
        return super.container({ type: 'button', 'aria-expanded': this.$illustrator?.$expanded === true, 'aria-label': `${count} more ${count === 1 ? 'tab' : 'tabs'}`, onClick: () => this.press(), ...props });
    }

    override write(): ReactNode {
        return this.count;
    }

    press(): void {
        const illustrator = this.$illustrator;
        if (illustrator !== undefined) illustrator.$expanded = !illustrator.$expanded;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-tab-count');
    }
}

export class $PopOut extends $Word {
    $illustrator: $Illustrator | undefined = undefined;

    $PopOut(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ type: 'button', 'aria-label': 'open this tab in a browser tab of its own', onClick: () => this.press(), ...props });
    }

    override write(): ReactNode {
        return null;
    }

    press(): void {
        const file = this.$illustrator?.openFile;
        if (file !== undefined) this.$illustrator?.$popOut?.(fileName(file));
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-pop-out');
    }
}

export const LightCode = $($LightCode);
export const LightSwitch = $($LightSwitch);
export const WrappedCode = $($WrappedCode);
export const WrapSwitch = $($WrapSwitch);
export const UnnumberedCode = $($UnnumberedCode);
export const NumbersSwitch = $($NumbersSwitch);
export const PoppedOut = $($PoppedOut);
export const Unlisted = $($Unlisted);
export const Listing = $($Listing);
export const ListingBar = $($ListingBar);
export const FileTab = $($FileTab);
export const Illustrator = $($Illustrator);
export const IllustratorBar = $($IllustratorBar);
export const TabCount = $($TabCount);
export const PopOut = $($PopOut);

const lightSwitch = LightSwitch;
const wrapSwitch = WrapSwitch;
const numbersSwitch = NumbersSwitch;
const listing = Listing;
const listingBar = ListingBar;
const fileTab = FileTab;
const illustratorBar = IllustratorBar;
const tabCount = TabCount;
const popOut = PopOut;
