import { ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Chapter, $Paragraph, $Section, Reference as reference, Word as word } from '@dna-platform/public';
import { Label as label } from './1.5-on-running-heads~code.tsx';
import type { $Book } from './2-on-books~code.tsx';

export class $SectionCatalogue extends $Paragraph {
    here = -1;
    get open(): $Chapter | undefined { return this.book?.bookmark; }
    get sections(): $Section[] {
        const named = (section: $Section): boolean => section.mention !== undefined;
        const first = this.open?.text.find($Section).filter(named) ?? [];
        return first.flatMap(section => [section, ...section.text.find($Section).filter(named)]);
    }

    override write(): ReactNode {
        const sections = this.sections;
        if (sections.length === 0) return null;
        const here = this.here;
        const open = this.open;
        const Label = $(label);
        return (
            <>
                <span className="pd-catalogue-head">
                    <Label>
                        sections
                    </Label>
                    <span
                        key={here}
                        className="pd-turns"
                    >
                        {this.turn(sections[here - 1]?.mention?.identifier, '◁')}
                        {this.turn(sections[here + 1]?.mention?.identifier, '▷')}
                    </span>
                </span>
                <span
                    key={open?.mention?.identifier}
                    className="pd-catalogue-group"
                >
                    {this.turn(open?.mention?.identifier, open?.title?.name)}
                </span>
                {sections.map((section, at) => (
                    <span
                        key={section.mention?.identifier}
                        className={[this.groups(section) ? 'pd-catalogue-group' : 'pd-catalogue-entry', at === here ? 'pa-here' : ''].filter(Boolean).join(' ')}
                    >
                        {this.turn(section.mention?.identifier, section.canonical?.name)}
                    </span>
                ))}
            </>
        );
    }

    groups(section: $Section): boolean {
        return section.parent === this.open && section.text.find($Section).some(inside => inside.mention !== undefined);
    }

    locate(): void {
        const spots = this.sections.map(section => String(section.canonical?.id.value ?? ''));
        const line = innerHeight * .4;
        const passed = spots.findLastIndex(spot => {
            const heading = document.getElementById(spot);
            return heading !== null && heading.checkVisibility({ visibilityProperty: true }) && heading.getBoundingClientRect().top <= line;
        });
        const ended = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight;
        const here = ended ? Math.max(passed, spots.indexOf((this.book as $Book | undefined)?.spot ?? '')) : passed;
        if (here !== this.here) this.here = here;
    }

    protected turn(identifier: string | undefined, words: ReactNode): ReactNode {
        const Word = $(word);
        const Reference = $(reference);
        if (identifier === undefined) return <Word>{words}</Word>;
        return (
            <Word>
                <Reference>{identifier}</Reference>
                {words}
            </Word>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-section-catalogue');
    }
}

export const SectionCatalogue = $($SectionCatalogue);
