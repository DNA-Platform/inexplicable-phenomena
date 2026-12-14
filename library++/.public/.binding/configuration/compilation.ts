// WHERE THE LIBRARY IS COMPILED TO, as a folder of the library written from its root, `.public/.public`.
// Unset, it is the folder holding the binding, which is where every library compiled to before Doug's
// "could .public be configured to serve from library/.public/.public as part of the config (choose
// compilation folder) so that .public can also be a book?", 2026-12-14. Set, the folder holding the
// binding is an ordinary folder of the library, walked like any other, and may be a book.
export type Compilation = {
    folder?: string;
};

export const compilation = {
    fields: ['folder'] as (keyof Compilation & string)[],
    defaults: {} as Compilation,
    check(value: Compilation): string | undefined {
        if (value.folder === undefined) return undefined;
        if (typeof value.folder !== 'string' || value.folder.trim() === '') return 'folder must name a folder of the library';
        if (value.folder.startsWith('/') || value.folder.includes('\\') || /^[a-z]:/iu.test(value.folder)) return 'folder is written from the library\'s root and separated by /';
        if (value.folder.split('/').some(part => part === '' || part === '.' || part === '..')) return 'folder names a folder inside the library, one name at a time';
        if (value.folder.split('/').some(part => part.toLowerCase() === '.binding')) return 'folder cannot stand inside a binding';
        return undefined;
    },
};
