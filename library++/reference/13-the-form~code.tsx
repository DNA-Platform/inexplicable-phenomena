import { $, $check } from '@dna-platform/chemistry';
import { $Book, $Chapter, $Cover, $Heading, $Line, $Paragraph, $Part, $Section, $Synopsis, $TableOfContents, BookSpecification, html, specify } from '@dna-platform/public';
import { $TheLibrary } from './6-the-book~code.tsx';
import { $ContentTree, ContentTree as contentTree, EditorMode } from './12-the-reference-manual~code.tsx';

const chaptersOf = (book: $Book): $Chapter[] =>
    book.text.find($Chapter).filter(chapter => [...chapter.classes].includes('pd-canonical'));

const clausesOf = (section: $Section): $Line[] =>
    section.text.find($Paragraph).flatMap(paragraph => paragraph.text.find($Line));

const opening = (writing: $Heading | $Line): string => html.copy(writing.text).trim();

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

export class $TheManual extends $TheLibrary {
    override specification = new ManualSpecification();
    override get start(): $Chapter | undefined {
        return this.text.find($Chapter).find(chapter => !chapter.is($Cover) && !chapter.is($Synopsis) && !chapter.is($TableOfContents)) ?? super.start;
    }

    protected override $Define(): void {
        super.$Define();
        this.annotations.add(this,
            <EditorMode />
        );
    }

    protected override $Bound(): void {
        const table = this.table;
        if (table !== undefined && table.annotations.expressed($ContentTree) === undefined) {
            const ContentTree = $(contentTree);
            table.annotations.add(this,
                <ContentTree />
            );
            table.annotations.define();
        }
        super.$Bound();
    }
}
