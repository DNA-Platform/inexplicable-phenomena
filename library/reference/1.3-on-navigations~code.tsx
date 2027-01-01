import { ElementType, ReactElement, ReactNode } from 'react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { $Book, $Chapter, $Format, $Paragraph, $TableOfContents, $Writing, AnnotationSpecification, Reference as reference, Self as self, Word as word, specify } from '@dna-platform/public';

export class $Navigation extends $Paragraph {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-navigation');
    }

    protected override $Bound(): void {
        const chapter = this.chapter;
        const book = this.book;
        if (chapter !== undefined && book !== undefined && [...this.text].length === 0)
            this.text.add(this, ...turns(chapter, book));
        super.$Bound();
    }
}

export function turns(chapter: $Chapter, book: $Book): ReactElement[] {
    const Word = $(word);
    const turn = (to: $Chapter, glyph: string, key: string) => {
        const To = $(to === chapter ? self : reference);
        return (
            <Word key={key}>
                <To>{to.mention?.identifier}</To>
                {glyph}
            </Word>
        );
    };
    if (chapter.is($TableOfContents)) {
        const Reference = $(reference);
        return [
            <Word key="book">
                <Reference>{book.means?.identifier}</Reference>
                ◁
            </Word>,
            turn(chapter, '☐', 'table'),
            turn(chapter.next, '▷', 'next'),
        ];
    }
    return [turn(chapter.previous, '◁', 'previous'), turn(book.table ?? chapter, '☐', 'table'), turn(chapter.next, '▷', 'next')];
}

export class $Navigated extends $Format {
    specification = new NavigatedSpecification();
    override style = selection.div.withConfig({ componentId: 'navigation-style' })`
        &:not(:has(.pa-page.pa-open)) { display: none; }
        & > .pd-chapter.pa-page.pa-open { margin-block-start: 0; }
    `;
    protected _layer?: ElementType;
    protected get layer(): ElementType {
        if (this._layer !== undefined) return this._layer;
        const Style = this.style as ElementType;
        const [below] = [...this.text];
        const Below = $(below);
        return this._layer = ({ className, children }: { className?: string; children?: ReactNode }) => (
            <Style className={className}>
                {children}
                <Below />
            </Style>
        );
    }

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-navigated');
        writing.containers.add(this, this.layer);
    }

    override erase(writing: $Writing): void {
        writing.containers.revert(this);
        writing.classes.revert(this);
    }

    protected override $Define(): void {
        super.$Define();
        const Navigation = $(navigation);
        this.text.add(this,
            <Navigation />
        );
    }
}

export class NavigatedSpecification extends AnnotationSpecification {
    @specify('navigated is an annotation on a chapter')
    $isOnAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'navigated is an annotation on a chapter, and this is not one');
    }
}

export const Navigation = $($Navigation);
export const Navigated = $($Navigated);

const navigation = Navigation;
