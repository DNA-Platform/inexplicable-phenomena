import { ReactNode } from 'react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { binder } from '@/utilities/Binder';
import { html } from '@/utilities/Html';
import { specify } from '@/utilities/Specification';
import { $Writing } from '@/writing/Writing';
import { $Annotation, AnnotationSpecification } from '@/annotations/Annotation';
import { $Format } from '@/writing/Format';
import { $Reference, Reference as reference } from '@/writing/Reference';
import { $Chapter } from './Chapter';

export class $Cover extends $Format {
    specification = new CoverSpecification();
    style = selection.header``;

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-cover');
        writing.classes.remove(this, 'pd-canonical');
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

export class $Author extends $Annotation {
    specification = new AuthorSpecification();
    get name(): string { return binder.reference(html.copy(this.text))?.name ?? ''; }
    get means(): $Reference | undefined { return this.annotations.expressed($Reference); }

    protected override $Define(): void {
        super.$Define();
        const link = binder.reference(html.copy(this.text));
        if (link === undefined) return;
        const Reference = $(reference);
        this.annotations.add(this,
            <Reference>{link.identifier}</Reference>
        );
    }

    override write(): ReactNode { return this.name; }
}

export class $Subject extends $Annotation {
    specification = new SubjectSpecification();
    get name(): string { return binder.reference(html.copy(this.text))?.name ?? ''; }
    get means(): $Reference | undefined { return this.annotations.expressed($Reference); }

    protected override $Define(): void {
        super.$Define();
        const link = binder.reference(html.copy(this.text));
        if (link === undefined) return;
        const Reference = $(reference);
        this.annotations.add(this,
            <Reference>{link.identifier}</Reference>
        );
    }

    override write(): ReactNode { return this.name; }
}

export class $Topic extends $Annotation {
    specification = new TopicSpecification();
    get name(): string { return binder.reference(html.copy(this.text))?.name ?? ''; }
    get means(): $Reference | undefined { return this.annotations.expressed($Reference); }

    protected override $Define(): void {
        super.$Define();
        const link = binder.reference(html.copy(this.text));
        if (link === undefined) return;
        const Reference = $(reference);
        this.annotations.add(this,
            <Reference>{link.identifier}</Reference>
        );
    }

    override write(): ReactNode { return this.name; }
}

export class $About extends $Annotation {
    specification = new AboutSpecification();
    get name(): string { return binder.reference(html.copy(this.text))?.name ?? ''; }
    get means(): $Reference | undefined { return this.annotations.expressed($Reference); }

    protected override $Define(): void {
        super.$Define();
        const link = binder.reference(html.copy(this.text));
        if (link === undefined) return;
        const Reference = $(reference);
        this.annotations.add(this,
            <Reference>{link.identifier}</Reference>
        );
    }

    override write(): ReactNode { return this.name; }
}

export class CoverSpecification extends AnnotationSpecification {
    @specify('a cover is an annotation on a chapter')
    $isOnAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'a cover is an annotation on a chapter, and this is not one');
    }

    @specify('a cover carries its author')
    $carriesItsAuthor(writing: $Writing): void {
        $check(writing.is($Author), 'a cover carries its author, and this one carries none');
    }

    @specify('a cover carries its subject')
    $carriesItsSubject(writing: $Writing): void {
        $check(writing.is($Subject), 'a cover carries its subject, and this one carries none');
    }
}

export class AuthorSpecification extends AnnotationSpecification {
    @specify('an author is an annotation on a cover')
    $isOnACover(writing: $Writing): void {
        $check(writing instanceof $Chapter && writing.is($Cover), 'an author is an annotation on a cover, and this is not one');
    }
}

export class SubjectSpecification extends AnnotationSpecification {
    @specify('a subject is an annotation on a cover')
    $isOnACover(writing: $Writing): void {
        $check(writing instanceof $Chapter && writing.is($Cover), 'a subject is an annotation on a cover, and this is not one');
    }
}

export class TopicSpecification extends AnnotationSpecification {
    @specify('a topic is an annotation on a cover')
    $isOnACover(writing: $Writing): void {
        $check(writing instanceof $Chapter && writing.is($Cover), 'a topic is an annotation on a cover, and this is not one');
    }
}

export class AboutSpecification extends AnnotationSpecification {
    @specify('about is an annotation on a cover')
    $isOnACover(writing: $Writing): void {
        $check(writing instanceof $Chapter && writing.is($Cover), 'about is an annotation on a cover, and this is not one');
    }

    @specify('about names its own book')
    $namesItsOwnBook(writing: $Writing): void {
        const about = writing.annotations.expressed($About);
        const title = writing instanceof $Chapter ? writing.canonical : undefined;
        $check(about?.means?.identifier === title?.means?.identifier,
            'about names its own book, and this one names another');
    }
}

export const Cover = $($Cover);
export const Author = $($Author);
export const Subject = $($Subject);
export const Topic = $($Topic);
export const About = $($About);
