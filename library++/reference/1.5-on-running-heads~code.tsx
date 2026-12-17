import { ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Chapter, $Paragraph, $Word, Reference as reference, Word as word } from '@dna-platform/public';
import { PageMode as pageMode } from './2.4.3-on-editors~code.tsx';
import { Switch as switchOf } from './2.4.6-on-switches~code.tsx';
import { Navigation as navigation, turns } from './1.3-on-navigations~code.tsx';
import { appendixOf } from './2.4.1-on-appendices~code.tsx';

export class $RunningHead extends $Paragraph {
    $start: $Chapter | undefined = undefined;

    override write(): ReactNode {
        const book = this.book;
        if (book === undefined) return null;
        const Word = $(word);
        const Reference = $(reference);
        const Switch = $(switchOf);
        const Label = $(label);
        const Navigation = $(navigation);
        const open = book.bookmark;
        const index = open !== undefined && 'index' in open && typeof open.index === 'number' ? open.index : 0;
        const appendix = open === undefined ? -1 : appendixOf(book).indexOf(open);
        const openLabel = appendix > -1 ? `Appendix ${appendix + 1}` : index > 0 ? `Chapter ${index}` : '';
        const [previous, table, next] = open === undefined ? [] : turns(open, book);
        return (
            <>
                <span className="pd-view">
                    <Switch annotation={pageMode}>
                        book view
                    </Switch>
                </span>
                <span
                    className="pd-book-title"
                    data-to="table"
                >
                    <Word>
                        <Reference>{this.$start?.mention?.identifier}</Reference>
                        {book.title?.name}
                    </Word>
                </span>
                <span
                    className="pd-book-title"
                    data-to="cover"
                >
                    <Word>
                        <Reference>{book.means?.identifier}</Reference>
                        {book.title?.name}
                    </Word>
                </span>
                <span className="pd-canonical-interactive">
                    <Word>
                        <Reference>{book.means?.identifier}</Reference>
                        ☐
                    </Word>
                </span>
                {open === undefined ? null : (
                    <span
                        key={open.mention?.identifier}
                        className="pd-turns"
                    >
                        {openLabel === '' ? null : (
                            <Label>
                                {openLabel}
                            </Label>
                        )}
                        <Navigation chapter={open}>
                            {previous}
                            {table}
                            {next}
                        </Navigation>
                    </span>
                )}
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-running-head');
    }
}

export class $Label extends $Word {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-label');
    }
}

export const RunningHead = $($RunningHead);
export const Label = $($Label);

const label = Label;
