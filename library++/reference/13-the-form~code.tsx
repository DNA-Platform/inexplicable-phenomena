import { $check } from '@dna-platform/chemistry';
import { $Book, $Chapter, $Heading, $Line, $Paragraph, $Part, $Section, BookSpecification, html, specify } from '@dna-platform/public';

// A special chapter is left out: a cover, a synopsis, a table and a part's cover are not written as
// specifications and have no numbered sections to count. They are found by the mark the counter keeps rather
// than by the word they wear, because every chapter of this library wears a format of some kind — measured 6
// December 2026, 0 of 17 chapters of this manual carry none — and only a special chapter takes the canonical
// mark off itself when it defines.
const chaptersOf = (book: $Book): $Chapter[] =>
    book.text.find($Chapter).filter(chapter => [...chapter.classes].includes('pd-canonical'));

// find() is one level deep, and a clause stands in a paragraph inside the section rather than in the section.
const clausesOf = (section: $Section): $Line[] =>
    section.text.find($Paragraph).flatMap(paragraph => paragraph.text.find($Line));

const opening = (writing: $Heading | $Line): string => html.copy(writing.text).trim();

// THE FORM OF A MANUAL'S CHAPTERS, HELD BY THE BOOK AND NOT BY EACH CHAPTER. Doug, 2026-12-06: "We need to
// specify the reference manual more specifically. Guess and check isn't working." The form had been stated in a
// chapter of the manual and struck on 21 November 2026 to be specified again from nothing; stated alone it is a
// convention, and a convention is the thing guess and check is for. Here it is a refusal carrying a sentence, so
// a chapter written the wrong way does not reach a page for him to find.
//
// IT IS THE BOOK'S BECAUSE THE BOOK IS THE LAYOUT, and because a rule said in every chapter is a rule eight
// chapters can disagree about. Nothing is written in a chapter to opt into this: standing in the manual is the
// opting in.
export class ManualSpecification extends BookSpecification {
    @specify('every chapter of a manual stands in a part')
    $everyChapterStandsInAPart(book: $Book): void {
        for (const chapter of chaptersOf(book))
            $check(chapter.annotations.expressed($Part) !== undefined,
                `every chapter of a manual stands in a part, and "${chapter.canonical?.name}" stands in none`);
    }

    @specify('a manual numbers its sections from one, in order')
    $numbersItsSections(book: $Book): void {
        for (const chapter of chaptersOf(book))
            for (const [at, section] of chapter.text.find($Section).entries()) {
                const heading = section.text.find($Heading)[0];
                if (heading === undefined) continue;
                $check(opening(heading).startsWith(`${at + 1}. `),
                    `a manual numbers its sections from one, in order, and "${chapter.canonical?.name}" stands "${opening(heading)}" ${at + 1}st`);
            }
    }

    @specify('a manual numbers its clauses within their section')
    $numbersItsClauses(book: $Book): void {
        for (const chapter of chaptersOf(book))
            for (const [at, section] of chapter.text.find($Section).entries())
                for (const [index, line] of clausesOf(section).entries())
                    $check(opening(line).startsWith(`${at + 1}.${index + 1} `),
                        `a manual numbers its clauses within their section, and "${chapter.canonical?.name}" stands "${opening(line).slice(0, 32)}" at ${at + 1}.${index + 1}`);
    }
}
