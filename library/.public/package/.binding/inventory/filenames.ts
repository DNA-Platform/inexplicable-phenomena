// The meaning of a file name in a library. Every rule for reading a file name is defined once, here,
// because two passes use the rules and must not differ: the inventory uses them to account for the
// files of a book, and the resource phase uses them to find the file that a chapter placed.

// The three dot-chapters. Every book has all three. Doug, 2026-09-18: "Every book has to have
// three dot chapters. The compiler cares!" This is a requirement and not a convention, and
// `catalogue/specification.ts` fails the bind for a book that lacks one of them.
//
// `.book.tsx` is not one of them, because it is not a chapter. It is the book that contains the
// three chapters. The inventory already refuses a folder with no `.book.tsx`: it does not treat
// the folder as a book.
export const dotChapters = ['.cover.tsx', '.synopsis.tsx', '.table.tsx'];

// The files of a book other than its numbered chapters, in the order in which they are bound.
export const apparatus = ['.book.tsx', ...dotChapters];

// A chapter is a numbered .tsx. The name of a file that accompanies a writing consists of the name of
// the writing without its extension, one separator character that the author chooses, an identifier
// and a type: `5-the-plate.version1.tsx`, `5-the-plate-figures.tsx`. It may also consist of the name of
// the writing and a type only, `5-the-plate.ts`, with an empty identifier. Doug, 2026-09-28: "Any file
// that has the extension-free name of the chapter as its prefix. The rest of the name is its filename,
// skipping one character as a separator… It is empty, identify it by its extension"; and "just skip a
// character, let them use what they want, and we make the dot a convention and recommendation." A
// numbered .tsx is therefore a chapter unless it accompanies another chapter, which is the case when
// its name is the name of another chapter, one character and more text. `accountOfFiles` decides
// this with every candidate available. A .tsx that accompanies a chapter always has an identifier,
// because the name alone would be the name of the chapter.
//
// A chapter with the `o` prefix is bound at the end. Doug, 2026-10-06: "this 90 prefix pattern
// isn't working for me. We are going to prefix with o, like a big dot… You can do o1, o2, o3... and
// even oo1 oo2 oo3... if needed". `o1-the-sheet.tsx` is a chapter bound after every numbered chapter,
// and `oo1-…` is bound after every `o` chapter.
export const isChapter = (file: string): boolean =>
    /^o*\d/u.test(file) && file.endsWith('.tsx');

// Checks whether the base name of a file accompanies the name of a writing: the same name, or the
// name, one character and at least `least` more characters. `least` is zero for an ordinary file and
// one for a .tsx, which must not be the chapter itself.
export const accompanies = (base: string, name: string, least = 0): boolean =>
    base === name || (base.startsWith(name) && base.length >= name.length + 1 + least);

// A file that accompanies a writing: the file, the identifier between the name of the writing and the
// type, and the type with its dot. Doug: "the identifier (part after chapter name then separator before
// extension) and type (extension like .tsx), that can be passed as props to the annotation."
export type Accompanying = { file: string; identifier: string; type: string };

export const isTests = ({ identifier }: Accompanying): boolean => /(?:^|[^\p{L}\p{N}])tests$/u.test(identifier);

// A file of unit tests is a file of tests whose name ends in unit tests, `1-the-plate~unit-tests.ts`. A
// unit test calls the code directly and opens no page, so it runs without the library being served. Every
// other file of tests opens the library in a browser.
export const isUnitTests = ({ identifier }: Accompanying): boolean => /(?:^|[^\p{L}\p{N}])unit[^\p{L}\p{N}]tests$/u.test(identifier);

// Two files with one identifier and one type, named for the diagnostic that refuses them.
export type Clashing = Accompanying & { writing: string };

export const accompanying = (file: string, writing: string): Accompanying => {
    const base = withoutFinalExtension(file);
    const name = withoutFinalExtension(writing);

    return { file, identifier: base === name ? '' : base.slice(name.length + 1), type: file.slice(file.lastIndexOf('.')) };
};

// A declaration file is not a fault: `.d.ts` is emitted by the compiler, and no author wrote it.
export const isDeclaration = (file: string): boolean => file.endsWith('.d.ts');

// A resource may have any extension. Doug, 2026-10-15: "We absolutely need to support tsx as a
// resource type, and any other extension too." A closed list once excluded a stray file,
// `2-the-source.tsx.bak`, that matched the name of a real chapter. The stray file is now refused by the
// rule for every resource: no chapter inserts it or imports it.

// The resources that are served as files at an address, and the content type that a server sends
// with each: a picture since Sprint 89, and a document since Sprint 125. Doug, 2026-11-10: "Yes we
// need the paper in the library. We need to be able to read it." A sketch since 2026-12-15, the HTML
// that a design book has beside a chapter, so that one file can be opened at a device that its
// address names. Doug: "a served html page is a perfectly good resource that the binder can serve".
// A typeface since 2027-01-02, so that a library asks no other server for one.
// These resources are imported in the form that the bundler emits, an address. The render copies
// them into the face beside the pages of the book, and no pass reads them for references, because
// their bytes are not writing. Every other resource is text, and a literal inserts it at its
// position.
export const contentTypes: Record<string, string> = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.pdf': 'application/pdf',
    '.html': 'text/html; charset=utf-8',
    '.woff2': 'font/woff2',
};
export const byAddress = (type: string): boolean => type in contentTypes;

// The name of a file without its final extension, which is used to match a resource to the writing
// that it accompanies. `1-the-plates.tsx.tsx` gives `1-the-plates.tsx`, which is the whole name of a
// chapter, and `2-the-source.ts` gives `2-the-source`, which is the name of the chapter without its
// extension. The matching code has both forms, so one rule reads either spelling.
export const withoutFinalExtension = (file: string): string => file.replace(/\.[^.]+$/u, '');

// The order in which chapters are bound, which follows their numbers and not their spelling. A book
// may number its chapters 1, 2, 3 or 1.1, 1.2, 2, so the comparison goes through two lists of numbers
// and is not a string comparison, which would put 10 before 2. The number of `o` characters is the
// first element of the list, so every `o` chapter follows every numbered chapter and every `oo`
// chapter follows every `o` chapter.
const numbered = (file: string): number[] => {
    const [, dots, rest] = /^(o*)([^-]*)/u.exec(file)!;
    return [dots.length, ...rest.split('.').map(Number)];
};

export const before = (one: string, two: string): number => {
    const first = numbered(one);
    const second = numbered(two);
    for (let at = 0; at < Math.max(first.length, second.length); at++) {
        const a = first[at] ?? -1;
        const b = second[at] ?? -1;
        if (a !== b) return a - b;
    }

    return 0;
};
