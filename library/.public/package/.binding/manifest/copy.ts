import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, parse, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bring, forward, kept } from './origin';

// The first copy. Given a library folder, the master creates .public in it, which is the published
// face of the library, and writes a copy of itself into it as .binding, with a .pubconfig that names
// the origin of the copy, so that `npm run sync` in the copy can read its origin. A master that runs
// from node_modules names itself by its package. A master that runs from a checkout names itself by
// the path from the copy to the master: a relative path when the two have a common folder, and an
// absolute path when they have only the drive in common.
const here = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const shared = (one: string, other: string): string => {
    const a = one.split(sep), b = other.split(sep);
    let n = 0;
    while (n < a.length && n < b.length && a[n] === b[n]) n += 1;
    return a.slice(0, n).join(sep) + sep;
};

const named = (into: string): string => {
    const parts = here.split(sep);
    const at = parts.lastIndexOf('node_modules');
    if (at >= 0) {
        const [scope, name] = parts.slice(at + 1);
        return scope.startsWith('@') ? `${scope}/${name}` : scope;
    }
    return shared(into, here) === parse(here).root ? forward(here) : forward(relative(into, here));
};

const asked = process.argv[2];
if (!asked) {
    console.error('copy needs a library folder: npm run copy -- <library>');
    process.exit(1);
}
const pointed = resolve(asked);
if (!existsSync(pointed)) {
    console.error(`${pointed} is not a folder`);
    process.exit(1);
}

// The face is created inside the given library. By decision, the library contains the books, and its
// face contains the binding and the built site. Doug, 2026-09-15: "it should have as many periods as is
// needed to be up top". The name gets the FEWEST periods that sort it above every entry that is
// already in the folder. The loop compares the name with every entry and does not count periods,
// because a period is not the only character that affects the order of a name. No code reads the
// name later: a face is identified by the binding that it contains, so this is the only place in the
// binder that writes the name of a face.
const standing = readdirSync(pointed);
let face = '.public';
while (!standing.every(one => face < one)) face = `.${face}`;
const site = join(pointed, face);
const into = join(site, '.binding');
if (existsSync(into) && readdirSync(into).length > 0) {
    console.error(`${into} already holds files — it is a copy, and a copy syncs: run npm run sync there`);
    process.exit(1);
}

// A first copy includes package.json. `kept` lists the files that a SYNC must not overwrite, which are
// the files of the copy itself, including its dependencies. A copy that does not exist yet has no files
// of its own, so a first copy without package.json would have nothing to install from.
const keeping = new Set([...kept].filter(path => path !== 'package.json'));

mkdirSync(into, { recursive: true });
const { written } = await bring({ kind: 'local', at: here }, into, keeping);
const origin = named(into);
writeFileSync(join(into, '.pubconfig'), JSON.stringify({ manifest: { origin } }, null, 2) + '\n', 'utf8');
console.log(`${written.length} files copied into ${into}`);
console.log(`.pubconfig names the origin: ${origin}`);
console.log(`next: write a book in ${pointed} — a folder carrying a .book.tsx — then in ${into}: npm install && npm run build`);
