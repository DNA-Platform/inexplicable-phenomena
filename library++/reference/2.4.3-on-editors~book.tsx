import { $ } from '@dna-platform/chemistry';
import { $Book } from './2-on-books~code.tsx';
import { EditorMode as editorMode } from './2.4.3-on-editors~code.tsx';

export class $EditedBook extends $Book {
    protected override $Define(): void {
        super.$Define();
        const EditorMode = $(editorMode);
        this.annotations.add(this,
            <EditorMode />
        );
    }
}
