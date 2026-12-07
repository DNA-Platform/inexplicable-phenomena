import { ReactNode } from 'react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Writing, AnnotationSpecification, specify } from '@dna-platform/public';

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const written = (at: string): string => {
    const [year, month, day] = at.split('-');
    const name = months[Number(month) - 1];
    return name === undefined || day === undefined ? at : `${Number(day)} ${name} ${year}`;
};

export class $Post extends $Annotation {
    specification = new PostSpecification();
    $at = '';
    time = selection.time.attrs({ className: 'pa-dateline' })``;

    override note(): ReactNode {
        if (this.$at === '') return null;
        const Time = this.time;
        return <Time dateTime={this.$at}>{written(this.$at)}</Time>;
    }

    override defines(writing: $Writing): void { writing.classes.add(this, 'pa-post'); }
    override erase(writing: $Writing): void { writing.classes.revert(this); }
}

export class PostSpecification extends AnnotationSpecification {
    @specify('a post is said of a chapter')
    $saidOfAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'a post is said of a chapter, and this is not one');
    }

    @specify('a post carries the day it was published')
    $carriesItsDay(writing: $Writing): void {
        $check(writing.annotations.find($Post).every(post => !Number.isNaN(Date.parse(post.$at))),
            'a post carries the day it was published, and this one carries no day a machine can read');
    }
}

export const Post = $($Post);
