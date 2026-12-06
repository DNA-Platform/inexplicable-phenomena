import { $TheLibrary } from './6-the-book~code.tsx';
import { EditorMode } from './12-the-reference-manual~code.tsx';
import { ManualSpecification } from './13-the-form~code.tsx';

// A REFERENCE MANUAL OPENS IN THE EDITOR, Sprint 131, Doug, 2026-11-17: "Reference manuals should default to full but
// maybe appendix authors can choose?" — said after the library's own define, so it stands before the page the library
// says and suppresses it; a press on the bar still chooses.
//
// AND IT HOLDS ITS CHAPTERS TO A FORM, Doug, 2026-12-06: "we need to specify the reference manual more specifically,
// guess and check isn't working." The form is stated in The Form and enforced from here, on the book, because the
// book is the layout and a rule said in every chapter is a rule its chapters can disagree about.
export default class $TheManual extends $TheLibrary {
    override specification = new ManualSpecification();

    protected override $Define(): void {
        super.$Define();
        this.annotations.add(this,
            <EditorMode />
        );
    }
}
