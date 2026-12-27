import { $, $check } from '@dna-platform/chemistry';
import { specify } from '@/utilities/Specification';
import { $Writing } from './Writing';
import { $Annotation, AnnotationSpecification } from '@/annotations/Annotation';
import { $Chapter } from '@/libraries/Chapter';

export class $Append extends $Annotation {
    specification = new AppendSpecification();
    $identifier = '';
    $type = '';

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pa-append');
    }
}

export class AppendSpecification extends AnnotationSpecification {
    @specify('an append is an annotation on a chapter')
    $isOnAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'an append is an annotation on a chapter, and this is not one');
    }
}

export const Append = $($Append);
