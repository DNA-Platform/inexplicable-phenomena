import { $, $check } from '@dna-platform/chemistry';
import { $Content, $Paragraph, $Parenthetical, $Word, $Writing, AnnotationSpecification, specify } from '@dna-platform/public';

export class $Index extends $Parenthetical {
    override specification = new IndexSpecification();
    get entries(): $Content[] {
        const writing = this.parent;
        return writing instanceof $Paragraph ? writing.text.find($Word).flatMap(word => word.annotations.expressed($Content) ?? []) : [];
    }
    get names(): $Content[] { return this.entries.filter(({ name }) => !name.includes('.')); }
    get resources(): $Content[] { return this.entries.filter(({ name }) => name.includes('.')); }
}

export class IndexSpecification extends AnnotationSpecification {
    @specify('each word of an index is a link to the chapter that defines it')
    $linksEachWord(writing: $Writing): void {
        $check(writing instanceof $Paragraph && writing.text.find($Word).every(word => word.annotations.expressed($Content) !== undefined), 'each word of an index is a link to the chapter that defines it, and one of these is not');
    }
}

export const Index = $($Index);
