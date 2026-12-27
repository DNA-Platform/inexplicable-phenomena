import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { render, act } from '@testing-library/react';
import { $, $check, selection } from '@dna-platform/chemistry';
import { $Writing, Writing, Word, Sentence, $Annotation, Parenthetical, binder, html } from '@dna-platform/public';
import { $Sentence, $Mention, Mention, $Referent, Referent, $Reference, Reference, $SelfReference, Self, $Means, Means } from '@dna-platform/public';
import { $Format } from '@dna-platform/public';

class $Unmentioned extends $Annotation {
    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Referent || annotation instanceof $Reference)
                writing.annotations.express(annotation, false);
    }
}
const Unmentioned = $($Unmentioned);

class $Quoted extends $Format {
    style = selection.blockquote`border-left: 3px solid silver;`;
}
const Quoted = $($Quoted);

const built = <T,>(element: React.ReactNode): T => $(element as never) as T;
const drawn = async (writing: $Writing): Promise<HTMLElement> => {
    const Drawn = $(writing);
    let container: HTMLElement | undefined;
    await act(async () => { container = render(<Drawn />).container; });
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 0)); });
    return container!;
};

describe('the copy of a writing is what was written in it', () => {
    it('answers a string it was written with', () => {
        const writing = built<$Writing>(<Writing>the first shelf</Writing>);
        expect(html.copy(writing.text)).toBe('the first shelf');
    });

    it('answers the prose around a nested writing and not what is inside it, since copy is one level deep', () => {
        const writing = built<$Writing>(
            <Writing>
                shelf <Word>number</Word> 3
            </Writing>
        );
        expect(html.copy(writing.text)).toBe('shelf  3');
    });

    it('answers nothing for a writing with nothing written in it', () => {
        const writing = built<$Writing>(<Writing />);
        expect(html.copy(writing.text)).toBe('');
    });

    it('never meets an annotation, because the bond sorts them out of the text', () => {
        const writing = built<$Writing>(
            <Writing>
                an aside <Parenthetical>because it was late</Parenthetical>
            </Writing>
        );
        expect(writing.text.find($Annotation)).toEqual([]);
        expect(html.copy(writing.text)).toBe('an aside ');
    });
});

describe('the binder writes [text](identifier) and any component reads both halves through it', () => {
    it('reads an identifier the compiler allocated, which is an id', () => {
        expect(binder.reference('[The First Shelf](the-first-shelf)')).toEqual({ name: 'The First Shelf', identifier: 'the-first-shelf' });
    });

    it('reads an identifier the compiler resolved, which is a url', () => {
        expect(binder.reference('[The Library](/the-library/)')).toEqual({ name: 'The Library', identifier: '/the-library/' });
    });

    it('reads a string a component found for itself, wherever it found it', () => {
        const writing = built<$Writing>(<Writing>[The First Shelf](the-first-shelf)</Writing>);
        expect(binder.reference(html.copy(writing.text))).toEqual({ name: 'The First Shelf', identifier: 'the-first-shelf' });
    });

    it('answers nothing for copy that is not a reference', () => {
        expect(binder.reference('The First Shelf')).toBeUndefined();
        expect(binder.reference('[The First Shelf]')).toBeUndefined();
        expect(binder.reference('(the-first-shelf)')).toBeUndefined();
    });

    it('is anchored, so a reference with prose either side of it is not one', () => {
        expect(binder.reference('see [The First Shelf](the-first-shelf)')).toBeUndefined();
        expect(binder.reference('[The First Shelf](the-first-shelf) is where they are')).toBeUndefined();
    });
});

// Doug, 2026-10-17: "It is very important that we normalize text for ids exactly teh same. There should be
// dedicated code… Never duplicated. And used broadly." A title, a mention and a heading ask this one rule.
describe('the binder says the id a link names, the one rule a title, a mention and a heading wear', () => {
    it('is the fragment of its address, which the catalogue made from the key', () => {
        const entry = { name: 'Ontic Structural Realism', identifier: '/our-conversations/#claude-ontic-structural-realism-3b54b751' };
        expect(binder.referent(entry)).toBe('claude-ontic-structural-realism-3b54b751');
        expect(binder.referent({ name: 'DNA', identifier: '/dougs-claude/#dna' })).toBe('dna');
    });

    it('is its words slugged where the address is a book\'s and names no fragment', () => {
        expect(binder.referent({ name: 'The Library', identifier: '/the-library/' })).toBe('the-library');
        expect(binder.referent({ name: 'Synopsis', identifier: '/the-library/#' })).toBe('synopsis');
        expect(binder.referent({ name: 'The First Shelf', identifier: 'the-first-shelf' })).toBe('the-first-shelf');
    });
});

describe('a referent is the id its writing is mentioned by', () => {
    it('holds the identifier it was given', () => {
        const writing = built<$Writing>(
            <Writing>
                a shelf <Referent>the-first-shelf</Referent>
            </Writing>
        );
        expect(writing.annotations.find($Referent)[0].identifier).toBe('the-first-shelf');
    });

    it('gives its writing the id and its class', () => {
        const writing = built<$Writing>(
            <Writing>
                a shelf <Referent>the-first-shelf</Referent>
            </Writing>
        );
        expect(String(writing.id)).toBe('the-first-shelf');
        expect([...writing.classes]).toContain('pa-referent');
    });

    it('drawn, the id is on the element a reference comes to', async () => {
        const writing = built<$Writing>(
            <Writing>
                a shelf <Referent>the-first-shelf</Referent>
            </Writing>
        );
        const page = await drawn(writing);
        expect(page.querySelector('#the-first-shelf')).not.toBeNull();
        expect(page.querySelector('#the-first-shelf')!.className).toContain('pa-referent');
    });

    it('takes the id and the class back when a family member says it does not apply', () => {
        const writing = built<$Writing>(
            <Writing>
                a shelf <Referent>the-first-shelf</Referent><Unmentioned />
            </Writing>
        );
        expect(String(writing.id)).toBe('');
        expect([...writing.classes]).not.toContain('pa-referent');
    });

    it('is expressed again the moment what repressed it is gone, since expression is computed', () => {
        const writing = built<$Writing>(
            <Writing>
                a shelf <Referent>the-first-shelf</Referent><Unmentioned />
            </Writing>
        );
        expect(String(writing.id)).toBe('');
        writing.annotations.remove(writing, writing.annotations.find($Unmentioned)[0]);
        writing.annotations.define();
        expect(String(writing.id)).toBe('the-first-shelf');
    });

    it('answers the last id set, which is the referent standing furthest back, and the one before it when that one goes', () => {
        const writing = built<$Writing>(
            <Writing>
                a shelf <Referent>the-first-shelf</Referent><Referent>the-second-shelf</Referent>
            </Writing>
        );
        expect(String(writing.id)).toBe('the-first-shelf');
        const [, behind] = [...writing.annotations];
        writing.annotations.remove(writing, behind);
        writing.annotations.define();
        expect(String(writing.id)).toBe('the-second-shelf');
    });

    it('refuses a writing that is mentioned twice, and one that names nothing', () => {
        const twice = built<$Writing>(
            <Writing>
                a shelf <Referent>one</Referent><Referent>two</Referent>
            </Writing>
        );
        expect(twice.specify()).toContain('Writing: a writing is mentioned once, and this one is mentioned more than once');
        const empty = built<$Writing>(
            <Writing>
                a shelf <Referent />
            </Writing>
        );
        expect(empty.specify()).toContain('Writing: a referent is the id its writing is mentioned by, and this one has none');
    });
});

describe('a mention is the word that reads what the compiler wrote', () => {
    it('named apart from its words, wears the fragment the catalogue made from its key', () => {
        const mention = built<$Mention>(<Mention>[DNA Legacy](/dougs-claude/#the-first-account)</Mention>);
        expect(mention.name).toBe('DNA Legacy');
        expect(String(mention.id)).toBe('the-first-account');
    });

    it('is a word, and stands a referent holding the identifier', () => {
        const mention = built<$Mention>(<Mention>[The First Shelf](the-first-shelf)</Mention>);
        expect(mention.level).toBe(2);
        expect(mention.annotations.find($Referent)[0].identifier).toBe('the-first-shelf');
    });

    it('shows the words and never the syntax', async () => {
        const mention = built<$Mention>(<Mention>[The First Shelf](the-first-shelf)</Mention>);
        expect(mention.name).toBe('The First Shelf');
        const page = await drawn(mention);
        expect(page.textContent).toContain('The First Shelf');
        expect(page.textContent).not.toContain('](');
    });

    it('drawn, its own element carries the id', async () => {
        const mention = built<$Mention>(<Mention>[The First Shelf](the-first-shelf)</Mention>);
        const page = await drawn(mention);
        expect(page.querySelector('#the-first-shelf')).not.toBeNull();
    });

    it('is a part of the sentence that holds it, because a word is not a same-class child of one', () => {
        const sentence = built<$Sentence>(
            <Sentence>
                see <Mention>[The First Shelf](the-first-shelf)</Mention>
            </Sentence>
        );
        expect(sentence.parts.filter(part => part instanceof $Mention).length).toBe(1);
    });

    it('behaves the same written by hand as compiled, since the compiler only writes source', () => {
        const compiled = built<$Mention>(<Mention>[The First Shelf](the-first-shelf)</Mention>);
        const byHand = built<$Writing>(
            <Writing>
                The First Shelf<Referent>the-first-shelf</Referent>
            </Writing>
        );
        expect(String(compiled.id)).toBe(String(byHand.id));
    });

    // Doug, 2026-09-26: the id is the name's, "The url should be completely arbitrary."
    it('makes its id from its name and never from the identifier it was given', () => {
        const mention = built<$Mention>(<Mention>[The First Shelf](anything)</Mention>);
        expect(String(mention.id)).toBe('the-first-shelf');
    });

    it('says no identifier when its content is not a reference, and is refused', () => {
        const mention = built<$Mention>(<Mention>The First Shelf</Mention>);
        expect(mention.annotations.find($Referent)).toEqual([]);
        expect(mention.specify()).toContain('Mention: a mention has its words and an identifier, and this one has no identifier');
    });
});

describe('a means is the word that reads what the compiler resolved', () => {
    it('is a word, and stands a reference holding the url', () => {
        const means = built<$Means>(<Means>[Alan Turing](/complicated-url)</Means>);
        expect(means.level).toBe(2);
        expect(means.annotations.find($Reference)[0].identifier).toBe('/complicated-url');
    });

    it('shows the words and never the syntax', async () => {
        const means = built<$Means>(<Means>[Alan Turing](/complicated-url)</Means>);
        expect(means.name).toBe('Alan Turing');
        const page = await drawn(means);
        expect(page.textContent).toContain('Alan Turing');
        expect(page.textContent).not.toContain('](');
    });

    it('drawn, it is a link, and its own element inside the anchor wears the class and its words', async () => {
        const page = await drawn(built<$Means>(<Means>[Alan Turing](/complicated-url)</Means>));
        const anchor = page.firstElementChild!;
        expect(anchor.tagName).toBe('A');
        expect(anchor.getAttribute('href')).toBe('/complicated-url');
        expect(anchor.firstElementChild!.className).toContain('pa-reference');
        expect(anchor.firstElementChild!.textContent).toContain('Alan Turing');
    });

    // SPRINT 95, U16 — Doug: "Yes, the same class, through attrs." An underline is the anchor's own, so the anchor
    // wears the reference's class as its writing does, given where the anchor is made, and a sheet says a link plainly.
    it('drawn, its anchor wears the reference\'s class as well as the layer\'s, so a sheet reaches it by name', async () => {
        const page = await drawn(built<$Means>(<Means>[Alan Turing](/complicated-url)</Means>));
        const anchor = page.firstElementChild!;
        expect(anchor.classList.contains('pa-reference')).toBe(true);
        expect(anchor.classList.contains('pd-container')).toBe(true);
    });

    it('is a part of the sentence that holds it, written as Doug wrote it', async () => {
        const sentence = built<$Sentence>(
            <Sentence>
                You should check out this paper on <Means>[Alan Turing](/complicated-url)</Means>
            </Sentence>
        );
        expect(sentence.parts.filter(part => part instanceof $Means).length).toBe(1);
        const page = await drawn(sentence);
        expect(page.textContent).toContain('You should check out this paper on');
        expect(page.querySelector('a[href="/complicated-url"]')?.textContent).toContain('Alan Turing');
    });

    it('behaves the same written by hand as compiled, since the compiler only writes source', () => {
        const compiled = built<$Means>(<Means>[Alan Turing](/complicated-url)</Means>);
        const byHand = built<$Writing>(
            <Writing>
                Alan Turing<Reference>/complicated-url</Reference>
            </Writing>
        );
        expect(compiled.annotations.find($Reference)[0].identifier).toBe(byHand.annotations.find($Reference)[0].identifier);
    });

    it('says no url when its content is not a reference, and is refused', () => {
        const means = built<$Means>(<Means>Alan Turing</Means>);
        expect(means.annotations.find($Reference)).toEqual([]);
        expect(means.specify()).toContain('Means: a means has its words and a url, and this one has no url');
    });
});

describe('a reference is the address its writing means', () => {
    it('holds the identifier it was given and gives its writing the class', () => {
        const writing = built<$Writing>(
            <Writing>
                the library <Reference>/the-library/</Reference>
            </Writing>
        );
        expect(writing.annotations.find($Reference)[0].identifier).toBe('/the-library/');
        expect([...writing.classes]).toContain('pa-reference');
    });

    it('wears no pa-self-reference, whatever it holds', () => {
        const writing = built<$Writing>(
            <Writing>
                this library <Reference>#</Reference>
            </Writing>
        );
        expect([...writing.classes]).toContain('pa-reference');
        expect([...writing.classes]).not.toContain('pa-self-reference');
    });

    it('never gives its writing an id, and takes its class back when it does not apply', () => {
        const standing = built<$Writing>(
            <Writing>
                the library <Reference>/the-library/</Reference>
            </Writing>
        );
        expect(String(standing.id)).toBe('');
        const repressed = built<$Writing>(
            <Writing>
                the library <Reference>/the-library/</Reference><Unmentioned />
            </Writing>
        );
        expect([...repressed.classes]).not.toContain('pa-reference');
    });

    it('stands beside a referent without either taking the other\'s mark', () => {
        const writing = built<$Writing>(
            <Writing>
                here <Referent>here</Referent><Reference>/there/</Reference>
            </Writing>
        );
        expect(String(writing.id)).toBe('here');
        expect([...writing.classes]).toContain('pa-referent');
        expect([...writing.classes]).toContain('pa-reference');
    });
});

describe('a reference makes its writing a link by adding a layer to its containers', () => {
    it('alone, its anchor is the outermost layer, wearing the layer\'s class and its own, and the writing\'s own element inside it wears the classes and the id', async () => {
        const writing = built<$Writing>(
            <Writing>
                go<Referent>there</Referent><Reference>/there/</Reference>
            </Writing>
        );
        const page = await drawn(writing);
        const anchor = page.firstElementChild!;
        expect(anchor.tagName).toBe('A');
        expect(anchor.getAttribute('href')).toBe('/there/');
        expect(anchor.id).toBe('');
        // THE ANCHOR CARRIES ITS OWN LOOK since Sprint 97, so it wears the hash of its rules beside the component's id.
        expect([...anchor.classList].filter(name => name.startsWith('p')).sort()).toEqual(['pa-reference', 'pd-container']);
        const own = anchor.firstElementChild!;
        expect(own.tagName).toBe('SPAN');
        expect(own.id).toBe('there');
        expect(own.className).toContain('pa-reference');
    });

    it('composes with a format in either order, and whichever acts later is drawn outside', async () => {
        const formatInFront = await drawn(built<$Writing>(
            <Writing>
                x<Reference>/r/</Reference><Quoted />
            </Writing>
        ));
        expect(formatInFront.firstElementChild!.tagName).toBe('A');
        expect(formatInFront.querySelector('a > blockquote')).not.toBeNull();
        const referenceInFront = await drawn(built<$Writing>(
            <Writing>
                x<Quoted /><Reference>/r/</Reference>
            </Writing>
        ));
        expect(referenceInFront.firstElementChild!.tagName).toBe('BLOCKQUOTE');
        expect(referenceInFront.querySelector('blockquote > a')).not.toBeNull();
    });

    it('the writing\'s text is inside the anchor, so clicking the writing follows it', async () => {
        const page = await drawn(built<$Writing>(
            <Writing>
                Alan Turing<Reference>/alan-turing/</Reference><Quoted />
            </Writing>
        ));
        const text = [...page.querySelectorAll('span')].find(span => span.textContent?.startsWith('Alan Turing'))!;
        expect(text.closest('a')?.getAttribute('href')).toBe('/alan-turing/');
    });

    it('taken out of expression, its layer goes and the format\'s stays', () => {
        const writing = built<$Writing>(
            <Writing>
                x<Reference>/r/</Reference><Quoted /><Unmentioned />
            </Writing>
        );
        const layers = [...writing.containers];
        expect(layers.length).toBe(2);
        expect(layers[0]).toBe('span');
        expect(typeof layers[1]).not.toBe('string');
    });

    it('registering is idempotent, and its anchor keeps one identity however many passes run', () => {
        const writing = built<$Writing>(
            <Writing>
                x<Reference>/r/</Reference>
            </Writing>
        );
        const anchor = [...writing.containers][1];
        writing.view();
        writing.view();
        expect([...writing.containers]).toEqual(['span', anchor]);
    });
});

describe('a self-reference is a reference that also wears pa-self-reference', () => {
    it('is found where a reference is asked for, holding its url and wearing both classes', () => {
        const writing = built<$Writing>(
            <Writing>
                this library <Self>/the-library/</Self>
            </Writing>
        );
        const reference = writing.annotations.find($Reference)[0];
        expect(reference).toBeInstanceOf($SelfReference);
        expect(reference.identifier).toBe('/the-library/');
        expect([...writing.classes]).toContain('pa-reference');
        expect([...writing.classes]).toContain('pa-self-reference');
    });

    it('drawn, is a link like any other, its own element wearing both classes', async () => {
        const page = await drawn(built<$Writing>(
            <Writing>
                The Library<Self>/the-library/</Self>
            </Writing>
        ));
        const anchor = page.firstElementChild!;
        expect(anchor.tagName).toBe('A');
        expect(anchor.getAttribute('href')).toBe('/the-library/');
        expect(anchor.firstElementChild!.className).toContain('pa-reference');
        expect(anchor.firstElementChild!.className).toContain('pa-self-reference');
    });

    it('drawn, its anchor wears both classes too, the self-reference\'s added to the one its parent gives', async () => {
        const page = await drawn(built<$Writing>(
            <Writing>
                The Library<Self>/the-library/</Self>
            </Writing>
        ));
        const anchor = page.firstElementChild!;
        expect(anchor.classList.contains('pa-reference')).toBe(true);
        expect(anchor.classList.contains('pa-self-reference')).toBe(true);
        expect(anchor.classList.contains('pd-container')).toBe(true);
    });

    // THE ANCHOR IS THE BROWSER'S OWN LINK since Sprint 97's policy — Doug: "anchors and self reference — these things
    // might deserve to be in the base theme that one would implement in the subclass of theme that they create." The
    // anchor wears its two marks and carries no rule; a library's theme dresses .pa-self-reference by mark.
    it('its anchor carries no rule of the base\'s: the underline is a library\'s to take off, by the class the anchor wears', () => {
        const source = readFileSync(join(process.cwd(), 'src/writing/Reference.tsx'), 'utf8');
        expect(source).not.toMatch(/text-decoration|color:/u);
        expect(source).toMatch(/attrs\(\{ className: 'pa-self-reference' \}\)``/u);
    });

    it('takes back both classes and its layer when it stops applying, with the erase it inherits', () => {
        const writing = built<$Writing>(
            <Writing>
                this library <Self>/the-library/</Self>
            </Writing>
        );
        expect([...writing.classes]).toContain('pa-self-reference');
        writing.annotations.add(writing, <Unmentioned />);
        writing.annotations.define();
        expect([...writing.classes]).not.toContain('pa-reference');
        expect([...writing.classes]).not.toContain('pa-self-reference');
        expect([...writing.containers]).toEqual(['span']);
    });

    it('neither a self-reference nor a reference has a note: the underline is the sheet\'s invariant, and a link draws only its anchor', () => {
        const writing = built<$Writing>(
            <Writing>
                this library <Self>/the-library/</Self>
            </Writing>
        );
        expect(writing.annotations.find($SelfReference)[0].note()).toBeNull();
        const plain = built<$Writing>(
            <Writing>
                the library <Reference>/the-library/</Reference>
            </Writing>
        );
        expect(plain.annotations.find($Reference)[0].note()).toBeNull();
    });

    it('is held to the specification a reference is held to', () => {
        const writing = built<$Writing>(
            <Writing>
                this library <Self />
            </Writing>
        );
        expect(writing.specify()).toContain('Writing: a reference is the address its writing means, and this one has none');
    });
});
