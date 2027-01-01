import { CSSProperties, ReactNode } from 'react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { $Annotation, $Chapter as $PublicChapter, $Cover, $Title, $Writing, AnnotationSpecification, ContainerProps, html, specify } from '@dna-platform/public';
import { $TableOfContents } from './1.1-on-contents~code.tsx';
import { Navigated as navigated } from './1.3-on-navigations~code.tsx';

export const chapterPlace = (chapter: $PublicChapter | undefined): string =>
    `${chapter?.book?.title?.name ?? ''} / ${chapter?.title?.name ?? ''}`;

export class $Chapter extends $PublicChapter {
    get numbered(): boolean { return [...this.classes].includes('pd-canonical'); }
    get index(): number {
        const numbered = this.book?.text.find($Chapter).filter(chapter => chapter.numbered) ?? [];
        return numbered.indexOf(this) + 1;
    }

    override get next(): $PublicChapter { return this.turn(1); }
    override get previous(): $PublicChapter { return this.turn(-1); }

    override container(props: ContainerProps): ReactNode {
        const style = { '--index': this.index } as CSSProperties;
        return super.container({ style, ...props });
    }

    protected turn(by: 1 | -1): $PublicChapter {
        const chapters = this.book?.table?.annotations.expressed($TableOfContents)?.chapters ?? this.book?.text.find($PublicChapter) ?? [];
        const at = chapters.indexOf(this);
        return at === -1 ? this : chapters[at + by] ?? this;
    }

    protected override $Bound(): void {
        if (!this.is($Cover)) {
            const Navigated = $(navigated);
            this.annotations.add(this,
                <Navigated />
            );
            this.annotations.define();
        }
        super.$Bound();
    }
}

export class $Subtitle extends $Annotation {
    specification = new SubtitleSpecification();
    span = selection.span.withConfig({ componentId: 'subtitle-style' }).attrs({ className: 'pa-subtitle' })``;
    get line(): string { return html.copy(this.text).trim(); }

    override note(): ReactNode {
        const Span = this.span;
        return <Span>{this.line}</Span>;
    }

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-subtitled');
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class SubtitleSpecification extends AnnotationSpecification {
    @specify('a subtitle is an annotation on a title')
    $isOnATitle(writing: $Writing): void {
        $check(writing instanceof $Title, 'a subtitle is an annotation on a title, and this is not one');
    }

    @specify('a subtitle has its line')
    $hasItsLine(writing: $Writing): void {
        $check(writing.annotations.find($Subtitle).every(subtitle => subtitle.line !== ''),
            'a subtitle has its line, and this one is empty');
    }
}

export const Chapter = $($Chapter);
export const Subtitle = $($Subtitle);
