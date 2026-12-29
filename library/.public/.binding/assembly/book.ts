import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative, sep } from 'node:path';
import type { Book } from '../inventory/library';

const named = (file: string): string => file.replace(/\.tsx$/u, '');
// The rule works in every alphabet. `\w` is ASCII even with the u flag, so a chapter with a Cyrillic name
// kept its dashes and was not an identifier: esbuild refused `o1-объединенная-карта` on 2026-10-18, an
// artifact with a Russian title in a conversation with an English title. A dash before a character that
// an identifier may contain becomes a capital, and a character that an identifier may not contain, such
// as a superscript digit, is removed. No person reads this name.
const local = (file: string): string => named(file).replace(/^\.+/u, '').replace(/^o*[\d.]+-/u, '')
    .replace(/-(\p{ID_Continue})/gu, (_, letter: string) => letter.toUpperCase()).replace(/[^\p{ID_Continue}$]/gu, '');
// The symbol of a chapter includes its number, because two chapters of one book may have the same
// slug. Measured 2026-09-20: `3-semantic-reference-theory.tsx` and `5-semantic-reference-theory.tsx`
// both became `SemanticReferenceTheory`, and esbuild refused the module. No person reads these names.
// A chapter with the `o` prefix has the prefix in its number, `o1`, so `o1-the-sheet` and `1-the-sheet` differ.
// A symbol begins with a letter, whatever follows the number in the file name. Doug, 2026-10-17: "Why
// can't we have 027-2? We might want to use sequential numbering to order chapters, and the chapter writer is
// free to use whatever display name they want." The author chooses the file name. Only this symbol, which no
// person reads, may not begin with a digit, so `o27-2-semantic-reference-frames` imports as `Chapter2Semantic…o27`.
const classed = (file: string): string => {
    const symbol = `${local(file).replace(/^\p{L}/u, letter => letter.toUpperCase())}${/^(o*\d+)-/u.exec(file)?.[1] ?? ''}`;

    return /^[\p{ID_Start}$]/u.test(symbol) ? symbol : `Chapter${symbol}`;
};

// A book, assembled from the one list that the inventory made: its apparatus (`.book.tsx` and the three
// dot-chapters), then its numbered chapters in order. The order is the order of the inventory, so this
// file does not count the files again.
//
// The book is a function that calls its chapters. Doug: "Books will be compiled to import the chapter
// components call the functions and send them into the book as children", and "So too for books." A
// chapter file exports a function that returns its Chapter, and this module calls it and never renders
// it. Written as `<TheArgument />`, the chapter would arrive in the book as a function chemical whose
// parts the book cannot read. `{TheArgument()}` passes the Chapter itself to the book. `book` is called
// when the page renders it, and each chapter is called when the book is created.
//
// A chapter file exports `chapter` and not a default. Doug, 2026-12-06: "I don't like the default.
// It's too not bookish." A default export has no name, and `export default () => (` is the one line of
// a chapter file that uses a JavaScript term and not a term of the library. The name matches the name
// that this module already writes: it writes `export const book = …` below, so `export const chapter = …`
// in a chapter is the same pattern one level down. A `.book.tsx` keeps its default export, on his
// ruling of the same day: "we can leave book, it's more of a utility." A book file is not a chapter and
// is not read as one, and its class has its own name.
//
// The code that renders the book sets the bookmark of the book on the instance and never passes it as a
// prop. The render and the app create the book from this function once, set its bookmark (the URL at
// which the page is open) and render it. A change of the bookmark is set on the same instance and causes
// no paint. Doug, 2026-09-27: "the thing can't render without intact routing that would be nonsensical.
// And we should have still been on our first paint."
//
// The binder appends nothing to a chapter. From Sprint 89 to Sprint 92 this module imported every file
// beside a chapter and passed it to the chapter as an Append. Doug, 2026-09-28: "append is the authors.
// You remove the flexibility if you have the binder do it." A file beside a chapter is shown on the page
// through the literal, `![[ identifier.type ]]`, which the transform inserts at its position, or through
// an Append that the author writes. The render still copies every picture to the folder of the pages.
//
// This function returns the text of the module of a book and writes no file, because two callers need
// the same text and only one of them needs a file. The batch writes the text so that a publish has a
// file to bundle, and the dev server serves the text, so a library with no generated file on the disk
// still runs. With one producer for the two consumers, only one place has the rule for assembling a
// book.
//
// The folder from which the chapters are imported is a parameter, because the module has two
// locations. Written to the disk, it is beside the other book modules and imports its book by a
// relative path. Served, it has no location on the disk and no directory for a relative path. The
// caller has that information and passes it, so neither case has to infer it.
//
// The book accepts its own hot update, in the last line of the module. React Fast Refresh declines a
// module whose exports are values and classes, and vite stops propagation at a self-accepting module.
// The module executes again, imports the changed chapter again and passes the new namespace to the
// callback, so the book replaces itself on the page and no module above it reloads.
export const assembled = (book: Book, from = relative(dirname(book.module), book.path).split(sep).join('/')): string => {
    // The number of folders between this module and `application/`. A book module is
    // `application/books/<folder>.tsx`, and the nesting of the folder is preserved, so the number of
    // steps up is the number of parts in the folder. `inventory/books.ts` used the same fact to place
    // the module, so this line does not parse the path that it produced.
    const application = '../'.repeat(book.folder.split('/').length);
    const lines = [
        `import { $ } from '@dna-platform/chemistry';`,
        `import { opened } from '${application}opened';`,
        `import $Book from '${from}/.book';`,
        ...book.files.map(file => `import { chapter as ${classed(file)} } from '${from}/${named(file)}';`),
        ``,
        `const Book = $($Book);`,
        ``,
        `export const book = () => (`,
        `    <Book>`,
        ...book.files.map(file => `        {${classed(file)}()}`),
        `    </Book>`,
        `);`,
        ``,
        `if (import.meta.hot) import.meta.hot.accept(next => { if (next !== undefined) opened.open(next.book); });`,
        ``,
    ];
    return lines.join('\n');
};

// Writes the same text to the disk, which a publish needs and a dev server does not.
//
// The file is written only when its text changed. A thousand books written again with the same text in
// every build are a thousand writes that vite then treats as new, and the module of a book is one of
// the inputs of the digest that prevents the book from being read again.
export const assemble = (host: string, book: Book): string => {
    const written = assembled(book);
    if (!existsSync(book.module) || readFileSync(book.module, 'utf8') !== written) {
        mkdirSync(dirname(book.module), { recursive: true });
        writeFileSync(book.module, written, 'utf8');
    }

    return relative(host, book.module).split(sep).join('/');
};
