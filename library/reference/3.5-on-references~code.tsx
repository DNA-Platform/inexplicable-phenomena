import { $, $check } from '@dna-platform/chemistry';
import { $Annotation, $Reference, $Writing, AnnotationSpecification, specify } from '@dna-platform/public';

export class $Salience extends $Annotation {
    specification = new SalienceSpecification();
    protected salience = '';

    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Salience)
                writing.annotations.express(annotation, false);
        writing.classes.add(this, `pa-${this.salience}`);
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class $Silent extends $Salience {
    protected override salience = 'silent';
}

export class $Quiet extends $Salience {
    protected override salience = 'quiet';
}

export class $Glossed extends $Salience {
    protected override salience = 'glossed';
}

export class $Marked extends $Salience {
    protected override salience = 'marked';
}

export class $Cited extends $Salience {
    protected override salience = 'cited';
}

export class SalienceSpecification extends AnnotationSpecification {
    @specify('a salience is an annotation on a reference')
    $isOnAReference(writing: $Writing): void {
        $check(writing.annotations.expressed($Reference) !== undefined, 'a salience is an annotation on a reference, and this writing refers to nothing');
    }
}

export const Silent = $($Silent);
export const Quiet = $($Quiet);
export const Glossed = $($Glossed);
export const Marked = $($Marked);
export const Cited = $($Cited);
