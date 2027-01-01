import { ReactNode } from 'react';
import { $, $check } from '@dna-platform/chemistry';
import { specify } from '@/utilities/Specification';
import { html } from '@/utilities/Html';
import { $Letter, LetterSpecification } from '@/writing/Letter';
import { $Append } from '@/writing/Append';

export class $Figure extends $Letter {
    specification = new FigureSpecification();
    $identifier = '';
    $type = '';
    protected _append?: $Append;

    get names(): boolean { return this.$identifier !== '' || this.$type !== ''; }
    get append(): $Append | undefined {
        if (!this.names) return undefined;
        if (this._append === undefined || !this.isNamed(this._append))
            this._append = this.chapter?.annotations.find($Append).find(append => this.isNamed(append));
        return this._append;
    }
    get contents(): string {
        const append = this.append;
        return append === undefined ? '' : html.copy(append.text);
    }

    protected isNamed(append: $Append): boolean {
        return append.$identifier === this.$identifier && (this.$type === '' || append.$type === this.$type);
    }

    override write(): ReactNode {
        return (
            <>
                {super.write()}
                {this.contents}
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-figure');
    }
}

export class FigureSpecification extends LetterSpecification {
    @specify('a figure names an append of its chapter')
    $namesAnAppend(figure: $Figure): void {
        $check(!figure.names || figure.append !== undefined,
            `a figure names an append of its chapter, and this one names "${figure.$identifier}" of type "${figure.$type}", which is not in the chapter`);
    }
}

export const Figure = $($Figure);
