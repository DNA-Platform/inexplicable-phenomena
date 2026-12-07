import { ElementType, KeyboardEvent, ReactNode, SyntheticEvent } from 'react';
import { $, $check } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Format, $Heading, $Part, $Referent, $Word, $Writing, AnnotationSpecification, ContainerProps, specify } from '@dna-platform/public';

export class $Anonymous extends $Annotation {
    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Referent)
                writing.annotations.express(annotation, false);
    }
}

export interface Folder {
    $shut: boolean;
}

export class $Toggle extends $Word {
    $folder: Folder | undefined = undefined;

    override container(props: ContainerProps): ReactNode {
        return super.container({ role: 'button', tabIndex: 0, 'aria-expanded': this.$folder?.$shut !== true, onClick: event => this.press(event), onKeyDown: event => this.key(event), ...props });
    }

    key(event: KeyboardEvent): void {
        if (event.key === 'Enter' || event.key === ' ') this.press(event);
    }

    press(event: SyntheticEvent): void {
        event.preventDefault();
        if (this.$folder !== undefined) this.$folder.$shut = !this.$folder.$shut;
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-toggle');
    }
}

export class $Fold extends $Heading implements Folder {
    $shut = false;
    protected _toggle?: ElementType;

    override write(): ReactNode {
        const Toggle = this._toggle ??= $(toggle);
        return (
            <>
                <Toggle folder={this} />
                {super.write()}
            </>
        );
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
    @specify('a part cover is said of a chapter')
    $saidOfAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'a part cover is said of a chapter, and this is not one');
    }

    @specify('a part cover names the part it covers')
    $namesItsPart(writing: $Writing): void {
        $check(writing.annotations.expressed($Part) !== undefined,
            'a part cover names the part it covers, and this one wears no part');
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
