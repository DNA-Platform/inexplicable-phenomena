import { form, literal, name, notation, shown, spelling, wellSpelt, type Form, type Literal, type Name } from './language';
import { reads } from './reading';
import type { Source } from './source';

// The scanner. It makes one pass over the runs of text that the parser located, with one regex, and
// it makes every decision by looking up a row in [the notation](./language.ts) and not by a spelling
// written here.
//
// `catalogue/annotations.ts` is a proxy name. Doug has not approved it.
//
// The scanner reads runs and never a whole file. Until Sprint 90 it ran the regex over the whole
// source of a file, so a form in a comment or in the path of an import was catalogued as a title,
// while the transform, which already parsed the file, did not see that form. Now
// [the source](./source.ts) locates the text, and the scanner reads only those runs. The transform
// edits the same runs, so the two cannot disagree about the content of a file.
//
// The scanner is total: every match becomes a form, a reference, a literal, or a refusal with a
// reason, and no match is dropped. A name is parsed here, once. Every caller has a `Name` or a
// `Literal` and reads its meaning from it.

// The pattern comes from the notation. A new regex is constructed here with its own cursor, because a
// shared global regex would keep its `lastIndex` from one caller to the next.
const scanning = new RegExp(notation.source, 'gu');

// Prose is read as JSX reads it, with whitespace collapsed and each entity replaced by its character,
// and a string is read as written, because its element receives that text. The transform reads by the
// same rule.
const asWritten = (said: string): string => said;

// `said` is the name that the text requests from the library, and `words` is the text that the page shows,
// computed by `shown` of the notation. The two are the same unless the author wrote a parenthesis. The
// structure never uses `words` as a key. It reads `words` only for the id of a title whose address is the
// address of its book.
export type Said = { form: Form; name: Name; said: string; words: string; at: number; line: number };
export type Referring = { name: Name; said: string; words: string; at: number; line: number };
// A literal, `![[ this ]]` or `![[ identifier.type ]]`, is read in prose only. It inserts a file at its
// position, and a file inserted into a quoted string would need escaping for the quotes of that string.
export type Inserting = { name: Literal; said: string; at: number; to: number; line: number };
export type Refused = { said: string; at: number; line: number; why?: string };

export type Reading = { annotations: Said[]; references: Referring[]; literals: Inserting[]; refused: Refused[] };

export const annotating = (source: Source): Reading => {
    const held: Reading = { annotations: [], references: [], literals: [], refused: [] };

    for (const run of source.runs) {
        scanning.lastIndex = 0;
        for (let found = scanning.exec(run.text); found !== null; found = scanning.exec(run.text)) {
            const at = run.from + found.index;
            const line = source.line(at);
            const read = spelling(found, run.kind === 'prose' ? reads : asWritten);

            // `![[ X ]]` inserts a file, in prose, by a name that belongs to the chapter. Every other
            // form of it is refused with the reason, so that the author knows what to write.
            if (read.inserts) {
                const named = literal(read.name);
                const why = !read.balanced || read.brackets !== 2 ? 'a literal is written ![[ this ]] or ![[ identifier.type ]], with two brackets'
                    : read.named ? 'a literal has one slot, the file, and carries no words — it inserts the file itself'
                    : run.kind !== 'prose' ? 'a literal stands in prose, between tags, and never inside a string'
                    : named === undefined ? 'a literal names the chapter\'s own file, this, or a file beside it by identifier and type — never a path, and never another chapter\'s'
                    : undefined;
                if (why !== undefined || named === undefined) { held.refused.push({ said: read.name, at, line, why }); continue; }
                held.literals.push({ name: named, said: read.name, at, to: at + found[0].length, line });
                continue;
            }

            // `$[[ X ]]` only refers. It allocates nothing, so there is no form to look up, and the only
            // spelling error possible is in its brackets. It can still name an entry that the library
            // does not have.
            if (read.refers) {
                if (!wellSpelt(read)) { held.refused.push({ said: read.name, at, line, why: 'a reference is written $[[ X ]], with two brackets' }); continue; }
                const meant = name(read.name);
                held.references.push({ name: meant, said: read.name, words: shown(read.words, read.named, meant), at, line });
                continue;
            }

            const one = wellSpelt(read) ? form(read.prefix, read.brackets, read.postfix) : undefined;
            if (one === undefined) { held.refused.push({ said: read.name, at, line }); continue; }
            const meant = name(read.name);
            held.annotations.push({ form: one, name: meant, said: read.name, words: shown(read.words, read.named, meant), at, line });
        }
    }

    return held;
};
