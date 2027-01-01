import { ReactNode } from 'react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Cover as $PublicCover, $Paragraph, $Title, $Word, $Writing, AnnotationSpecification, Reference as reference, html, specify } from '@dna-platform/public';
import { signatureOf } from '../identity/.subject/1-my-signature~code.tsx';
import { Label as label } from './1.5-on-running-heads~code.tsx';

export class $Cover extends $PublicCover {
    override style = selection.header.withConfig({ componentId: 'cover-style' })`
        .pd-chapter.pa-cover { margin-block: ${({ theme }) => theme.space} calc(2 * ${({ theme }) => theme.space}); }
        .pa-cover .pd-title { margin-block: 0; font-size: calc(2.25 * ${({ theme }) => theme.size}); line-height: 1.2; }
        .pa-cover .pd-title::before { content: 'Cover'; }
        .pa-biography .pd-title::before { content: 'Biography'; }
        .pa-autobiography .pd-title::before { content: 'Autobiography'; }
    `;
}

export class $Tagline extends $Annotation {
    specification = new TaglineSpecification();
    get line(): string { return html.copy(this.text); }

    override write(): ReactNode { return this.line; }
}

export class TaglineSpecification extends AnnotationSpecification {
    @specify('a tagline is an annotation on a cover')
    $isOnACover(writing: $Writing): void {
        $check(writing instanceof $Chapter && writing.is($Cover), 'a tagline is an annotation on a cover, and this is not one');
    }
}

export class $TitleLine extends $Annotation {
    specification = new TitleLineSpecification();
    get line(): string { return html.copy(this.text).trim(); }
}

export class TitleLineSpecification extends AnnotationSpecification {
    @specify('a title line is an annotation on a title')
    $isOnATitle(writing: $Writing): void {
        $check(writing instanceof $Title, 'a title line is an annotation on a title, and this is not one');
    }

    @specify('the lines of a title are the title\'s own name')
    $areTheirTitlesName(writing: $Writing): void {
        if (!(writing instanceof $Title)) return;
        const said = [...writing.annotations.find($TitleLine)].reverse().map(one => one.line).join(' ');
        $check(said === writing.name,
            `the lines of a title are the title's own name, and these are "${said}" where the title is "${writing.name}"`);
    }
}

export class $FrontName extends $Word {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-front-name');
    }
}

export class $FrontLine extends $Word {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-front-line');
    }
}

export class $FrontAuthor extends $Word {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-front-author');
    }
}

export class $FrontTagline extends $Word {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-front-tagline');
    }
}

export class $FrontImprint extends $Word {
    $label = '';

    override write(): ReactNode {
        if (this.$label === '') return super.write();
        const Label = $(label);
        return (
            <>
                <Label>{this.$label}</Label>
                {' '}
                {super.write()}
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-front-imprint');
    }
}

export class $Front extends $Paragraph {
    $start: $Chapter | undefined = undefined;
    get lines(): $TitleLine[] { return [...(this.book?.title?.annotations.find($TitleLine) ?? [])].reverse(); }

    override write(): ReactNode {
        const book = this.book;
        if (book === undefined) return null;
        const Name = $(frontName);
        const Line = $(frontLine);
        const Author = $(frontAuthor);
        const Tagline = $(frontTagline);
        const Imprint = $(frontImprint);
        const Reference = $(reference);
        const tagline = book.cover?.annotations.expressed($Tagline);
        const lines = this.lines;
        const address = this.$start?.mention?.identifier;
        return (
            <>
                <a
                    className="pd-board"
                    href={address}
                    tabIndex={-1}
                    aria-hidden="true"
                />
                <Name>
                    <Reference>{address}</Reference>
                    {lines.length === 0 ? book.title?.name : lines.map((line, at) => (
                        <Line key={at}>{line.line}</Line>
                    ))}
                </Name>
                <Author>
                    <Reference>{book.author?.means?.identifier}</Reference>
                    {signatureOf(book.author) ?? book.author?.name}
                </Author>
                {tagline === undefined ? null : (
                    <Tagline>{tagline.line}</Tagline>
                )}
                <Imprint label="Subject">
                    <Reference>{book.subject?.means?.identifier}</Reference>
                    {book.subject?.name}
                </Imprint>
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-front');
    }
}

export const Cover = $($Cover);
export const Tagline = $($Tagline);
export const TitleLine = $($TitleLine);
export const FrontName = $($FrontName);
export const FrontLine = $($FrontLine);
export const FrontAuthor = $($FrontAuthor);
export const FrontTagline = $($FrontTagline);
export const FrontImprint = $($FrontImprint);
export const Front = $($Front);

const frontName = FrontName;
const frontLine = FrontLine;
const frontAuthor = FrontAuthor;
const frontTagline = FrontTagline;
const frontImprint = FrontImprint;
