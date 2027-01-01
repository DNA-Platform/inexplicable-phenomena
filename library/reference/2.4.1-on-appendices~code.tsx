import { $, $check } from '@dna-platform/chemistry';
import { $Annotation, $Append, $Book, $Chapter, $Content, $Paragraph, $Section, $Writing, AnnotationSpecification, identifier, specify } from '@dna-platform/public';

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

const filePrefix = (chapter: $Chapter): string => `${identifier.slug(chapter.title?.name ?? '')}-`;

const allAppendixFiles = (chapter: $Chapter | undefined): $Append[] =>
    chapter?.book === undefined ? [] : appendixOf(chapter.book).filter(other => other !== chapter).flatMap(other => other.annotations.find($Append).reverse());

export const appendixFiles = (chapter: $Chapter | undefined): $Append[] =>
    chapter === undefined ? [] : allAppendixFiles(chapter).filter(file => file.$identifier.startsWith(filePrefix(chapter)));

export const appendixFile = (chapter: $Chapter | undefined, name: string, type = ''): $Append | undefined => {
    if (chapter === undefined) return undefined;
    const files = allAppendixFiles(chapter).filter(file => type === '' || file.$type === type);
    return files.find(file => file.$identifier === `${filePrefix(chapter)}${name}`) ?? files.find(file => file.$identifier === name);
};

export const fileName = (file: { $identifier: string; $type: string; chapter?: $Chapter }): string => {
    const { chapter } = file;
    const whole = `${file.$identifier}${file.$type}`;
    if (chapter?.book === undefined || !appendixOf(chapter.book).includes(chapter)) return whole;
    const prefix = chapter.book.text.find($Chapter).map(filePrefix).find(prefix => prefix !== '-' && whole.startsWith(prefix));
    return prefix === undefined ? whole : whole.slice(prefix.length);
};

export const Appendix = $($Appendix);
