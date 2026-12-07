import { ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Book, $Chapter, $Cover, $Paragraph, $Section, Paginated, Theme } from '@dna-platform/public';
import { LibraryTheme } from './7-the-theme~code.tsx';
import { RunningHead as runningHead } from './8-the-running-head-and-the-byline~code.tsx';
import { $Navigation, Front as front, Navigated as navigated } from './9-the-faces~code.tsx';
import { $Branch, Branch as branch, Editor, FilePage as filePage, PageMode } from './12-the-reference-manual~code.tsx';

export class $TheLibrary extends $Book {
    get start(): $Chapter | undefined {
        return this.table;
    }

    pages(): ReactNode {
        const editing = [...this.classes].includes('pa-editing');
        const open = this.bookmark ?? this.cover;
        const table = this.table;
        return [...this.text].map((chemical, index) => {
            if (editing && chemical instanceof $Chapter && chemical !== open && chemical !== table) return null;
            const Chemical = $(chemical);
            return <Chemical key={index} />;
        });
    }

    override write(): ReactNode {
        const RunningHead = $(runningHead);
        const Front = $(front);
        const FilePage = $(filePage);
        return (
            <>
                <RunningHead
                    chapter={this.cover}
                    start={this.start}
                />
                <Front
                    chapter={this.cover}
                    start={this.start}
                />
                {this.pages()}
                <FilePage chapter={this.cover} />
            </>
        );
    }

    protected override turn(): void {
        window.scrollTo(0, 0);
    }

    protected override $Define(): void {
        super.$Define();
        this.annotations.add(this,
            <Editor />,
            <Paginated />,
            <PageMode />
        );
    }

    protected override $Bound(): void {
        const Navigated = $(navigated);
        const Branch = $(branch);
        for (const section of this.table?.text.find($Section) ?? [])
            for (const entry of section.text.find($Paragraph))
                if (entry.annotations.expressed($Branch) === undefined) entry.annotations.append(this, <Branch />);
        for (const chapter of this.text.find($Chapter)) {
            if (chapter.is($Cover) || chapter.text.find($Navigation).length > 0) continue;
            chapter.annotations.add(this, <Navigated />);
            chapter.annotations.define();
        }
        super.$Bound();
    }
}

export const TheLibrary = $($TheLibrary);
$(TheLibrary, Theme)(LibraryTheme);
