// The shared rules for reading the source of a book: the whitespace rule of JSX and the entities
// used in prose. Two passes use these rules, the scanner and the reference transform, so the rules
// are defined once, here.

// ---- The whitespace rule of JSX, which this file has to replicate ----

// A key is the text that the runtime receives, and the runtime receives the text that JSX produced.
// Found 2026-09-18 in Doug's library: `<Book>Semantic Reference\n                        Theory</Book>`,
// a mention wrapped over a line. No code in the framework normalises it: `html.text` joins strings
// and `trim()` strips only the ends. The graph still records `Semantic Reference Theory` with one
// space, because the JSX compiler collapses the newline and its indentation before any value exists.
//
// A reader of the source that uses JsxText literally produces a key that the runtime never
// produces. The mention is refused although the prose is correct, and the failure shows no error
// in the source. This function is the algorithm of babel itself and not an approximation of it.
const said = (text: string): string => {
    const lines = text.split(/\r\n|\n|\r/u);
    let lastSpoken = 0;
    for (let at = 0; at < lines.length; at++) if (/[^ \t]/u.test(lines[at])) lastSpoken = at;

    let answer = '';
    for (let at = 0; at < lines.length; at++) {
        let line = lines[at].replace(/\t/gu, ' ');
        if (at !== 0) line = line.replace(/^ +/u, '');
        if (at !== lines.length - 1) line = line.replace(/ +$/u, '');
        if (line === '') continue;
        answer += at === lastSpoken ? line : `${line} `;
    }

    return answer;
};

// The entities, because an author writes an entity in prose and the catalogue stores the character
// that the entity names. The table has only the entities that a person uses in prose. An unknown
// entity is left unchanged and not guessed, so a miss is visible in the key and does not silently
// become another character.
const entities: Record<string, string> = {
    amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
    lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
    mdash: '—', ndash: '–', hellip: '…',
};

const spelled = (text: string): string =>
    text.replace(/&(#x?[0-9a-f]+|[a-z]+);/giu, (whole, held: string) => {
        if (held.startsWith('#')) {
            const at = held[1] === 'x' || held[1] === 'X' ? Number.parseInt(held.slice(2), 16) : Number.parseInt(held.slice(1), 10);
            return Number.isFinite(at) ? String.fromCodePoint(at) : whole;
        }
        return entities[held.toLowerCase()] ?? whole;
    });

// The text of a run of JsxText after compilation: the two rules above, in the order in which they
// apply. It is exported because two passes need it, and a rule that is defined in two places can
// differ between them. That happened: the reference transform read the raw text, so its key
// differed from the key of this file for a title that contained an entity, and a correctly written
// title did not resolve. Both callers now use this one function.
export const reads = (text: string): string => spelled(said(text));

// The inverse: text written as JsxText that reads back as the same text. Every character that JSX would
// read as syntax is written as an entity: the ampersand, the angle brackets and the braces. The brackets
// of a form are written as entities too, so text that contains them is never read as a form. This is the
// inverse of `reads` for text on one line. A writer of chapters writes prose with it, and the reference
// transform writes the words of a form back into prose with it, because the text that it shows was read
// with its entities decoded. `written` is a proxy name.
const spellings: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '{': '&#123;', '}': '&#125;', '[': '&#91;', ']': '&#93;' };

export const written = (text: string): string => text.replace(/[&<>{}[\]]/gu, one => spellings[one]);

