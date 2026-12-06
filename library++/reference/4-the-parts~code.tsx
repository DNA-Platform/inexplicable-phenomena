import { $, $check } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Format, $Heading, $Part, $Referent, $Section, $Writing, AnnotationSpecification, specify } from '@dna-platform/public';

// ANONYMOUS IS SAID OF A WRITING THAT IS NOT AN ADDRESS. A heading whose words are a reference takes the target's
// own id for itself, so a heading pointing at a chapter on the same page wears that chapter's address and two
// elements answer to it; the binder refuses the page and is right to. This strikes the id and leaves the link, so
// the heading goes where it points and is not a place to go. It unexpresses what stands after it, which is the
// package's own idiom for one word overruling another, and it is added after the heading's own define so that the
// referent is behind it. FLAGGED: the heading minting its target's id looks like a defect of the package rather
// than of this library, and is his to rule on.
export class $Anonymous extends $Annotation {
    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Referent)
                writing.annotations.express(annotation, false);
    }
}

// A FOLD IS A PART'S NAME IN A TABLE OF CONTENTS, and pressing it turns to that part's cover. Doug, 2026-12-05:
// "they start collapsed and when you click on another one, it is more like a chapter transition." It is one: the
// fold is a heading whose words are a reference to the part's cover, so a press is an ordinary turn and this
// class holds no state and answers no press of its own. It is anonymous, because its words are the cover's name
// and the cover already answers to that address.
export class $Fold extends $Heading {
    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-fold');
        const Anonymous = $(anonymous);
        this.annotations.add(this,
            <Anonymous />
        );
    }
}

// FOLDED IS SAID OF A TABLE OF CONTENTS whose sections are the book's parts. The section of the part the reader
// stands in is open and the rest are shut, so opening one is not a disclosure but the consequence of a turn, and
// a reader arriving at a cover, which wears no part, is shown every part shut. The sections are marked the way a
// paginated book marks its pages, by moving one class rather than by building anything, so a turn costs a paint.
export class $Folded extends $Annotation {
    specification = new FoldedSpecification();
    get folds(): $Section[] { return this.chapter?.text.find($Section) ?? []; }
    get name(): string { return this.chapter?.book?.bookmark?.annotations.expressed($Part)?.name ?? ''; }
    get section(): $Section | undefined {
        return this.name === '' ? undefined : this.folds.find(section => section.text.find($Fold)[0]?.name === this.name);
    }

    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-folded');
        const open = this.section;
        const opened = this.folds.find(section => [...section.classes].includes('pa-open'));
        if (opened === open) return;
        opened?.classes.revert(writing);
        open?.classes.add(writing, 'pa-open');
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

// A PART'S COVER IS THE CHAPTER THAT ANNOUNCES IT, Doug, 2026-12-05: "I always think of the way The Once and
// Future King had four parts and each one had a little tiny cover. In this case I would include a synopsis of the
// part in the part." And 2026-12-06: "have the name and description of the part on the left of the code, and
// perhaps put some sort of example as the code resource." So it is a chapter wearing a word, as a cover and a
// table of contents are: it carries the part's name as its title and the part's description as its writing, it
// is uncounted because it is not a chapter a reader is anywhere in, and the file it keeps beside it is the
// part's example. PROXY name.
export class $PartCover extends $Format {
    specification = new PartCoverSpecification();

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-part-cover');
        writing.classes.remove(this, 'pd-canonical');
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

export class FoldedSpecification extends AnnotationSpecification {
    @specify('folded is said of a chapter')
    $saidOfAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'folded is said of a chapter, and this is not one');
    }

    @specify('every section of a folded chapter is headed by a fold')
    $everySectionIsHeadedByAFold(writing: $Writing): void {
        const folded = writing.annotations.expressed($Folded);
        if (folded === undefined) return;
        $check(folded.folds.every(section => section.text.find($Fold).length === 1),
            'every section of a folded chapter is headed by a fold, and one of these has none or several');
    }
}

export class PartCoverSpecification extends AnnotationSpecification {
    @specify('a part cover is said of a chapter')
    $saidOfAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'a part cover is said of a chapter, and this is not one');
    }

    @specify('a part cover names the part it covers')
    $namesItsPart(writing: $Writing): void {
        $check(writing.annotations.expressed($Part) !== undefined,
            'a part cover names the part it covers, and this one wears no part');
    }

    @specify('a part cover is titled as its part is named')
    $isTitledAsItsPart(writing: $Writing): void {
        if (!(writing instanceof $Chapter)) return;
        const part = writing.annotations.expressed($Part)?.name;
        $check(writing.canonical?.name === part,
            `a part cover is titled as its part is named, and this one is titled "${writing.canonical?.name}" of the part "${part}"`);
    }
}

export const Anonymous = $($Anonymous);
export const Fold = $($Fold);
export const Folded = $($Folded);
export const PartCover = $($PartCover);

const anonymous = Anonymous;
