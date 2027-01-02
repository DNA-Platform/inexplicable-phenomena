import { KeyboardEvent, ReactNode } from 'react';
import { $, $Chemical } from '@dna-platform/chemistry';
import { $Append, $Chapter, $Paragraph, $Section, $Word, ContainerProps, Reference as reference, Word as word, html } from '@dna-platform/public';
import { Folder, Toggle as toggle } from './1.4-on-parts~code.tsx';
import { Label as label } from './1.5-on-running-heads~code.tsx';
import type { $Book } from './2-on-books~code.tsx';
import { fileName } from './2.4.1-on-appendices~code.tsx';
import { $Editor } from './2.4.3-on-editors~code.tsx';

export class $FileEntry extends $Word {
    $file: $Append | undefined = undefined;
    protected served = ['.html', '.png', '.jpg', '.jpeg', '.pdf', '.woff2'];
    get editor(): $Editor | undefined { return this.book?.annotations.expressed($Editor); }
    get address(): string | undefined {
        const file = this.$file;
        return file !== undefined && this.served.includes(file.$type) ? html.copy(file.text).trim() : undefined;
    }
    get on(): boolean { return this.$file !== undefined && this.editor?.$openFile === this.$file; }

    $FileEntry(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'a');
    }

    override container(props: ContainerProps): ReactNode {
        const address = this.address;
        if (address !== undefined) return super.container({ href: address, target: '_blank', ...props });
        return super.container({ role: 'button', tabIndex: 0, 'aria-pressed': this.on, onClick: () => this.press(), onKeyDown: event => this.key(event), ...props });
    }

    override write(): ReactNode {
        return this.$file === undefined ? '' : fileName(this.$file);
    }

    press(): void {
        const editor = this.editor;
        if (editor !== undefined && this.$file !== undefined) editor.$openFile = this.$file;
    }

    key(event: KeyboardEvent): void {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        this.press();
    }
}

export class $SectionCatalogue extends $Paragraph implements Folder {
    here = -1;
    $shut: boolean | undefined = undefined;
    get standing(): boolean { return false; }
    get open(): $Chapter | undefined { return this.book?.bookmark; }
    get sections(): $Section[] {
        const named = (section: $Section): boolean => section.mention !== undefined;
        const first = this.open?.text.find($Section).filter(named) ?? [];
        return first.flatMap(section => [section, ...section.text.find($Section).filter(named)]);
    }
    get resources(): $Append[] { return [...this.open?.annotations.find($Append) ?? []].reverse(); }

    override write(): ReactNode {
        const sections = this.sections;
        if (sections.length === 0) return this.folder();
        const here = this.here;
        const open = this.open;
        const Label = $(label);
        return (
            <>
                <span className="pd-catalogue-head">
                    <Label>
                        sections
                    </Label>
                    <span
                        key={here}
                        className="pd-turns"
                    >
                        {this.turn(sections[here - 1]?.mention?.identifier, '◁')}
                        {this.turn(sections[here + 1]?.mention?.identifier, '▷')}
                    </span>
                </span>
                <span
                    key={open?.mention?.identifier}
                    className="pd-catalogue-group"
                >
                    {this.turn(open?.mention?.identifier, open?.title?.name)}
                </span>
                {sections.map((section, at) => (
                    <span
                        key={section.mention?.identifier}
                        className={[this.groups(section) ? 'pd-catalogue-group' : 'pd-catalogue-entry', at === here ? 'pa-here' : ''].filter(Boolean).join(' ')}
                    >
                        {this.turn(section.mention?.identifier, section.canonical?.name)}
                    </span>
                ))}
                {this.folder()}
            </>
        );
    }

    folder(): ReactNode {
        const resources = this.resources;
        if (resources.length === 0) return null;
        const Toggle = $(toggle);
        const FileEntry = $(fileEntry);
        return (
            <span
                key={`${this.open?.mention?.identifier} resources`}
                className="pd-folder"
            >
                <Toggle folder={this}>
                    resources
                </Toggle>
                <span className="pd-files">
                    {resources.map(file => (
                        <span
                            key={fileName(file)}
                            className="pd-file"
                        >
                            <FileEntry file={file} />
                        </span>
                    ))}
                </span>
            </span>
        );
    }

    groups(section: $Section): boolean {
        return section.parent === this.open && section.text.find($Section).some(inside => inside.mention !== undefined);
    }

    locate(): void {
        const spots = this.sections.map(section => String(section.canonical?.id.value ?? ''));
        const line = innerHeight * .4;
        const tops = spots.map(spot => {
            const heading = document.getElementById(spot);
            return heading?.checkVisibility({ visibilityProperty: true }) === true ? heading.getBoundingClientRect().top : Infinity;
        });
        const passed = tops.findLastIndex(top => top <= line);
        const opened = spots.indexOf((this.book as $Book | undefined)?.spot ?? '');
        const ended = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight;
        const atTop = opened >= 0 && !this.groups(this.sections[opened]) && tops[opened] >= 0 && tops[opened] <= line;
        const here = atTop ? opened : ended ? Math.max(passed, opened) : passed;
        if (here !== this.here) this.here = here;
    }

    protected turn(identifier: string | undefined, words: ReactNode): ReactNode {
        const Word = $(word);
        const Reference = $(reference);
        if (identifier === undefined) return <Word>{words}</Word>;
        return (
            <Word>
                <Reference>{identifier}</Reference>
                {words}
            </Word>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-section-catalogue');
    }
}

export const FileEntry = $($FileEntry);
export const SectionCatalogue = $($SectionCatalogue);
const fileEntry = FileEntry;
