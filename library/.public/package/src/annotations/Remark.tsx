import { $, $check } from '@dna-platform/chemistry';
import { specify } from '@/utilities/Specification';
import { html } from '@/utilities/Html';
import { $Writing } from '@/writing/Writing';
import { $Annotation, AnnotationSpecification } from './Annotation';

export class $Remark extends $Annotation {
    specification = new RemarkSpecification();

    override defines(writing: $Writing): void { writing.classes.add(this, 'pa-remark'); }
    override erase(writing: $Writing): void { writing.classes.revert(this); }
}

export class RemarkSpecification extends AnnotationSpecification {
    @specify('a remark contains an assertion about its writing')
    $containsAnAssertion(writing: $Writing): void {
        $check(writing.annotations.find($Remark).every(remark => html.copy(remark.text).trim() !== ''),
            'a remark contains an assertion about its writing, and this one is empty');
    }
}

export const Remark = $($Remark);
