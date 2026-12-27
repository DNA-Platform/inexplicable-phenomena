import { $, $check } from '@dna-platform/chemistry';
import { html } from '@/utilities/Html';
import { specify } from '@/utilities/Specification';
import { $Writing } from '@/writing/Writing';
import { $Annotation, AnnotationSpecification } from '@/annotations/Annotation';
import { $Chapter } from './Chapter';

export class $Part extends $Annotation {
    specification = new PartSpecification();
    get name(): string { return html.copy(this.text).trim(); }
    get chapters(): $Chapter[] {
        return this.book?.text.find($Chapter).filter(chapter => chapter.part?.name === this.name) ?? [];
    }

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-part');
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class PartSpecification extends AnnotationSpecification {
    @specify('a part is an annotation on a chapter')
    $isOnAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'a part is an annotation on a chapter, and this is not one');
    }

    @specify('a part has a name')
    $hasAName(writing: $Writing): void {
        $check(writing.annotations.expressed($Part)?.name !== '', 'a part has a name, and this one has none');
    }
}

export const Part = $($Part);
