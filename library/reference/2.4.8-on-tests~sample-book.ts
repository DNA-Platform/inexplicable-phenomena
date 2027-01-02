import { SimulatedPage, type Place } from './2.4.8-on-tests~simulated-page.ts';
import { cloneElement, createElement, isValidElement, type ComponentType, type ElementType, type ReactElement, type ReactNode } from 'react';
import { $ } from '@dna-platform/chemistry';
import { Append, Book as PublicBook, Content, Heading, Paragraph, Part as PartType, Reference, Section, TableOfContents, Title, Word, type $Book as $PublicBook } from '@dna-platform/public';
import { Chapter } from './1-on-chapters~code.tsx';
import { Cover } from './1.2-on-covers~code.tsx';
import { Fold } from './1.4-on-parts~code.tsx';
import { notes } from './1.7-on-margins~code.tsx';
import { focus, interactions, trail } from './1.8-on-interactions~code.tsx';
import { arrangement } from './2.4.2-on-content-catalogues~code.tsx';
import { journey, whereabouts } from './3.1-on-journeys~code.tsx';

type Typed = { types: ElementType[] };
type Placed = (address: string) => ReactElement;
type Part = string | ReactElement | Placed | Typed;
type SampleChapter = { name: string; element: ReactElement };
type SamplePart = { name: string; chapters: SampleChapter[]; parts: SamplePart[] };

const home = '/a-book/';
const slug = (name: string): string => name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-');
const isTyped = (part: Part): part is Typed => typeof part === 'object' && !isValidElement(part);
const isPart = (given: SampleChapter | SamplePart): given is SamplePart => 'chapters' in given;

const linked = (text: string): ReactNode[] => text.split(/(\[[^\]]+\]\([^)]+\))/u).filter(Boolean).map((piece, at) => {
    const [, name, address] = /^\[([^\]]+)\]\(([^)]+)\)$/u.exec(piece) ?? [];
    return name === undefined ? piece : createElement(Word, { key: at }, createElement(Reference, null, address), name);
});

const written = (address: string, head: ReactElement, parts: Part[]): ReactElement[] => [
    ...parts.filter(isTyped).flatMap(({ types }) => types).map((type, at) => createElement(type, { key: `type-${at}` })),
    head,
    ...parts.filter((part): part is Exclude<Part, Typed> => !isTyped(part)).map((part, at) => typeof part === 'string' ? createElement(Paragraph, { key: `paragraph-${at}` }, ...linked(part)) : typeof part === 'function' ? part(address) : createElement(part.type, { key: part.key ?? `part-${at}`, ...part.props as object })),
];

export const is = (...types: ElementType[]): Typed => ({ types });

export const section = (name: string, ...parts: Part[]): Placed => above => {
    const address = `${above}-${slug(name)}`;
    return createElement(Section, { key: address }, ...written(address, createElement(Heading, { key: 'heading' }, `[${name}](${address})`), parts));
};

export const file = (identifier: string, type: string, text: string, ...types: ElementType[]): ReactElement =>
    createElement(Append, { key: `${identifier}${type}`, identifier, type } as never, ...types.map((type, at) => createElement(type, { key: at })), text);

export const chapter = (name: string, ...parts: Part[]): SampleChapter => {
    const address = `${home}#${slug(name)}`;
    return { name, element: createElement(Chapter, { key: address }, ...written(address, createElement(Title, { key: 'title' }, `[${name}](${address})`), parts)) };
};

export const part = (name: string, ...given: (SampleChapter | SamplePart)[]): SamplePart => ({
    name,
    chapters: given.filter((inner): inner is SampleChapter => !isPart(inner)).map(({ name: title, element }) => ({ name: title, element: cloneElement(element, {}, createElement(PartType, { key: 'part' }, name), ...(element.props as { children: ReactNode[] }).children) })),
    parts: given.filter(isPart),
});

const entries = (chapters: SampleChapter[]): ReactElement[] => chapters.map(({ name }) => createElement(Paragraph, { key: name }, createElement(Content, null, `[${name}](${home}#${slug(name)})`)));

const chaptersOf = ({ chapters, parts }: SamplePart): SampleChapter[] => [...chapters, ...parts.flatMap(chaptersOf)];

const listed = ({ name, chapters, parts }: SamplePart): ReactElement => createElement(Section, { key: name }, createElement(Fold, { key: 'name' }, name), ...entries(chapters), ...parts.map(listed));

const clear = (): void => {
    Object.assign(arrangement, { split: 0, swapped: false, folded: '' });
    Object.assign(notes, { notes: '', shown: true, expanded: '' });
    Object.assign(interactions, { kept: '', history: '', resetting: '', plain: false });
    Object.assign(trail, { following: '' });
    Object.assign(journey, { path: '', at: 0, day: '', opening: '' });
    Object.assign(whereabouts, { spot: '' });
    focus.point(undefined);
};

const draw = (type: ElementType, given: (SampleChapter | SamplePart)[], place: Place): Promise<SimulatedPage> => {
    const loose = given.filter((inner): inner is SampleChapter => !isPart(inner));
    const parts = given.filter(isPart);
    const chapters = [...loose, ...parts.flatMap(chaptersOf)];
    const cover = createElement(Chapter, { key: 'cover' }, createElement(Cover), createElement(Title, null, `[A Book](${home})`));
    const contents = createElement(Chapter, { key: 'contents' }, createElement(TableOfContents), createElement(Title, null, `[Contents](${home}#contents)`),
        ...loose.length === 0 ? [] : [createElement(Section, { key: 'Chapters' }, createElement(Heading, null, 'Chapters'), ...entries(loose))],
        ...parts.map(listed));
    const book = $(createElement(type as never, null, cover, contents, ...chapters.map(({ element }) => element)), PublicBook) as $PublicBook;
    return SimulatedPage.open(book, $(book) as ComponentType, { address: `${home}#${slug(chapters[0].name)}`, ...place });
};

export const openBook = async (type: ElementType, given: (SampleChapter | SamplePart)[], place: Place = {}): Promise<SimulatedPage> => {
    await SimulatedPage.close();
    clear();
    return draw(type, given, place);
};

export const openAgain = async (type: ElementType, given: (SampleChapter | SamplePart)[], place: Place = {}): Promise<SimulatedPage> => {
    await SimulatedPage.unload();
    Object.assign(whereabouts, { spot: '' });
    focus.point(undefined);
    return draw(type, given, { address: `${location.pathname}${location.search}${location.hash}`, ...place });
};
