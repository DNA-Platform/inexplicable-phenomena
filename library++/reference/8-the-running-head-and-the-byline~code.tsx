import { ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Chapter, $Paragraph, $Word, Reference as reference, Word as word } from '@dna-platform/public';

export class $RunningHead extends $Paragraph {
    $start: $Chapter | undefined = undefined;

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-running-head');
    }

    override write(): ReactNode {
        const book = this.book;
        if (book === undefined) return null;
        const Word = $(word);
        const Reference = $(reference);
        return (
            <>
                <span className="pd-book-title" data-to="table">
                    <Word>
                        <Reference>{this.$start?.mention?.identifier}</Reference>
                        {book.title?.name}
                    </Word>
                </span>
                <span className="pd-book-title" data-to="cover">
                    <Word>
                        <Reference>{book.means?.identifier}</Reference>
                        {book.title?.name}
                    </Word>
                </span>
                <span className="pd-square">
                    <Word>
                        <Reference>{book.means?.identifier}</Reference>
                        ☐
                    </Word>
                </span>
            </>
        );
    }
}

export class $Label extends $Word {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-label');
    }
}

export class $Byline extends $Paragraph {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-byline');
    }

    override write(): ReactNode {
        const book = this.book;
        if (book === undefined) return null;
        const Label = $(label);
        const Word = $(word);
        const Reference = $(reference);
        return (
            <>
                <Label>Author</Label> <Word>
                    <Reference>{book.author?.means?.identifier}</Reference>
                    {book.author?.name}
                </Word>
                {book.about === undefined ? null : <>
                    <Label>About</Label> <Word>
                        <Reference>{book.about.means?.identifier}</Reference>
                        {book.about.name}
                    </Word>
                </>}
                <Label>Subject</Label> <Word>
                    <Reference>{book.subject?.means?.identifier}</Reference>
                    {book.subject?.name}
                </Word>
            </>
        );
    }
}

export const RunningHead = $($RunningHead);
export const Label = $($Label);
const label = Label;
export const Byline = $($Byline);
