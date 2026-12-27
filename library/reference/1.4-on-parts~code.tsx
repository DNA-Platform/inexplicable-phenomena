import { ElementType, KeyboardEvent, ReactNode, SyntheticEvent } from 'react';
import { $, $check } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Content, $Format, $Heading, $Paragraph, $Part, $Referent, $Section, $Word, $Writing, AnnotationSpecification, ContainerProps, specify } from '@dna-platform/public';

export interface Folder {
    $shut: boolean | undefined;
    readonly standing: boolean;
}

export class $Anonymous extends $Annotation {
    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Referent)
                writing.annotations.express(annotation, false);
    }
}

export class $Toggle extends $Word {
    $folder: Folder | undefined = undefined;
    get open(): boolean {
        const folder = this.$folder;
        if (folder === undefined) return false;
        return folder.$shut === undefined ? folder.standing : !folder.$shut;
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ role: 'button', tabIndex: 0, 'aria-expanded': this.open, onClick: event => this.press(event), onKeyDown: event => this.key(event), ...props });
    }

    press(event: SyntheticEvent): void {
        event.preventDefault();
        if (this.$folder !== undefined) this.$folder.$shut = this.open;
    }

    key(event: KeyboardEvent): void {
        if (event.key === 'Enter' || event.key === ' ') this.press(event);
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-toggle');
    }
}

export class $Fold extends $Heading implements Folder {
    $shut: boolean | undefined = undefined;
    protected _toggle?: ElementType;
    get standing(): boolean {
        const section = this.parent;
        if (!(section instanceof $Section)) return false;
        const open = this.book?.bookmark;
        const name = open?.annotations.expressed($Part)?.name ?? '';
        if (name !== '') return name === this.name || section.text.find($Section).some(inner => inner.text.find($Fold)[0]?.name === name);
        const place = open?.mention?.identifier ?? '';
        const lists = (part: $Section): boolean => part.text.find($Paragraph).some(entry => entry.annotations.expressed($Content)?.identifier === place) || part.text.find($Section).some(lists);
        const parts = this.chapter?.text.find($Section) ?? [];
        if (place !== '' && parts.some(lists)) return lists(section);
        return parts[0] === section;
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ onClick: event => this.press(event), ...props });
    }

    override write(): ReactNode {
        const Toggle = this._toggle ??= $(toggle);
        return (
            <>
                <Toggle folder={this} />
                {super.write()}
            </>
        );
    }

    press(event: SyntheticEvent): void {
        if (!event.defaultPrevented) this.$shut = undefined;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-fold');
        const Anonymous = $(anonymous);
        this.annotations.add(this,
            <Anonymous />
        );
    }
}

export class $PartCover extends $Format {
    specification = new PartCoverSpecification();

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-part-cover');
        writing.classes.remove(this, 'pd-canonical');
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

export class PartCoverSpecification extends AnnotationSpecification {
    @specify('a part cover is an annotation on a chapter')
    $isOnAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'a part cover is an annotation on a chapter, and this is not one');
    }

    @specify('a part cover names the part it covers')
    $namesItsPart(writing: $Writing): void {
        $check(writing.annotations.expressed($Part) !== undefined,
            'a part cover names the part it covers, and this one carries no part');
    }

    @specify('a part cover is titled as its part is named')
    $isTitledAsItsPart(writing: $Writing): void {
        if (!(writing instanceof $Chapter)) return;
        const part = writing.annotations.expressed($Part)?.name;
        $check(writing.canonical?.name === part,
            `a part cover is titled as its part is named, and this one is titled "${writing.canonical?.name}" of the part "${part}"`);
    }
}

export const Anonymous = $($Anonymous);
export const Toggle = $($Toggle);
export const Fold = $($Fold);
export const PartCover = $($PartCover);

const anonymous = Anonymous;
const toggle = Toggle;
