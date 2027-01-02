import { $, $check } from '@dna-platform/chemistry';
import { $Annotation, $Append, $Book, $Chapter, $Content, $Paragraph, $Section, $Writing, AnnotationSpecification, specify } from '@dna-platform/public';

export class $Appendix extends $Annotation {
    specification = new AppendixSpecification();
    get chapters(): $Chapter[] {
        const section = this.parent;
        const book = this.book;
        if (!(section instanceof $Section) || book === undefined) return [];
        const places = section.text.find($Paragraph).map(entry => entry.annotations.expressed($Content)?.identifier);
        return book.text.find($Chapter).filter(chapter => places.includes(chapter.mention?.identifier));
    }

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-appendix');
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class AppendixSpecification extends AnnotationSpecification {
    @specify('an appendix is an annotation on a part of a table of contents')
    $isOnASection(writing: $Writing): void {
        $check(writing instanceof $Section, 'an appendix is an annotation on a part of a table of contents, and this is not one');
    }
}

export const appendixOf = (book: $Book): $Chapter[] =>
    (book.table?.text.find($Section) ?? []).flatMap(section => section.annotations.expressed($Appendix)?.chapters ?? []);

export const appendixFile = (chapter: $Chapter | undefined, name: string, type = ''): $Append | undefined => {
    if (chapter?.book === undefined) return undefined;
    return appendixOf(chapter.book)
        .filter(other => other !== chapter)
        .flatMap(other => other.annotations.find($Append).reverse())
        .find(file => file.$identifier === name && (type === '' || file.$type === type));
};

export const fileName = ({ $identifier, $type }: { $identifier: string; $type: string }): string => `${$identifier}${$type}`;

export const Appendix = $($Appendix);
