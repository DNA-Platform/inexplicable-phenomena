import { Fragment, ReactNode } from 'react';
import { $, $Atom, $check, $Chemical, next } from '@dna-platform/chemistry';
import { $Annotation, $Chapter, $Format, $Referent, $Section, $Writing, AnnotationSpecification, Reference as reference, Word as word, specify } from '@dna-platform/public';
import { around } from './2-on-books~code.tsx';
import { whereabouts } from './3.1-on-journeys~code.tsx';

const inside = (writing: $Writing): $Section[] => writing.text.find($Section);

const referents = (writing: $Writing): string[] => [
    ...[writing.annotations.expressed($Referent)?.identifier].filter((identifier): identifier is string => identifier !== undefined),
    ...[...writing.text].flatMap(chemical => chemical instanceof $Writing ? referents(chemical) : []),
];

const within = (writing: $Writing): $Section[] => inside(writing).flatMap(section => [section, ...within(section)]);

const slidesUnder = (section: $Section): $Section[] => inside(section).length === 0 ? [section] : inside(section).flatMap(slidesUnder);

const sectionAddress = (section: $Section): string => new URL(section.mention?.identifier ?? '', location.href).hash;

const reducedMotion = '(prefers-reduced-motion: reduce)';

export const opened = <Section,>(sections: Section[], sectionsOf: (section: Section) => Section[], holding: (section: Section) => boolean): Section[] => {
    if (sections.length === 0) return [];
    const section = sections.find(holding) ?? sections[0];
    return [section, ...opened(sectionsOf(section), sectionsOf, holding)];
};

export class $Turning extends $Atom {
    hash = '';
}

export const turning = new $Turning();

export class $Presented extends $Format {
    specification = new PresentedSpecification();
    protected _presentations: $Presentation[] = [];
    get presentations(): $Presentation[] { return this._presentations; }
    get shownPresentation(): $Presentation | undefined {
        const presentations = this.presentations;
        return presentations.find(presentation => presentation.here) ?? presentations[0];
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-presented');
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }

    protected override $Bound(): void {
        this._presentations = this.chapter?.text.find($Section).flatMap(section => section.annotations.find($Presentation)) ?? [];
        super.$Bound();
    }
}

export class $Presentation extends $Format {
    specification = new PresentationSpecification();
    protected _sections: $Section[] = [];
    protected _slides: $Section[] = [];
    protected _groups: $Section[][] = [];
    protected _chains = new Map<string, $Section[]>();
    protected _rest: $Section[] = [];
    protected _marks = new Map<$Section, string>();
    get presented(): $Section | undefined { return this.parent instanceof $Section ? this.parent : undefined; }
    get sections(): $Section[] { return this._sections; }
    get slides(): $Section[] { return this._slides; }
    get groups(): $Section[][] { return this._groups; }
    get marks(): Map<$Section, string> { return this._marks; }
    get open(): $Section[] {
        const spot = whereabouts.spot;
        return (spot === undefined ? undefined : this._chains.get(spot)) ?? this._rest;
    }
    get here(): boolean {
        const spot = whereabouts.spot;
        return spot !== undefined && this._chains.has(spot);
    }
    get shown(): boolean { return this.chapter?.annotations.expressed($Presented)?.shownPresentation === this; }

    $Presentation(...chemicals: $Chemical[]) {
        this.$Format(...chemicals);
        void this[next]('mount').then(() => this.listen());
    }

    turnAt(event: MouseEvent): void {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !this.shown) return;
        const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
        if (!(anchor instanceof HTMLAnchorElement) || anchor.target !== '') return;
        const url = new URL(anchor.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash === '') return;
        const section = this.sections.find(section => sectionAddress(section) === url.hash);
        const heading = section === undefined ? null : document.getElementById(decodeURIComponent(sectionAddress(slidesUnder(section)[0]).slice(1)));
        if (section === undefined || this.open.includes(section) || heading === null || getComputedStyle(heading).visibility !== 'hidden' || matchMedia(reducedMotion).matches) return;
        event.preventDefault();
        const scheduled = turning.hash !== '';
        turning.hash = url.hash;
        if (scheduled) return;
        const move = (): void => {
            clearTimeout(timeout);
            if (turning.hash === '') return;
            location.assign(turning.hash);
            turning.hash = '';
        };
        const timeout = setTimeout(move, 100);
        requestAnimationFrame(() => requestAnimationFrame(move));
    }

    turn(section: $Section | undefined, words: ReactNode): ReactNode {
        const Word = $(word);
        const Reference = $(reference);
        const identifier = section?.mention?.identifier;
        if (identifier === undefined) return <Word>{words}</Word>;
        return (
            <Word>
                <Reference>{identifier}</Reference>
                {words}
            </Word>
        );
    }

    override note(): ReactNode {
        if (!this.shown) return null;
        const PresentationBar = $($PresentationBar);
        const presentations = this.chapter?.annotations.expressed($Presented)?.presentations ?? [];
        return (
            <>
                <span className="pd-presentations">
                    {presentations.map(presentation => (
                        <span
                            key={presentation.presented?.mention?.identifier}
                            className={presentation === this ? 'pa-here' : undefined}
                        >
                            {this.turn(presentation.presented, presentation.presented?.canonical?.name)}
                        </span>
                    ))}
                </span>
                <PresentationBar presentation={this} />
            </>
        );
    }

    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-presentation', ...(this.shown ? ['pa-shown'] : []));
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }

    protected listen(): void {
        const turnAt = (event: MouseEvent): void => this.turnAt(event);
        addEventListener('click', turnAt, true);
        void this[next]('unmount').then(() => removeEventListener('click', turnAt, true));
    }

    protected override $Bound(): void {
        const chapter = this.chapter;
        if (chapter !== undefined && chapter.annotations.find($Presented).length === 0) {
            const Presented = $($Presented);
            chapter.annotations.add(this,
                <Presented />
            );
            chapter.annotations.define();
        }
        const presented = this.presented;
        if (presented !== undefined) {
            this._sections = within(presented);
            this._slides = this._sections.filter(section => inside(section).length === 0);
            this._groups = inside(presented).map(section => slidesUnder(section));
            this._marks = new Map(this._slides.map(slide => [slide, slide.annotations.expressed($SlideMark)?.mark ?? '']));
            const held = new Map(this._sections.map(section => [section, new Set(referents(section))]));
            this._rest = opened(inside(presented), inside, () => false);
            this._chains = new Map(referents(presented).map(spot => [spot, opened(inside(presented), inside, section => held.get(section)?.has(spot) === true)]));
            const Slide = $($Slide);
            for (const section of this._sections) {
                section.annotations.add(this,
                    <Slide presentation={this} />
                );
                section.annotations.define();
            }
        }
        for (const slide of this.slides)
            slide.classes.add(this, 'pa-slide');
        super.$Bound();
    }
}

export class $Slide extends $Format {
    specification = new SlideSpecification();
    $presentation: $Presentation | undefined = undefined;

    override defines(writing: $Writing): void {
        super.defines(writing);
        if (writing instanceof $Section && this.$presentation?.open.includes(writing) === true)
            writing.classes.add(this, 'pa-open');
    }

    override erase(writing: $Writing): void {
        super.erase(writing);
        writing.classes.revert(this);
    }
}

export class $SlideMark extends $Annotation {
    specification = new SlideMarkSpecification();
    mark = '';
}

export class $PresentationBar extends $Chemical {
    $presentation!: $Presentation;

    view(): ReactNode {
        const presentation = this.$presentation;
        const slides = presentation.slides;
        const open = presentation.open.at(-1);
        const at = open === undefined ? -1 : slides.indexOf(open);
        const marked = presentation.sections.filter(section => turning.hash !== '' && sectionAddress(section) === turning.hash).flatMap(slidesUnder)[0] ?? open;
        return (
            <>
                <span
                    className={marked === open ? 'pd-veil' : 'pd-veil pa-turning'}
                />
                <span className="pd-presentation-bar">
                    <Fragment key={`before ${at}`}>
                        {presentation.turn(slides[at - 1], '◁')}
                    </Fragment>
                    {presentation.groups.map(group => (
                        <span
                            key={group[0]?.mention?.identifier}
                            className="pd-marks"
                        >
                            {group.map(slide => (
                                <span
                                    key={slide.mention?.identifier}
                                    className={[
                                        'pd-mark',
                                        ...[presentation.marks.get(slide) ?? ''].filter(mark => mark !== '').map(mark => `pd-mark-${mark}`),
                                        ...(slide === marked ? ['pa-here'] : []),
                                    ].join(' ')}
                                >
                                    {presentation.turn(slide, slide.canonical?.name)}
                                </span>
                            ))}
                        </span>
                    ))}
                    <Fragment key={`after ${at}`}>
                        {presentation.turn(slides[at + 1], '▷')}
                    </Fragment>
                </span>
            </>
        );
    }
}

export class PresentedSpecification extends AnnotationSpecification {
    @specify('presented is an annotation on a chapter')
    $isOnAChapter(writing: $Writing): void {
        $check(writing instanceof $Chapter, 'presented is an annotation on a chapter, and this is not one');
    }

    @specify('a chapter is presented once')
    $isOnce(writing: $Writing): void {
        $check(writing.annotations.containsOne($Presented), 'a chapter is presented once, and this one is presented more than once');
    }
}

export class PresentationSpecification extends AnnotationSpecification {
    @specify('a presentation is an annotation on a section')
    $isOnASection(writing: $Writing): void {
        $check(writing instanceof $Section, 'a presentation is an annotation on a section, and this is not one');
    }

    @specify('a presentation is on a section of its chapter')
    $isOnASectionOfItsChapter(writing: $Writing): void {
        $check(writing.chapter?.text.find($Section).some(section => section === writing) === true, 'a presentation is on a section of its chapter, and this section is inside another');
    }

    @specify('a presentation is not inside a presentation')
    $isNotInsideAPresentation(writing: $Writing): void {
        $check(around(writing).every(outer => !outer.annotations.contains($Presentation)), 'a presentation is not inside a presentation, and this one is');
    }

    @specify('a presentation has sections')
    $hasSections(writing: $Writing): void {
        $check(writing.text.find($Section).length > 0, 'a presentation has sections, and this section has none inside it');
    }
}

export class SlideSpecification extends AnnotationSpecification {
    @specify('a slide is an annotation on a section')
    $isOnASection(writing: $Writing): void {
        $check(writing instanceof $Section, 'a slide is an annotation on a section, and this is not one');
    }
}

export class SlideMarkSpecification extends AnnotationSpecification {
    @specify('a slide mark is an annotation on a section')
    $isOnASection(writing: $Writing): void {
        $check(writing instanceof $Section, 'a slide mark is an annotation on a section, and this is not one');
    }
}

export const Presented = $($Presented);
export const Presentation = $($Presentation);
export const Slide = $($Slide);
