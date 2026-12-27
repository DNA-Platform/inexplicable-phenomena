import { ReactNode } from 'react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { binder } from '@/utilities/Binder';
import { html } from '@/utilities/Html';
import { specify } from '@/utilities/Specification';
import { $Writing } from '@/writing/Writing';
import { AnnotationSpecification } from '@/annotations/Annotation';
import { $Format } from '@/writing/Format';
import { $Reference } from '@/writing/Reference';
import { $Chapter } from './Chapter';
import { $Part } from './Part';

export class $TableOfContents extends $Format {
    specification = new TableOfContentsSpecification();
    style = selection.nav``;
    get contents(): $Reference[] {
        const mentions = (chapter: $Chapter): $Reference[] =>
            [...(chapter.mention === undefined ? [] : [chapter.mention]), ...chapter.text.find($Chapter).flatMap(mentions)];
        return this.book?.text.find($Chapter).flatMap(mentions) ?? [];
    }
    get parts(): $Part[] {
        const parts: $Part[] = [];
        for (const part of this.book?.text.find($Chapter).map(chapter => chapter.part) ?? [])
            if (part !== undefined && !parts.some(found => found.name === part.name)) parts.push(part);
        return parts;
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-table-of-contents');
        writing.classes.remove(this, 'pd-canonical');
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

export class $Content extends $Reference {
    span = selection.span.attrs({ className: 'pa-content' })``;
    get name(): string { return binder.reference(html.copy(this.text))?.name ?? ''; }
    override get identifier(): string { return binder.reference(html.copy(this.text))?.identifier ?? ''; }

    override note(): ReactNode {
        const Span = this.span;
        return <Span>{this.name}</Span>;
    }
}

export class TableOfContentsSpecification extends AnnotationSpecification {
    @specify('a table of contents is an annotation on a chapter')
    $isOnAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'a table of contents is an annotation on a chapter, and this is not one');
    }
}

export const TableOfContents = $($TableOfContents);
export const Content = $($Content);
