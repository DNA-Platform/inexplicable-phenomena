import { describe, it, expect } from 'vitest';
import { render, act } from '@testing-library/react';
import { $, selection } from '@dna-platform/chemistry';
import { $Writing, $Section, Section, Heading, $Paragraph, Paragraph, $Reference } from '@dna-platform/public';
import { $Book, Book, $Chapter, Chapter, Title, $Cover, Cover, $Synopsis, Synopsis, TableOfContents, $Author, Author, $Subject, Subject, $Topic, Topic, $About, About } from '@dna-platform/public';

const built = <T,>(element: React.ReactNode): T => $(element as never) as T;
const drawn = async (writing: $Writing): Promise<HTMLElement> => {
    const Drawn = $(writing);
    let container: HTMLElement | undefined;
    await act(async () => { container = render(<Drawn />).container; });
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 0)); });
    return container!;
};

const paper = (): React.ReactNode => (
    <Chapter>
        <Cover />
        <Title>[A Paper](/a-paper/)</Title>
        <Author>[A Persona](/a-persona/)</Author>
        <Subject>[The Library](/the-library/)</Subject>
        <About>[A Paper](/a-paper/)</About>
    </Chapter>
);
const synopsis = (): React.ReactNode => (
    <Chapter>
        <Synopsis />
        <Title>[Synopsis](/a-paper/)</Title>
    </Chapter>
);
const table = (): React.ReactNode => (
    <Chapter>
        <TableOfContents />
        <Title>[Table of Contents](/a-paper/table-of-contents/)</Title>
    </Chapter>
);
const argument = (): React.ReactNode => (
    <Chapter>
        <Title>[The Argument](/a-paper/the-argument/)</Title>
    </Chapter>
);

// Doug, 2026-09-26: "synopsis.means - this can be a reference to the book that it is a synopsis of and we agreed that
// synopsis will support the ()[] syntax handed to it from the compiler, or get its book". And, ruling that .public
// never reads a url: "the title should create a reference and expose that… so the synopsis can create one and add it
// to its attributes"; "the synopsis attribute can take another synopsis component and populate everything under the
// title"; "the chapter is kept out of the Synopsis annotation's text, so that even in theory, it is not on the page.
// It is used for parts to inject and express in its parent chapter"; "we want the title of a synopsis chapter to go
// to the book it is a synopsis of" — which the compiler writes into a synopsis chapter's title, as these fixtures do.
describe('a synopsis means the book it is a synopsis of', () => {
    const LogSynopsis = (): React.ReactNode => (
        <Chapter>
            <Synopsis />
            <Title>[Synopsis](/the-log/)</Title>
            <Paragraph>The one book here that is by what it is about.</Paragraph>
        </Chapter>
    );
    const ofTheLog = (): React.ReactNode => (
        <Chapter>
            <Title>[Of the Log](/the-library/of-the-log/)</Title>
            <Synopsis>{LogSynopsis()}</Synopsis>
        </Chapter>
    );

    it('means the book written inside it, read of itself as it is built', () => {
        const written = built<$Chapter>(
            <Chapter>
                <Synopsis>[The Log](/the-log/)</Synopsis>
                <Title>[Of the Log](/the-library/of-the-log/)</Title>
            </Chapter>
        );
        expect(written.annotations.expressed($Synopsis)?.means?.identifier).toBe('/the-log/');
        expect(written.annotations.expressed($Synopsis)?.name).toBe('The Log');
    });

    it('written empty, means what its chapter\'s title means, which is the book', () => {
        const chapter = built<$Chapter>(LogSynopsis());
        expect(chapter.annotations.expressed($Synopsis)?.means).toBe(chapter.mention);
        expect(chapter.annotations.expressed($Synopsis)?.means?.identifier).toBe('/the-log/');
    });

    it('handed a synopsis chapter, keeps it off the page, gives its own chapter that chapter\'s parts under its own title, and means what that chapter means', () => {
        const chapter = built<$Chapter>(ofTheLog());
        const synopsis = chapter.annotations.expressed($Synopsis)!;
        expect(synopsis.means?.identifier).toBe('/the-log/');
        expect([...synopsis.text]).toEqual([]);
        expect(chapter.parts).toHaveLength(2);
        expect(chapter.parts[1]).toBeInstanceOf($Paragraph);
        expect(chapter.parts[1].parent).toBe(chapter);
        expect(chapter.specify()).toEqual([]);
    });

    // THE TITLE STAYS THE CHAPTER'S OWN since 2026-09-27, reversing the sending of it to the book — Doug: "the Synopsis
    // can't use the title of the chapter… skip the title as a default and customize from there for your library" — so a
    // catalogue's chapter is found at its own route; what the Synopsis MEANS is still the book.
    it('bound, keeps its chapter\'s title as the chapter\'s own while meaning the book, and the book finds the synopsis of itself by what the book means', () => {
        const book = built<$Book>(
            <Book>
                <Chapter>
                    <Cover />
                    <Title>[The Library](/the-library/)</Title>
                    <Author>[The Log](/the-log/)</Author>
                    <Subject>[The Library](/the-library/)</Subject>
                </Chapter>
                <Chapter>
                    <Synopsis />
                    <Title>[Synopsis](/the-library/)</Title>
                </Chapter>
                {ofTheLog()}
            </Book>
        );
        const [, own, host] = book.text.find($Chapter);
        expect(book.synopsis).toBe(own);
        expect(own.title?.means?.identifier).toBe('/the-library/');
        expect(host.title?.means?.identifier).toBe('/the-library/of-the-log/');
        expect(host.annotations.expressed($Synopsis)?.means?.identifier).toBe('/the-log/');
        expect(String(host.title?.id)).toBe('of-the-log');
    });

    it('taken out, the next define takes the parts back, and its chapter has its title alone', () => {
        const chapter = built<$Chapter>(ofTheLog());
        chapter.annotations.remove(chapter, chapter.annotations.expressed($Synopsis)!);
        chapter.annotations.define();
        expect(chapter.parts).toHaveLength(1);
    });

    // Doug, 2026-09-27: "A synopsis always has a chapter. Add it to the specification. How about the reference? Validate."
    it('on a section, or meaning nothing, says so when asked', () => {
        const section = built<$Section>(
            <Section>
                <Synopsis />
                <Heading>h</Heading>
            </Section>
        );
        expect(section.specify()).toContain('Section: a synopsis is an annotation on a chapter, and this is not one');
        const plain = built<$Chapter>(
            <Chapter>
                <Synopsis />
                <Title>plain words</Title>
            </Chapter>
        );
        expect(plain.specify()).toContain('Chapter: a synopsis means the book it is a synopsis of, and this one means nothing');
        expect(built<$Chapter>(LogSynopsis()).specify()).toEqual([]);
    });

    // NO LAYER OF ITS OWN since Sprint 97's policy: a Synopsis is a Format for its power over the text, and a library
    // dresses pa-synopsis by mark or gives a subclass a style. Its own writing, the link, is not drawn; the chapter means it.
    it('means the book it names, and lends its chapter no layer — a Format for its power over the text', async () => {
        const chapter = built<$Chapter>(
            <Chapter>
                <Synopsis>[The Log](/the-log/)</Synopsis>
                <Title>[Of the Log](/the-library/of-the-log/)</Title>
            </Chapter>
        );
        expect(chapter.annotations.expressed($Synopsis)?.means?.identifier).toBe('/the-log/');
        const page = await drawn(chapter);
        expect(page.querySelector('a[href="/the-log/"]')).toBeNull();
        expect([...chapter.containers]).toEqual(['div']);
    });

    it('drawn with a synopsis chapter, shows that chapter\'s words under its own title and never that chapter\'s title', async () => {
        const page = await drawn(built<$Chapter>(ofTheLog()));
        expect(page.textContent).toContain('The one book here that is by what it is about.');
        expect(page.querySelector('#of-the-log')).not.toBeNull();
        expect(page.querySelector('#synopsis')).toBeNull();
    });
});

describe('a cover is a format on a chapter, drawing it inside a header', () => {
    it('draws its chapter inside a header, and takes the layer back when it goes', async () => {
        const chapter = built<$Chapter>(paper());
        expect(chapter.specify()).toEqual([]);
        const page = await drawn(chapter);
        expect(page.firstElementChild?.tagName).toBe('HEADER');
        chapter.annotations.remove(chapter, chapter.annotations.find($Cover)[0]);
        chapter.annotations.define();
        expect([...chapter.containers]).toEqual(['div']);
    });

    it('a table of contents draws its chapter inside a nav, and a synopsis inside no layer of its own', async () => {
        const page = await drawn(built<$Chapter>(table()));
        expect(page.firstElementChild?.tagName).toBe('NAV');
        const chapter = built<$Chapter>(synopsis());
        expect([...chapter.containers]).toEqual(['div']);
        expect(chapter.specify()).toEqual([]);
    });

    // Doug, 2026-09-26: "Have cover and table wear pa-cover and pa-synopsis from their annotations", and
    // of the table, "It can also put a pa-table-of-contents on the writing."
    it('each marks its chapter with its own class and none of the others\'', () => {
        const classes = (chapter: $Chapter): string[] => [...new Set(chapter.classes)].filter(name => name.startsWith('pa-'));
        expect(classes(built<$Chapter>(paper()))).toEqual(['pa-cover']);
        expect(classes(built<$Chapter>(synopsis()))).toEqual(['pa-synopsis']);
        expect(classes(built<$Chapter>(table()))).toEqual(['pa-table-of-contents']);
        expect(classes(built<$Chapter>(argument()))).toEqual([]);
    });

    // Doug, 2026-09-30, on the rosters a library wrote to mean a plain chapter, one that is not a cover, not a
    // synopsis and not a table: "don't we want pd-chapter on all the chapters? How about pd-canonical, and you can do
    // pd-canonical.pd-chapter, and a special one removes canonical. This can be the general class for that kind of
    // pattern." So every chapter is a pd-chapter; a chapter is of the canonical type of chapter until a Cover, a
    // Synopsis or a TableOfContents makes it another type, and the class is back the moment that annotation goes.
    // Canonical is a relationship, his word the same day, so the class always stands beside the kind's own: the
    // canonical OF a composition is the part that means it, a book's its cover, and the canonical TYPE of a family
    // is the type its special types depart from; a cover is the book's canonical chapter and not the canonical
    // type of chapter.
    it('a chapter is of the canonical type until a cover, a synopsis or a table of contents makes it another type of chapter, and again when that one goes', async () => {
        const canonical = (chapter: $Chapter): boolean => [...chapter.classes].includes('pd-canonical');
        const plain = built<$Chapter>(argument());
        expect(canonical(plain)).toBe(true);
        expect((await drawn(plain)).querySelector('.pd-canonical.pd-chapter')).not.toBeNull();
        const cover = built<$Chapter>(paper());
        expect(canonical(cover)).toBe(false);
        expect([...cover.classes]).toContain('pd-chapter');
        expect(canonical(built<$Chapter>(synopsis()))).toBe(false);
        expect(canonical(built<$Chapter>(table()))).toBe(false);
        cover.annotations.remove(cover, cover.annotations.find($Cover)[0]);
        cover.annotations.define();
        expect(canonical(cover)).toBe(true);
    });

    it('draws the class on the chapter\'s own element, inside its layer, and takes both back when it goes', async () => {
        const chapter = built<$Chapter>(paper());
        const page = await drawn(chapter);
        expect(page.querySelector('header > .pa-cover')).not.toBeNull();
        chapter.annotations.remove(chapter, chapter.annotations.find($Cover)[0]);
        chapter.annotations.define();
        expect([...chapter.classes]).not.toContain('pa-cover');
        expect([...chapter.containers]).toEqual(['div']);
    });

    it('each is an annotation on a chapter, and on a section says so', () => {
        const section = built<$Section>(
            <Section>
                <Heading>h</Heading>
                <Cover />
                <Synopsis />
                <TableOfContents />
            </Section>
        );
        const failures = section.specify();
        expect(failures).toContain('Section: a cover is an annotation on a chapter, and this is not one');
        expect(failures).toContain('Section: a synopsis is an annotation on a chapter, and this is not one');
        expect(failures).toContain('Section: a table of contents is an annotation on a chapter, and this is not one');
    });

    it('carries its author and its subject, and says which is missing', () => {
        const bare = built<$Chapter>(
            <Chapter>
                <Cover />
                <Title>[A Paper](/a-paper/)</Title>
            </Chapter>
        );
        expect(bare.specify()).toContain('Chapter: a cover carries its author, and this one carries none');
        expect(bare.specify()).toContain('Chapter: a cover carries its subject, and this one carries none');
    });

    it('a library\'s own cover draws its own element and is still a cover', async () => {
        class $Masthead extends $Cover {
            style = selection.header`
                border-bottom: 1px solid silver;
            `;
        }
        const Masthead = $($Masthead);
        const chapter = built<$Chapter>(
            <Chapter>
                <Masthead />
                <Title>[A Paper](/a-paper/)</Title>
                <Author>[A Persona](/a-persona/)</Author>
                <Subject>[The Library](/the-library/)</Subject>
            </Chapter>
        );
        expect(chapter.is($Cover)).toBe(true);
        expect(chapter.specify()).toEqual([]);
        const page = await drawn(chapter);
        expect(page.firstElementChild?.tagName).toBe('HEADER');
        expect([...chapter.classes]).toContain('pa-cover');
    });
});

describe('author, subject and about are annotations of a cover, each standing a reference made from its url', () => {
    it('an author answers its words, and a reference to its url standing among its own annotations', () => {
        const author = built<$Chapter>(paper()).annotations.expressed($Author)!;
        expect(author.name).toBe('A Persona');
        expect(author.means).toBeInstanceOf($Reference);
        expect(author.means?.identifier).toBe('/a-persona/');
        expect(author.annotations.find($Reference).length).toBe(1);
    });

    it('a subject and an about answer the same way', () => {
        const chapter = built<$Chapter>(paper());
        expect(chapter.annotations.expressed($Subject)?.name).toBe('The Library');
        expect(chapter.annotations.expressed($Subject)?.means?.identifier).toBe('/the-library/');
        expect(chapter.annotations.expressed($About)?.means?.identifier).toBe('/a-paper/');
    });

    // Doug, 2026-10-14, on indexing his conversations: "We should have a Topic like we have a Subject in the actual
    // framework" — the binder's third relation, the catalogue a book stands in besides its subject, which a cover may
    // name as many times as it is catalogued, each answering as a subject does.
    it('a topic answers as a subject does, and a cover may name several', () => {
        const chapter = built<$Chapter>(
            <Chapter>
                <Cover />
                <Title>[A Paper](/a-paper/)</Title>
                <Author>[A Persona](/a-persona/)</Author>
                <Subject>[The Library](/the-library/)</Subject>
                <Topic>[A Project](/a-project/)</Topic>
                <Topic>[A Theme](/a-theme/)</Topic>
            </Chapter>
        );
        expect(chapter.specify()).toEqual([]);
        const topics = chapter.annotations.find($Topic);
        expect(topics.map(topic => topic.name).sort()).toEqual(['A Project', 'A Theme']);
        expect(topics.map(topic => topic.means?.identifier).sort()).toEqual(['/a-project/', '/a-theme/']);
        expect(topics.every(topic => topic.means instanceof $Reference)).toBe(true);
    });

    it('each is an annotation on a cover, and on the synopsis says so', () => {
        const synopsis = built<$Chapter>(
            <Chapter>
                <Synopsis />
                <Title>[Synopsis](/a-paper/)</Title>
                <Author>[A Persona](/a-persona/)</Author>
                <Subject>[The Library](/the-library/)</Subject>
                <Topic>[A Project](/a-project/)</Topic>
                <About>[A Paper](/a-paper/)</About>
            </Chapter>
        );
        const failures = synopsis.specify();
        expect(failures).toContain('Chapter: an author is an annotation on a cover, and this is not one');
        expect(failures).toContain('Chapter: a subject is an annotation on a cover, and this is not one');
        expect(failures).toContain('Chapter: a topic is an annotation on a cover, and this is not one');
        expect(failures).toContain('Chapter: about is an annotation on a cover, and this is not one');
    });

    it('about names its own book: its url is its title\'s', () => {
        const elsewhere = built<$Chapter>(
            <Chapter>
                <Cover />
                <Title>[A Paper](/a-paper/)</Title>
                <Author>[A Persona](/a-persona/)</Author>
                <Subject>[The Library](/the-library/)</Subject>
                <About>[The Library](/the-library/)</About>
            </Chapter>
        );
        expect(elsewhere.specify()).toContain('Chapter: about names its own book, and this one names another');
    });

    it('a library\'s own author, under another name, answers the same', () => {
        class $Byline extends $Author { }
        const Byline = $($Byline);
        const chapter = built<$Chapter>(
            <Chapter>
                <Cover />
                <Title>[A Paper](/a-paper/)</Title>
                <Byline>[A Persona](/a-persona/)</Byline>
                <Subject>[The Library](/the-library/)</Subject>
            </Chapter>
        );
        expect(chapter.annotations.expressed($Author)?.name).toBe('A Persona');
        expect(chapter.specify()).toEqual([]);
    });
});
