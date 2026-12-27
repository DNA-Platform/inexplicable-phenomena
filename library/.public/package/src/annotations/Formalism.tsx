import { $, $check } from '@dna-platform/chemistry';
import { specify } from '@/utilities/Specification';
import { html } from '@/utilities/Html';
import { $Writing } from '@/writing/Writing';
import { $Annotation, AnnotationSpecification } from './Annotation';

export class $Formalism extends $Annotation {
    specification = new FormalismSpecification();

    override defines(writing: $Writing): void { writing.classes.add(this, 'pa-formalism'); }
    override erase(writing: $Writing): void { writing.classes.revert(this); }
}

export class FormalismSpecification extends AnnotationSpecification {
    @specify('a formalism contains the definition, notation or construction introduced in its writing')
    $containsWhatIsIntroduced(writing: $Writing): void {
        $check(writing.annotations.find($Formalism).every(formalism => html.copy(formalism.text).trim() !== ''),
            'a formalism contains the definition, notation or construction introduced in its writing, and this one is empty');
    }
}

export const Formalism = $($Formalism);
