import { readFileSync } from 'node:fs';
import { basename, dirname, join, relative, sep } from 'node:path';
import { books, chaptersIn, elements, library, plain, root, tag } from './2.4.10-on-indexes~contents.mjs';
import { packageFiles, readDeclarations } from './2.4.10-on-indexes~declarations.mjs';

const views = ['members', 'source', 'files', 'documentation', 'uses'];
const packages = ['@dna-platform/public', '@dna-platform/chemistry'];
const most = 40;

const shown = file => relative(dirname(library), file).split(sep).join('/');
const located = ({ file, line, end }) => `${shown(file)}:${line}-${end}`;
const bare = name => name.replace(/^\$/u, '').toLowerCase();
const same = (one, other) => bare(one) === bare(other);
const isCode = ({ name }) => /^(?:code|theme)\.tsx$/u.test(name);
const isReadable = ({ name }) => /\.(?:tsx?|mjs)$/u.test(name);
const lines = file => readFileSync(file, 'utf8').split(/\r?\n/u);

const catalogue = books();
const chapters = catalogue.flatMap(chaptersIn);
const read = new Map();
const declarations = file => {
    if (!read.has(file)) read.set(file, readDeclarations(file));
    return read.get(file);
};

const inPackage = name => packageFiles(name).map(file => ({ file, path: [name] }));
const sources = () => {
    const beside = chapters.flatMap(({ path, resources }) => resources.filter(isReadable).map(resource => ({ ...resource, path })));
    return [
        ...beside.filter(isCode),
        ...packages.flatMap(inPackage),
        ...beside.filter(resource => !isCode(resource)),
    ];
};
const search = (pattern, among = sources()) => among.filter(({ file }) => pattern.test(readFileSync(file, 'utf8')))
    .flatMap(({ file, path }) => declarations(file).map(declaration => ({ ...declaration, path })));
const declared = (word, among) => search(new RegExp(`\\b(?:class|interface|type|function|const) \\$?${bare(word)}\\b`, 'iu'), among).filter(({ name }) => same(name, word));
const withMember = word => search(new RegExp(`^ {4}(?:\\w+ )*\\$?${bare(word)}\\b`, 'imu')).flatMap(declaration => membersNamed(declaration, word));
const membersNamed = ({ members, file, path, name }, word) => members.filter(member => member.name === word).map(member => ({ ...member, kind: 'member', file, path: [...path, name] }));

const defined = ({ resources, path }, word) => resources.filter(isCode).flatMap(({ file }) => declarations(file)).filter(({ name, kind }) => kind === 'class' && same(name, word)).map(declaration => ({ ...declaration, path }));
const exactly = (found, word) => [({ kind }) => kind === 'class', ({ name }) => name === word, () => true].map(test => found.filter(test)).find(({ length }) => length > 0) ?? [];

const baseFor = ({ base: { name, from }, file, kind, path }) => {
    const beside = from === undefined ? file : from.startsWith('.') && from.endsWith('.tsx') ? join(dirname(file), from) : undefined;
    const given = beside === undefined ? declared(name, inPackage(packages.includes(from) ? from : path[0])) : declarations(beside).map(declaration => ({ ...declaration, path }));
    return given.find(one => one.name === name && one.kind === kind);
};

const find = path => {
    const segments = path.split(/\s+\/\s+/u);
    const above = segments.slice(0, -1);
    const last = segments.at(-1);
    const under = names => above.reduce((from, segment) => from === -1 ? -1 : names.findIndex((name, at) => at >= from && same(name, segment)) + 1 || -1, 0) !== -1;
    const within = chapters.filter(({ path, title }) => under([...path, title]));

    const book = above.length > 0 ? [] : catalogue.filter(({ name, folder }) => same(name, last) || basename(folder) === last);
    if (book.length > 0) return book.map(found => ({ ...found, kind: 'book' }));
    const chapter = chapters.filter(({ path, title }) => (same(title, last) || same(path.at(-1), last)) && under(path.slice(0, -1)));
    if (chapter.length > 0) return chapter.map(found => ({ ...found, kind: 'chapter' }));
    const resource = within.flatMap(({ path, resources }) => resources.filter(({ name, file }) => name === last || basename(file) === last).map(found => ({ ...found, kind: 'resource', path })));
    if (resource.length > 0) return resource;

    const [word, member] = last.split('.');
    const indexed = within.filter(({ names }) => names.some(({ name }) => same(name, word))).flatMap(chapter => defined(chapter, word));
    const found = indexed.length > 0 ? indexed : exactly(declared(word).filter(({ path }) => under(path)), word);
    if (member !== undefined) return found.flatMap(declaration => membersNamed(declaration, member));
    return found.length > 0 ? found : withMember(word).filter(({ path }) => under(path));
};

const printSource = ({ file, line, end }) => console.log(lines(file).slice(line - 1, end).join('\n'));

const printEntry = ({ name, file, names, entries }, indent) => {
    const number = file === undefined ? undefined : /^o?[\d.]+(?=-)/u.exec(basename(file))?.[0];
    const words = names.map(({ name }) => name).join(', ');
    if (name !== '') console.log(`${'  '.repeat(indent)}${number === undefined ? '' : `${number} `}${name}${words === '' ? '' : `: ${words}`}`);
    for (const entry of entries) printEntry(entry, name === '' ? indent : indent + 1);
};

const printText = element => {
    const kind = tag(element);
    const text = () => plain(element.getText().replace(/<(?:Subtitle|Example)>[\s\S]*?<\/(?:Subtitle|Example)>/gu, '').replace(/<[^>]+>/gu, ' ')).replace(/ ([.,:;])/gu, '$1');
    if (kind === 'Title' || kind === 'Heading') console.log(`\n${text()}`);
    else if (kind === 'Paragraph') console.log(text());
    else for (const inner of elements(element)) printText(inner);
};

const printDocumentation = ({ file, resources }) => {
    console.log(shown(file));
    printText(root(file));
    for (const { file } of resources.filter(({ name }) => name === 'specification.md')) console.log(`\n${shown(file)}\n${readFileSync(file, 'utf8').trim()}`);
};

const printDeclarations = file => {
    for (const { line, end, kind, name, base } of declarations(file).filter(({ signature }) => !/^\w+ = \$\(/u.test(signature))) console.log(`    ${line}-${end} ${kind} ${name}${base === undefined ? '' : ` extends ${base.name}`}`);
};

const printBases = declaration => {
    for (let now = declaration; now.base !== undefined;) {
        const base = baseFor(now);
        if (base === undefined) return console.log(`extends ${now.base.name}`);
        console.log(`extends ${base.name}, ${located(base)}: ${[...new Set(base.members.map(({ name }) => name))].join(', ')}`);
        now = base;
    }
};

const printUses = ({ name, file }) => {
    const word = new RegExp(`(?<![\\w$])\\$?${name.replace(/^\$/u, '')}(?!\\w)`, 'u');
    const files = new Set([...chapters.map(({ file }) => file).filter(file => basename(file) !== '.table.tsx'), ...sources().map(({ file }) => file)]);
    const uses = [...files].filter(one => one !== file).flatMap(file => lines(file).flatMap((text, at) => word.test(text) ? [`  ${shown(file)}:${at + 1}  ${text.trim().slice(0, 120)}`] : []));
    console.log([...uses.slice(0, most), ...uses.length > most ? [`  and ${uses.length - most} more`] : []].join('\n'));
};

const printBook = ({ name, folder, entries }) => {
    console.log(`${name}, ${shown(folder)}`);
    for (const entry of entries) printEntry(entry, 1);
};

const printFiles = chapters => {
    for (const { file, resources } of chapters) for (const path of [file, ...resources.map(({ file }) => file)]) console.log(shown(path));
};

const printChapter = ({ file, path, resources }, view) => {
    console.log(`${path.join(' / ')}\n  ${shown(file)}`);
    for (const resource of resources) {
        console.log(`  ${shown(resource.file)}`);
        if (isReadable(resource) && !/tests\.\w+$/u.test(resource.name)) printDeclarations(resource.file);
    }
};

const printDeclaration = (found, view) => {
    console.log(`${[...found.path, found.name].join(' / ')}\n${located(found)}`);
    if (view === 'files') return;
    if (view === 'uses') return printUses(found);
    if (view === 'source' || found.kind === 'member' && view === 'members') return printSource(found);
    if (view === 'documentation') {
        const specification = declarations(found.file).find(({ name }) => name === `${found.name.replace(/^\$/u, '')}Specification`);
        for (const { promise } of specification?.members ?? []) if (promise !== undefined) console.log(`  ${promise}`);
        for (const chapter of chapters.filter(({ path }) => path.join() === found.path.join())) printDocumentation(chapter);
        return;
    }
    console.log(`${found.kind} ${found.signature ?? found.name}`);
    for (const { line, signature, promise } of found.members) console.log(`  ${line} ${signature}${promise === undefined ? '' : `  (${promise})`}`);
    printBases(found);
};

const print = (found, view) => {
    if (found.kind === 'book') return view === 'files' ? printFiles(chaptersIn(found)) : printBook(found);
    if (found.kind === 'chapter') return view === 'files' ? printFiles([found]) : view === 'documentation' ? printDocumentation(found) : view === 'source' ? console.log(readFileSync(found.file, 'utf8')) : printChapter(found);
    if (found.kind !== 'resource') return printDeclaration(found, view);
    console.log(`${[...found.path, found.name].join(' / ')}\n${shown(found.file)}`);
    if (view === 'source') console.log(readFileSync(found.file, 'utf8'));
    else if (view !== 'files' && isReadable(found)) printDeclarations(found.file);
};

const paths = process.argv.slice(2);
const view = views.includes(paths.at(-1)) ? paths.pop() : 'members';
if (paths.length === 0) {
    console.log(`lookup.mjs "<book / chapter / class.member>" ... [${views.join(' | ')}]`);
    for (const { name, folder } of catalogue) console.log(`  ${name}, ${shown(folder)}`);
}
for (const path of paths) {
    const found = find(path);
    if (found.length === 0) {
        console.log(`nothing in the library is named ${path}`);
        process.exitCode = 1;
    }
    for (const one of found) print(one, view);
}
