import { $, $check, $Block as $Written } from '@dna-platform/chemistry';
import { specify } from '@/utilities/Specification';
import { $Writing, WritingSpecification } from './Writing';
import { $Annotation, AnnotationSpecification } from '@/annotations/Annotation';

export class $Composition extends $Writing {
    specification = new CompositionSpecification();
    get level(): number { return this.annotations.expressed($Level)?.level ?? 1; }
    get composition(): $Composition | undefined { return this.parent instanceof $Composition ? this.parent : undefined; }
    get depth(): number { return this.composition instanceof this.constructor ? this.composition.depth + 1 : 0; }
    get canonical(): $Composition | undefined { return this.parts[0]; }
    get parts(): $Composition[] {
        return this.text.find($Composition).flatMap(composition =>
            composition instanceof this.constructor ? composition.parts : [composition]);
    }
}

export class $Level extends $Annotation {
    specification = new LevelSpecification();
    get level(): number {
        const written = this.text.at(0);
        return written instanceof $Written ? Number(written.elements.join('')) : 1;
    }
}

export class $Strict extends $Annotation {
    specification = new StrictSpecification();

    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Permissive)
                writing.annotations.express(annotation, false);
    }
}

export class $Permissive extends $Annotation {
    specification = new PermissiveSpecification();

    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Strict)
                writing.annotations.express(annotation, false);
    }
}

export class $Open extends $Annotation {
    specification = new OpenSpecification();

    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Closed)
                writing.annotations.express(annotation, false);
    }
}

export class $Closed extends $Annotation {
    specification = new ClosedSpecification();

    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Open)
                writing.annotations.express(annotation, false);
    }
}

export class $Inline extends $Annotation {
    specification = new InlineSpecification();

    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Block)
                writing.annotations.express(annotation, false);
    }
}

export class $Block extends $Annotation {
    specification = new BlockSpecification();

    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Inline)
                writing.annotations.express(annotation, false);
        writing.containers.replace(this, 'span', 'div');
    }

    override erase(writing: $Writing): void {
        writing.containers.revert(this);
    }
}

export class CompositionSpecification extends WritingSpecification { }

export class LevelSpecification extends AnnotationSpecification {
    @specify('a level is an annotation on a composition')
    $isOnAComposition(writing: $Writing): void {
        $check(writing instanceof $Composition, 'a level is an annotation on a composition, and this is not one');
    }

    @specify('a level is a number')
    $isANumber(writing: $Writing): void {
        $check(Number.isInteger(writing.annotations.expressed($Level)?.level ?? 1),
            'a level is a number, and this one was written as something else');
    }
}

export class StrictSpecification extends AnnotationSpecification {
    @specify('a strict composition contains parts at its level or one below')
    $containsPartsAtOrOneBelow(composition: $Composition): void {
        $check(composition instanceof $Composition, 'strict is an annotation on a composition, and this is not one');
        $check(composition.parts
            .every(part => part.level === composition.level || part.level === composition.level - 1),
            'a strict composition contains parts at its level or one below, and this one contains another');
    }
}

export class PermissiveSpecification extends AnnotationSpecification {
    @specify('a permissive composition contains parts at or below its level')
    $containsPartsAtOrBelow(composition: $Composition): void {
        $check(composition instanceof $Composition, 'permissive is an annotation on a composition, and this is not one');
        $check(composition.parts
            .every(part => part.level <= composition.level),
            'a permissive composition contains parts at or below its level, and this one contains one above');
    }
}

export class OpenSpecification extends AnnotationSpecification {
    @specify('open is an annotation on a composition')
    $isOnAComposition(writing: $Writing): void {
        $check(writing instanceof $Composition, 'open is an annotation on a composition, and this is not one');
    }
}

export class ClosedSpecification extends AnnotationSpecification {
    @specify('a closed composition contains only writing')
    $containsOnlyWriting(writing: $Writing): void {
        $check(writing instanceof $Composition, 'closed is an annotation on a composition, and this is not one');
        $check([...writing.text]
            .every(chemical => chemical instanceof $Writing),
            'a closed composition contains only writing, and this one contains something else');
    }
}

export class InlineSpecification extends AnnotationSpecification {
    @specify('inline is an annotation on a composition')
    $isOnAComposition(writing: $Writing): void {
        $check(writing instanceof $Composition, 'inline is an annotation on a composition, and this is not one');
    }
}

export class BlockSpecification extends AnnotationSpecification {
    @specify('block is an annotation on a composition')
    $isOnAComposition(writing: $Writing): void {
        $check(writing instanceof $Composition, 'block is an annotation on a composition, and this is not one');
    }
}

export const Composition = $($Composition);
export const Level = $($Level);
export const Strict = $($Strict);
export const Permissive = $($Permissive);
export const Open = $($Open);
export const Closed = $($Closed);
export const Inline = $($Inline);
export const Block = $($Block);
