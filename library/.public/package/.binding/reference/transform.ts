import { basename, dirname, join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import type { Directory } from '../catalogue/catalogue';
import type { Inventory } from '../inventory/retaken';
import type { Book } from '../inventory/library';
import { byAddress } from '../inventory/filenames';
import { reads, written } from '../catalogue/reading';
import { sourceOf, textOf } from '../catalogue/structure';
import { form, key, literal, name as parsed, notation, shown, spelling, titled, wellSpelt, whole, type Name } from '../catalogue/language';

// The reference transform. Its input is the notation, and its output is ordinary markup.
//
// `reference/transform.ts` is a proxy name. Doug has not approved it.
//
// Every form compiles to `[ words ]( identifier )`, and the compiler names no component. Doug,
// 2026-09-24: "The compiler ALWAYS should give: `[text](identifier)`. It doesn't know about specific
// components. To generate any is to break polymorphism. It spits out `[]()`." This file resolves
// the identifier and writes both parts, and it makes no other decision. The element in which the
// writer put the words decides what is rendered: a Mention reads an id and becomes the target of
// that id, a Means reads a URL and links to it, and words in no element print as written.
//
// [The notation](../catalogue/language.ts) defines the forms once. Any form may be written
// `[ words ]( X )`: the bracket is the text shown, and the paren is X.
//
// On every form, the identifier is the URL from the catalogue. Doug, the same day: "I want
// the urls coming from the compiler." The mention is the one form that creates an address and
// does not use one, and until 2026-09-26 it received an id for that reason. An element now makes
// its own id from its name: "Title should use the name to create the fragment with the Identifier
// utility. The url should be completely arbitrary". A mention therefore receives the URL of the
// place that it creates, like every other form, and a heading written as a mention links to itself
// with that URL.
//
// The transform runs `pre` and splices by absolute offset, so the file is byte-identical on both
// sides of a match, and @vitejs/plugin-react compiles markup that contains no sigil.

// The regex of the notation, constructed here with its own cursor. It is never a second copy of the source.
const notating = new RegExp(notation.source, 'gu');

export type Missing = { key: string; file: string; line: number };

// The information that an author can act on: the chapter that contains the reference, the position
// in the chapter, and the name that the reference uses.
//
// The message never lists every key. An earlier version printed every key in the library after
// every failure: three faults produced three copies of fifty-one keys, and the reader needed only
// the first eight words. [The Order of a Class](../../../.lib/the-coding-style/02-the-order-of-a-class.md)
// has the rule: an exception message never enumerates a whole list. The message does give the
// names that are near the missing name, because a name that differs by an apostrophe is the most
// common mistake.
const near = (key: string, keys: string[]): string[] => {
    const loose = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]+/gu, '');

    return keys.filter(k => loose(k) === loose(key));
};

export const missing = (missing: Missing, keys: string[]): string => {
    if (missing.key.startsWith('![[')) return `${basename(missing.file)} line ${missing.line} inserts ${missing.key}, and no such file stands beside the chapter`;
    const close = near(missing.key, keys);

    return `${basename(missing.file)} line ${missing.line} names "${missing.key}", and the library holds no such thing${close.length ? ` — did it mean "${close[0]}"?` : ''}`;
};

// The result for a file: its source with every form compiled, and every name that it uses and
// that is not in the library.
export type Found = { text: string; missing: Missing[] };

// Compiles every sigil in one file. The edits are spliced from the end to the start, so an offset
// taken before an edit remains valid after it.
//
// The function collects the names that it could not resolve and does not throw at the first one,
// because its two callers need different results. The plugin stops the file that it is compiling,
// which is the feedback that an author needs while typing. The batch reads every file and reports
// every failure at once. A check that reports only the first fault requires six runs for six
// faults.
export const transforming = (code: string, file: string, catalogue: Directory, book?: Book): Found => {
    // The text that a literal inserts: the text of the named file beside this chapter, from the cache
    // of the structure, or the address of a picture or a document beside the pages of the book, to
    // which the render copies it.
    const inserted = (named: { identifier: string; type: string }): string | undefined => {
        const one = book?.resources.get(basename(file))?.find(each => each.identifier === named.identifier && each.type === named.type);
        if (book === undefined || one === undefined) return undefined;

        return byAddress(one.type) ? `${catalogue.base}${book.folder}/${one.file}` : textOf(join(book.path, one.file));
    };
    // The scope of this file, because `$[[ ./The Sheet ]]` means a chapter of the book that contains
    // the reference. A reference cannot state its own scope, and the file always has it.
    const within = catalogue.scope(file);
    const cover = basename(file) === '.cover.tsx';
    const synopsis = basename(file) === '.synopsis.tsx';
    // The same reading that the structure made, when the structure read exactly this text. Each version
    // of a file is parsed once across both passes, with the same runs, so the catalogue and the page
    // cannot differ about the content of a file. Sprint 90.
    const held = sourceOf(file, code);
    const edits: { from: number; to: number; said: string }[] = [];
    const missed: Missing[] = [];

    // One scan handles prose and strings. Doug, 2026-09-19: "You haven't done anything to change the
    // language. Evaluating the ()[] was never the job of this framework." A sigil in a string (a prop,
    // or a literal in a helper) compiles to the same output as in prose. Prose is read as JSX reads
    // it, with whitespace collapsed and entities decoded. A string is read as written, because its
    // element receives it in that form.
    const scan = (text: string, from: number, prose: boolean): void => {
        notating.lastIndex = 0;
        for (let match = notating.exec(text); match !== null; match = notating.exec(text)) {
            const read = spelling(match, prose ? reads : t => t);
            const at = from + match.index;
            const to = at + match[0].length;

            // A literal inserts a file at its position, in prose, as one string expression: the source of
            // the chapter as received, before any edit, so that the forms inside it remain as written; or
            // the text of the file beside the chapter; or the address of a picture. Doug, 2026-09-28: "it
            // is the version written that is used not the version modified." A JSX text that contains
            // braces or angle brackets must become an expression in order to parse, and `JSON.stringify`
            // escapes every character that a string cannot contain. Sprint 92.
            if (read.inserts) {
                const named = literal(read.name);
                if (!prose || !wellSpelt(read) || named === undefined) continue;
                const text = named.of === 'this' ? code : inserted(named);
                if (text === undefined) { missed.push({ key: `![[ ${read.name} ]]`, file, line: held.line(at) }); continue; }
                edits.push({ from: at, to, said: `{${JSON.stringify(text)}}` });
                continue;
            }

            // A spelling that is not in the notation is left unchanged: a run of brackets that does not
            // balance, or one bracket on a reference. `catalogue/wellformed.ts` refuses it by name.
            // Rewriting text that the compiler does not understand would hide the fault.
            if (!wellSpelt(read)) continue;

            // Every form is verified and receives its URL. Doug, 2026-09-19: "There should not be
            // anymore dynamic link generation." The text shown is the name and never the scope:
            // `$[[ ./The books ]]` shows "The books". A title form names the writing of its file: in a
            // cover its book, and in any other file a chapter of its book. A mention names the place that
            // it creates, within the book that contains it, by its whole name: `[[[ The First Shelf ]]]`
            // is `./The First Shelf`, and its URL is the URL of that place, including the fragment.
            const said = parsed(read.name);
            const spelled = read.refers ? undefined : form(read.prefix, read.brackets, read.postfix);
            const meant: Name = spelled?.is === 'mention' ? { of: 'chapter', within: true, chapter: whole(read.name) }
                : spelled?.is === 'title' ? titled(said, cover) : said;
            const showing = shown(read.words, read.named, meant);
            const url = catalogue.where(key(meant, within));
            if (url === undefined) {
                missed.push({ key: key(meant, within), file, line: held.line(at) });
                continue;
            }

            // A name has the same URL in every file. Doug, 2026-09-25: "I don't like the special case. Just
            // give the same urls everywhere." A link to the page that contains it is a self-reference and
            // has the URL of that page, like any other link. The `#` that was written here since C13 is
            // removed.
            //
            // The title of a synopsis links to its book. Doug, 2026-09-26: "we want the title of a
            // synopsis chapter to go to the book it is a synopsis of! Most titles are self-links." The
            // compiler identifies the synopsis by its file, as it identifies the cover. The title form in
            // that file is verified as the chapter that it names and receives the URL of the book. A
            // reference to the chapter receives the URL of the chapter itself, so a reader can still
            // arrive at the synopsis.
            const address = spelled?.is === 'title' && synopsis && within !== undefined ? catalogue.where(within) ?? url : url;

            // The words are written back into prose with their entities encoded. Prose was read with its
            // entities decoded, so `Claude &gt; Notes` shows `Claude > Notes`, and a bare `>` written back is a
            // character that JSX refuses inside an element. Found 2026-10-17 in eight conversation titles of
            // Doug's. A string is read as written and is written back as written.
            edits.push({ from: at, to, said: `[${prose ? written(showing) : showing}](${address})` });
        }
    };

    // The runs that the parser located: prose between tags, and every string with its quotes removed.
    // The scan reads no other part of the file: never a comment, the path of an import or the name of a tag.
    for (const run of held.runs) scan(run.text, run.from, run.kind === 'prose');

    let said = code;
    for (const edit of [...edits].sort((a, b) => b.from - a.from))
        said = said.slice(0, edit.from) + edit.said + said.slice(edit.to);

    return { text: said, missing: missed };
};

// A raw module is a literal and is left as written. The assembly imports each file that accompanies
// a chapter with `?raw`, so that its text becomes the text of an Append, and that text is exactly
// the file. Doug, 2026-09-28: "it is the version written that is used not the version modified."
// The same file imported as a module still compiles. Sprint 90.
export const rawModule = (query: string | undefined): boolean => query !== undefined && query.split('&').includes('raw');

// The plugin, which is the incremental half of the compiler. It has no catalogue of its own: the
// catalogue belongs to the library, and the plugin reads it from the inventory.
//
// The plugin reads the catalogue on every transform and not once. The sentence above described
// the design and not the earlier code: a catalogue passed at construction is stored, and while
// the dev server ran, the stored catalogue was the one built before the author wrote anything. The
// compiler then refused a reference to a chapter that the author had added since, because it read
// an old catalogue.
export const references = (inventory: Inventory): Plugin => ({
    name: 'binding:references',
    enforce: 'pre',
    transform(code: string, id: string) {
        const [file, query] = id.split('?');
        if (!file.endsWith('.tsx') || rawModule(query)) return null;

        const catalogue = inventory.directory();
        // The book of the chapter, for the files beside the chapter that a literal may insert. A chapter
        // is in the folder of its book and in no other folder.
        const book = inventory.library().books.find(one => resolve(dirname(file)) === resolve(one.path));
        // The text of a file beside the chapter becomes part of the chapter here, so the chapter
        // depends on that file. Without this the dev server kept the chapter as it was transformed, and
        // a save of an inserted file did not show until the chapter itself was saved. Measured
        // 2026-12-30 on a caption of Books. Doug: "Yes make that change".
        if (book !== undefined)
            for (const one of book.resources.get(basename(file)) ?? [])
                if (!byAddress(one.type)) this.addWatchFile(join(book.path, one.file));
        const found = transforming(code, file, catalogue, book);
        if (found.missing.length > 0) throw new Error(found.missing.map(m => missing(m, catalogue.keys())).join('\n'));

        return found.text === code ? null : found.text;
    },
});
