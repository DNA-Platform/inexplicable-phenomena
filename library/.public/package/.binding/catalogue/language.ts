import { identifier } from '@dna-platform/public';

// The definition of the notation, in one place, in a form that a person can read.
//
// `catalogue/language.ts` is a proxy name. Doug has not approved it.
//
// Every form is a row of the table below. An earlier version classified a match with a chain of
// ifs. A reader had to execute that chain mentally to learn the notation, and the chain accepted
// every spelling that it did not explicitly refuse. A table is complete by inspection: every row
// is a form, and a spelling that is not in the table is not in the notation.
//
// The notation is regular and needs no grammar engine. A form is some stars, some brackets, a
// name, some brackets and some stars. The notation does need a name to be parsed once into a
// structured value. A reference cannot state its own scope, and the file that contains the
// reference always has that scope, so a rule about identity that is written in three places
// becomes three rules.

// ---- what a form does ----
//
// A prefix states a fact about the named writing, and a postfix states a fact about this writing.
// `**[[ X ]]` states that X catalogues this writing, so this writing is the target of the edge.
// `[[ X ]]**` states that this writing is the catalogue, so this writing is the source. The side
// of the stars is the direction, and each answering form has the same number of stars as the form
// that it answers.
//
// No form answers an author. `*[[ X ]]` names the subject who wrote this writing, and that is the
// whole edge: Doug, 2026-09-25, "if we decide that Subject collapses the Author syntax… it is an
// author. We should be able to get rid of syntax." `[[ X ]]*` is not in the notation, and its row
// is left empty so that the answering forms align: "These don't line up… For things to line up."
export type Relation = 'author' | 'subject' | 'topic';
export type End = 'source' | 'target';

export type Form =
    | { is: 'mention' }
    | { is: 'title' }
    | { is: 'edge'; relation: Relation; end: End };

// The notation. The first three columns are the syntax, and the fourth column is the meaning. No
// other code in this compiler may identify a form by its spelling.
export const forms: { brackets: number; prefix: string; postfix: string; form: Form; reads: string }[] = [
    { brackets: 3, prefix: '',    postfix: '',    form: { is: 'mention' },                              reads: 'this is named X, here' },
    { brackets: 2, prefix: '',    postfix: '',    form: { is: 'title' },                                reads: 'this is titled X' },
    { brackets: 2, prefix: '*',   postfix: '',    form: { is: 'edge', relation: 'author',  end: 'target' }, reads: 'this is authored by X' },
    { brackets: 2, prefix: '**',  postfix: '',    form: { is: 'edge', relation: 'subject', end: 'target' }, reads: 'this is catalogued by X, canonically' },
    { brackets: 2, prefix: '***', postfix: '',    form: { is: 'edge', relation: 'topic',   end: 'target' }, reads: 'this is catalogued by X' },
    { brackets: 2, prefix: '',    postfix: '**',  form: { is: 'edge', relation: 'subject', end: 'source' }, reads: 'this is subject X' },
    { brackets: 2, prefix: '',    postfix: '***', form: { is: 'edge', relation: 'topic',   end: 'source' }, reads: 'this is a catalogue of X' },
];

// Every other spelling is not in the notation: stars on both sides, brackets that do not balance,
// three brackets with stars. None of them has a meaning. The compiler must report each one,
// because an annotation that does nothing looks the same as an annotation that works.
export const form = (prefix: string, brackets: number, postfix: string): Form | undefined =>
    forms.find(one => one.brackets === brackets && one.prefix === prefix && one.postfix === postfix)?.form;

// ---- how a form is spelled ----
//
// On every form that names, the bracket is the display text and the paren is the identifier. Doug,
// 2026-09-18, exactly: "`**$[Author: Doug](Doug)*` says the text 'Author: Doug' is what I'll display for the url
// associated with Doug, the author identifier." And 2026-09-19, on finding the paren gone from the
// table: "No language version ever gave anything one slot. It was always assumed."
//
// Every spelling that names may be followed by `( name )`, directly after the closing bracket. With
// the paren, the bracket is the text that the page shows and the paren is the name that the library
// resolves. Without the paren, the bracket is both. The paren has to touch the bracket, because
// `[[ X ]] (a parenthetical remark)` is prose and has to remain prose. One space distinguishes the
// two.
//
// The paren comes before the postfix stars, as Doug wrote it: `[[ Doug ]]( Dougs Library )**`.
//
// The literal is the one form that does not name: `![[ this ]]` and `![[ identifier.type ]]`. It
// inserts a file at its position, either the source of the chapter itself or a file beside the
// chapter. It has one slot, because it shows the file itself. Sprint 92.
//
// One regex is written here and constructed at each place that runs it. The scanner and the
// transform each scan a file with it. A shared global regex would pass its `lastIndex` from one
// caller to the next, so the callers share the source of the regex and each caller has its own
// cursor.
//
// There are three families, distinguished by the character before the brackets: stars or nothing
// annotate, `$` refers, `!` inserts. Every family writes two brackets. Doug, 2026-09-28: "We should
// stick to two". The regex captures a run of one to three brackets, so that `$[ X ]` is read and
// refused and does not remain in the prose as a word.
//
//   1 prefix stars · 2 opening brackets · 3 the words · 4 closing brackets · 5 the name, if given
//   6 postfix stars                                          (the annotating shape)
//   7 opening · 8 the words · 9 closing · 10 the name, if given (the referring shape, `$[[ ]]`)
//   11 opening · 12 the file · 13 closing · 14 a paren, which a literal may not have (`![[ ]]`)
export const notation = /(\*{0,3})(\[{2,3})([^\]\n]*)(\]{2,3})(?:\(([^)\n]*)\))?(\*{0,3})|\$(\[{1,3})([^\]\n]*)(\]{1,3})(?:\(([^)\n]*)\))?|!(\[{1,3})([^\]\n]*)(\]{1,3})(?:\(([^)\n]*)\))?/u;

// The content of a match, read from the groups above in one place, so that no code downstream
// depends on the name being group five or on the words of a reference being group eight.
export type Family = 'annotates' | 'refers' | 'inserts';
export type Spelling = { family: Family; refers: boolean; inserts: boolean; prefix: string; brackets: number; balanced: boolean; postfix: string; words: string; name: string; named: boolean };

export const spelling = (held: RegExpExecArray, reads: (said: string) => string = one => one): Spelling => {
    const family: Family = held[11] !== undefined ? 'inserts' : held[7] !== undefined ? 'refers' : 'annotates';
    const [open, said, close, given] = family === 'inserts' ? [held[11], held[12], held[13], held[14]]
        : family === 'refers' ? [held[7], held[8], held[9], held[10]]
        : [held[2], held[3], held[4], held[5]];
    const words = reads(said).trim();

    return {
        family,
        refers: family === 'refers',
        inserts: family === 'inserts',
        prefix: family === 'annotates' ? held[1] : '',
        brackets: open.length,
        balanced: open.length === close.length,
        postfix: family === 'annotates' ? held[6] : '',
        words,
        name: given === undefined ? words : reads(given).trim(),
        named: given !== undefined,
    };
};

// Checks whether a spelling is in the notation. An annotating form is a row of the table. A
// reference and a literal have two brackets that balance, and a literal has no words. Doug: "This
// inserts a whole file in. No need to be anything else but what it is."
export const wellSpelt = (read: Spelling): boolean =>
    read.balanced && (read.family === 'annotates' ? form(read.prefix, read.brackets, read.postfix) !== undefined
        : read.family === 'refers' ? read.brackets === 2
        : read.brackets === 2 && !read.named);

// ---- what a literal names ----
//
// A literal names a file of the chapter that contains it, and never a file of another chapter.
// `this` is the source of the chapter as written. `identifier.type` is the file that accompanies
// the chapter with that identifier and type, or the type alone when the identifier is empty:
// `.png`. Doug, 2026-09-28: "let's not have it go across chapters. If it goes across chapters, it
// has no meaning which chapter its associated with." A name with a separator is therefore not a
// literal, and the scanner refuses it by name.
export type Literal = { of: 'this' } | { of: 'file'; identifier: string; type: string };

export const literal = (said: string): Literal | undefined => {
    const held = said.replace(/\s+/gu, ' ').trim();
    if (held === 'this') return { of: 'this' };
    if (held === '' || held.includes('/') || held.includes('\\') || held.includes(' ')) return undefined;
    const dot = held.lastIndexOf('.');
    if (dot === -1 || dot === held.length - 1) return undefined;

    return { of: 'file', identifier: held.slice(0, dot), type: held.slice(dot) };
};

// The spelling of a form, for an error message that shows an author what to write at the other
// end of a connection. A message that reports a missing connection without the text to write
// forces the author to read the compiler.
export const spelt = (relation: Relation, end: End, name: string): string => {
    const held = forms.find(one => one.form.is === 'edge' && one.form.relation === relation && one.form.end === end);

    return held === undefined ? name : `${held.prefix}[[ ${name} ]]${held.postfix}`;
};

// ---- what a name is ----
//
// A name has three shapes and one rule: a leading separator means "within the book that contains
// this name".
//
//   A Book               a book
//   / A Chapter          a chapter of the book that contains this name
//   A Book / A Chapter   a chapter of another book
//
// The separator is a slash, and it is defined once. It was `>` at first, chosen to be distinct.
// `>` is not valid inside a JSX element, so every chapter reference in the prose of the library
// had to be written `&gt;`, and esbuild refused the file when the compiler wrote one back. Doug,
// 2026-09-18: "I know but I was being unique on purpose. Let's be traditional."
//
// A name also reads like the address that it compiles to: `Dougs Library / The Sheet` compiles to
// `/dougs-library/the-sheet/`, so the nesting has one spelling and not two.
export const separator = ' / ';

// A key in its normal form. The whitespace around the separator is the choice of the writer, so it
// is normalised here and in no other place.
export const tidy = (key: string): string => key.replace(/\s*\/\s*/gu, separator).trim();

// The last part of a key, which is the name of the entity within its scope. It is defined here so
// that no code outside this file slices a key by hand. That rule existed in three places, each with
// its own number for the length of the separator.
export const last = (key: string): string =>
    key.includes(separator) ? key.slice(key.lastIndexOf(separator) + separator.length) : key;

// A name is parsed once, here. All other code in the compiler has a Name and reads its fields. No
// other code searches a string for the separator.
export type Name =
    | { of: 'book'; book: string }
    | { of: 'chapter'; book: string; chapter: string }
    | { of: 'chapter'; within: true; chapter: string };

const tidied = (said: string): string => said.replace(/\s+/gu, ' ').trim();

// `.` escapes the character after it. Doug, 2026-09-18: "I like . as the escape character in
// public." The escape lets the separator coexist with titles that no author chose. At the planned
// scale of this library, titles are imported conversation names: `w/ Claude`, `TCP/IP`,
// `either/or`. A separator that forbids those titles forbids the library.
//
// A leading `./` is the relative form and not an escape. At the front of a name there is no text
// to the left of the separator, so the mark can mean "here", as it does in a file path.
const unescaped = (said: string): string => said.replace(/\.(.)/gu, '$1');

// The index of the first real separator, which is the first `/` that is not escaped. It is a scan
// and not a regex, because a lookbehind for "an odd number of dots" is easy to get wrong and hard
// to check.
const splits = (said: string): number => {
    for (let at = 0; at < said.length; at++) {
        if (said[at] === '.') { at += 1; continue; }
        if (said[at] === '/') return at;
    }

    return -1;
};

export const name = (said: string): Name => {
    const held = tidied(said);
    if (held.startsWith('./')) return { of: 'chapter', within: true, chapter: tidied(unescaped(held.slice(2))) };
    const at = splits(held);
    if (at === -1) return { of: 'book', book: unescaped(held) };

    return { of: 'chapter', book: tidied(unescaped(held.slice(0, at))), chapter: tidied(unescaped(held.slice(at + 1))) };
};

// The whole text as one name, for checking whether the library contains an entity with exactly that
// name. Membership decides and the separator is only a hint: a book named `TCP/IP` is a book of the
// library, and reading it as a chapter of a book named `TCP` would decide by punctuation without
// checking the library. In the design, a resolver tries the whole name first and splits second, and
// refuses a name when both readings resolve. Today no code calls this function: `reaches` splits,
// and a writer keeps the slash by writing `TCP./IP`. The function remains as the seam for that
// design. Doug has not ruled on it.
export const whole = (said: string): string => unescaped(tidied(said));

// The key of a name, once the scope is known. A chapter is named within its book only, so
// `Dougs Library > The Sheet` is the whole key and there is no bare key beside it. Two books may
// each have a `Table of Contents`, because the scope distinguishes them.
export const key = (held: Name, within: string | undefined): string => {
    if (held.of === 'book') return held.book;
    if ('within' in held) return within === undefined ? held.chapter : `${within}${separator}${held.chapter}`;

    return `${held.book}${separator}${held.chapter}`;
};

// Checks whether a name means the book that contains it. A cover is a chapter too, and its title is
// the name of the book, so a table that names its own cover refers to the book and not to a chapter
// key, which does not exist. The check is defined here because the listing pass and the mention pass
// both need it, and this compiler exists to prevent two copies of a rule about identity.
export const itself = (held: Name, within: string | undefined): boolean =>
    held.of === 'chapter' && 'within' in held && held.chapter === within;

// The entity that a title form names, which is the writing of its file. The compiler has the file
// that it reads. In a cover, the entity is a book. In any other file, it is a chapter of the book
// that contains the file, so `[[ The Argument ]]` in `1-the-argument.tsx` is `./The Argument`. A
// name that states the book of its chapter is left as written and is a chapter of that book.
// `titled` is a proxy name.
export const titled = (held: Name, cover: boolean): Name =>
    (cover || held.of !== 'book' ? held : { of: 'chapter', within: true, chapter: held.book });

// The text that a form shows: the bracket as written when a paren names the entity, and otherwise the
// name of the entity within its scope. `[[ Dr.. Who ]]` shows `Dr. Who`, and `[[ Dr. Who ]]( A Key )`
// shows `Dr. Who` too, because a bracket before a paren is never read as a name. The scanner and the
// transform both call this function, so the text that the catalogue records for a page is the text
// that the page shows.
export const shown = (words: string, named: boolean, meant: Name): string =>
    (named ? words : meant.of === 'book' ? meant.book : meant.chapter);

// ---- what a name may contain ----
//
// This function, and no other code, converts a name that no author chose into a name that the notation
// reads back unchanged: the title of a conversation, the name of a file, any name that a library
// imports. Doug, 2026-10-17: "It is very important that we normalize text
// for ids exactly teh same. There should be dedicated code… It should be part of the binder. Never
// duplicated… We need to sanitize." And of the slash, the same day: "use the one that looks lile the slash.
// Predict more problems like this and fix similarly."
//
// Every character that has a meaning in the notation is replaced by a lookalike, so the page shows the
// text as written and no layer reads it as notation: the separator, the brackets of a form, the
// parentheses that name, and the backslash that a string reads as an escape. The team photographed the
// lookalikes in the three faces of the library beside the original characters and chose the ones that
// read as the originals. Invisible characters are removed, every run of spaces becomes one space, and
// a letter has one representation however it was composed. This is the normalization of the Identifier,
// from which its slug starts, so a sanitized name has the same address as its raw name. A name that
// is empty after sanitizing is returned empty, and the caller chooses the name to use in its place.
// `sanitized` is a proxy name.
const lookalikes: Record<string, string> = { '/': '∕', '\\': '∖', '(': '❨', ')': '❩', '[': '⁅', ']': '⁆' };

export const sanitized = (text: string): string =>
    identifier.normalized(text).replace(/[/\\()[\]]/gu, one => lookalikes[one]);

// A name spelled so that the notation reads it back whole, the inverse of `name`: every escape and every
// separator is escaped, so `Dr. Who` is written `Dr.. Who` and read `Dr. Who`, and `TCP/IP` is one book.
// The argument is always a name (the paren, or a form with no paren) and never the bracket before a
// paren, which is shown as written. `escaped` is a proxy name.
export const escaped = (said: string): string => said.replace(/[./]/gu, one => `.${one}`);
