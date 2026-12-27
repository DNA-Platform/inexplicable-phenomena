import { $, $check } from '@dna-platform/chemistry';
import { specify } from '@/utilities/Specification';
import { html } from '@/utilities/Html';
import { $Writing } from '@/writing/Writing';
import { $Annotation, AnnotationSpecification } from './Annotation';

export class $Note extends $Annotation {
    specification = new NoteSpecification();

    override defines(writing: $Writing): void { writing.classes.add(this, 'pa-note'); }
    override erase(writing: $Writing): void { writing.classes.revert(this); }
}

export class NoteSpecification extends AnnotationSpecification {
    @specify('a note contains what a person noted about its writing')
    $containsWhatAPersonNoted(writing: $Writing): void {
        $check(writing.annotations.find($Note).every(note => html.copy(note.text).trim() !== ''),
            'a note contains what a person noted about its writing, and this one is empty');
    }
}

export const Note = $($Note);
