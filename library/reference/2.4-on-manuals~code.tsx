import { $, $check } from '@dna-platform/chemistry';
import { $Book as $PublicBook, BookSpecification, specify } from '@dna-platform/public';
import { $Book } from './2-on-books~code.tsx';
import { $Chapter } from './1-on-chapters~code.tsx';
import { EditorMode as editorMode } from './2.4.3-on-editors~code.tsx';

export class $ReferenceManual extends $Book {
    override specification = new ReferenceManualSpecification();
    override get start() {
        return this.text.find($Chapter).find(chapter => chapter.part !== undefined) ?? super.start;
    }

    protected override $Define(): void {
        super.$Define();
        const EditorMode = $(editorMode);
        this.annotations.add(this,
            <EditorMode />
        );
    }
}

export class ReferenceManualSpecification extends BookSpecification {
    @specify('every chapter of a reference manual stands in a part')
    $everyChapterStandsInAPart(book: $PublicBook): void {
        for (const chapter of book.text.find($Chapter))
            $check(!chapter.numbered || chapter.part !== undefined,
                `every chapter of a reference manual stands in a part, and "${chapter.title?.name}" stands in none`);
    }
}

