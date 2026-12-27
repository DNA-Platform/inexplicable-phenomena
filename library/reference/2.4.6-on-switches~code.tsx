import { ReactNode } from 'react';
import { $, $check, $Chemical } from '@dna-platform/chemistry';
import { $Annotation, $Book, $Word, $Writing, AnnotationSpecification, ContainerProps, Given, specify } from '@dna-platform/public';

export class $Option extends $Annotation {
    specification = new OfABookSpecification();

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class OfABookSpecification extends AnnotationSpecification {
    @specify('this is an annotation on a book')
    $isOnABook(writing: $Writing): void {
        $check(writing instanceof $Book, 'this is an annotation on a book, and this is not one');
    }
}

export class $Switch extends $Word {
    $annotation: Given<$Annotation> | undefined = undefined;
    $inverse = false;
    get on(): boolean {
        const chosen = this.$annotation !== undefined && [this.book!.$is].flat().includes(this.$annotation);
        return chosen !== this.$inverse;
    }

    $Switch(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'button');
    }

    override container(props: ContainerProps): ReactNode {
        return super.container({ type: 'button', 'aria-pressed': this.on, onClick: () => this.press(), ...props });
    }

    press(): void {
        const book = this.book!;
        const chosen = this.$annotation;
        if (chosen === undefined) return;
        const annotations = [book.$is].flat();
        book.$is = annotations.includes(chosen)
            ? annotations.filter(annotation => annotation !== chosen)
            : [chosen, ...annotations];
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-switch');
    }
}

export class $Tab extends $Switch {
    $family: Given<$Annotation>[] = [];
    override get on(): boolean {
        const book = this.book!;
        const own = this.$annotation;
        if (own === undefined) return false;
        const chosen = [book.$is].flat();
        if (chosen.some(annotation => this.$family.includes(annotation))) return chosen.includes(own);
        return book.annotations.expressed(own) !== undefined;
    }

    override press(): void {
        const book = this.book!;
        const own = this.$annotation;
        if (own === undefined) return;
        const annotations = [book.$is].flat().filter(annotation => !this.$family.includes(annotation));
        book.$is = [own, ...annotations];
        requestAnimationFrame(() => requestAnimationFrame(() => this.follow()));
    }

    follow(): void {
        const bar = [...document.querySelectorAll<HTMLElement>('.pd-listing-bar')].find(one => one.getClientRects().length > 0);
        if (bar === undefined) return;
        const box = bar.getBoundingClientRect();
        if (box.top < 0 || box.bottom > innerHeight) bar.scrollIntoView({ block: 'start' });
    }
}

export const Switch = $($Switch);
export const Tab = $($Tab);
