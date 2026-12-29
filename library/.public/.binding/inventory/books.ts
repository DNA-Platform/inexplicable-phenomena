import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { accountOfFiles } from './chapters';
import { bindingOf, type Book } from './library';

export const isBook = (folder: string): boolean => existsSync(join(folder, '.book.tsx'));

// The file name of a module is not the folder of its book. The folder of a book can start with dots,
// as in `.encyclopedia` or a library catalogue `..dougs-library`, and a bundler reads a chunk name
// that starts with `..` as a relative path and does not emit it. The folder remains the key of the
// book. Only the name of the file into which the book is assembled omits the dots, as `local`
// already omits them from the name of its class.
const spelled = (folder: string): string => folder.split('/').map(part => part.replace(/^\.+/u, '')).join('/');

export const book = (library: string, folder: string): Book => {
    const path = join(library, folder);
    const account = accountOfFiles(path);

    return {
        folder,
        path,
        files: account.chapters,
        resources: account.resources,
        unaccounted: account.unaccounted,
        clashing: account.clashing,
        module: join(bindingOf(library), 'application', 'books', `${spelled(folder)}.tsx`),
    };
};
