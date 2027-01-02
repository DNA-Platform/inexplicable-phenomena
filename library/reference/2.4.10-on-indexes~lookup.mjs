import { readFileSync } from 'node:fs';
import { basename, dirname, join, relative, sep } from 'node:path';
import { books, chaptersIn, elements, fileAt, library, plain, references, root, tag } from './2.4.10-on-indexes~contents.mjs';
import { packageFiles, readDeclarations, readTests, readUses } from './2.4.10-on-indexes~declarations.mjs';
import { readAssurances } from './2.4.11-on-assurances~reading.mjs';

const views = ['members', 'source', 'files', 'tests', 'documentation', 'uses', 'references', 'text'];
const packages = ['@dna-platform/public', '@dna-platform/chemistry'];
const most = 40;

const shown = file => relative(dirname(library), file).split(sep).join('/');
const located = ({ file, line, end }) => `${shown(file)}:${line}-${end}`;
const bare = name => name.replace(/^\$/u, '').toLowerCase();
const same = (one, other) => bare(one) === bare(other);
const isCode = ({ name }) => /^(?:code|theme)\.tsx$/u.test(name);
const isTests = ({ name }) => /(?:^|-)tests\.(?:ts|mjs)$/u.test(name);
const isAssurances = ({ name }) => /^assurances\.md$/u.test(name);
const isReadable = ({ name }) => /\.(?:tsx?|mjs)$/u.test(name);
const isWords = /\.(?:tsx?|mjs|md|txt|json|html|css)$/u;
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

const subtitle = file => {
    const [, words = ''] = /<Subtitle>([\s\S]*?)<\/Subtitle>/u.exec(readFileSync(file, 'utf8')) ?? [];
    return plain(words.replace(/<[^>]+>/gu, ' '));
};

const printEntry = ({ name, file, names, entries }, indent) => {
    const number = file === undefined ? undefined : /^o?[\d.]+(?=-)/u.exec(basename(file))?.[0];
    const words = names.map(({ name }) => name).join(', ');
    const more = file === undefined ? '' : subtitle(file);
    if (name !== '') console.log(`${'  '.repeat(indent)}${number === undefined ? '' : `${number} `}${name}${more === '' ? '' : `, ${more}`}${words === '' ? '' : `: ${words}`}`);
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
    const word = name.replace(/^\$/u, '');
    const isOther = other => declarations(other).some(one => one.kind !== 'const' && one.name === name);
    const files = new Set([...chapters.map(({ file }) => file).filter(file => basename(file) !== '.table.tsx'), ...sources().map(({ file }) => file)]);
    const named = [...files].filter(one => one !== file && readFileSync(one, 'utf8').includes(word) && !isOther(one));
    const uses = named.flatMap(file => readUses(file, word).map(line => `  ${shown(file)}:${line}  ${lines(file)[line - 1].trim().slice(0, 120)}`));
    console.log([...uses.slice(0, most), ...uses.length > most ? [`  and ${uses.length - most} more`] : []].join('\n'));
};

const referring = () => chapters.filter(({ file }) => basename(file) !== '.table.tsx')
    .flatMap(({ file, path }) => references(readFileSync(file, 'utf8')).map(({ address, line }) => ({ file, path, line, to: fileAt(address, dirname(file)) })));
const printReferences = (files, path) => {
    const inside = new Set(files);
    const title = new Map(chapters.map(({ file, path }) => [file, path.join(' / ')]));
    const all = referring().filter(({ file, to }) => to !== undefined && inside.has(file) !== inside.has(to));
    const list = (head, found, name) => {
        console.log(`  ${head}: ${new Set(found.map(name)).size}`);
        for (const one of new Set(found.map(name))) console.log(`    ${one}  ${found.filter(other => name(other) === one).slice(0, 3).map(({ file, line }) => `${shown(file)}:${line}`).join(', ')}`);
    };
    console.log(path.join(' / '));
    list('refers to', all.filter(({ file }) => inside.has(file)), ({ to }) => title.get(to) ?? shown(to));
    list('is referred to in', all.filter(({ to }) => inside.has(to)), ({ path }) => path.join(' / '));
};

const printMatches = words => {
    const written = chapters.flatMap(({ file, path, resources }) => [{ file, path }, ...resources.filter(({ name }) => isWords.test(name)).map(({ file }) => ({ file, path }))]);
    const all = [...written, ...packages.flatMap(inPackage)];
    const found = all.flatMap(({ file, path }) => lines(file).flatMap((text, at) => text.includes(words) ? [{ file, path, text, line: at + 1 }] : []));
    console.log(`${words}: ${found.length} in ${new Set(found.map(({ file }) => file)).size} of ${all.length} files`);
    if (found.length === 0) process.exitCode = 1;
    let above;
    for (const { file, path, text, line } of found.slice(0, most)) {
        const owner = isReadable({ name: file }) ? declarations(file).find(one => one.line <= line && line <= one.end)?.name : undefined;
        const title = [...path, ...owner === undefined ? [] : [owner]].join(' / ');
        if (title !== above) console.log(title);
        above = title;
        const at = text.indexOf(words);
        console.log(`  ${shown(file)}:${line}  ${text.slice(Math.max(0, at - 60), at + 100).trim()}`);
    }
    if (found.length > most) console.log(`  and ${found.length - most} more`);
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
        if (isReadable(resource) && !isTests(resource)) printDeclarations(resource.file);
    }
};

const within = (found, word) => {
    const named = membersNamed({ members: [], ...found }, word);
    if (named.length > 0) return named.slice(0, 1).map(located);
    const areas = found.kind === 'chapter' ? found.resources.filter(isCode).map(({ file }) => ({ file, line: 1, end: Infinity })) : found.kind === 'resource' ? [{ ...found, line: 1, end: Infinity }] : found.line === undefined ? [] : [found];
    return areas.flatMap(({ file, line, end }) => lines(file).slice(line - 1, end).flatMap((text, at) => text.includes(word) ? [`${shown(file)}:${line + at}`] : [])).slice(0, 3);
};
const places = new Map();
const placesFor = reference => {
    if (places.has(reference)) return places.get(reference);
    const [owner, word] = reference.split(/:(.*)/su);
    const found = find(owner);
    const at = word === undefined ? found.map(one => one.line === undefined ? shown(one.file) : located(one)) : found.flatMap(one => within(one, word));
    places.set(reference, at);
    return at;
};
const printReference = (reference, indent) => {
    const at = placesFor(reference);
    if (at.length === 0) process.exitCode = 1;
    console.log(`${indent}${reference}  ${at.length === 0 ? 'nothing in the library is named so' : at.join(', ')}`);
};

const printPlace = reference => {
    printReference(reference, '');
    const [owner, word] = reference.split(/:(.*)/su);
    const [member] = find(owner).flatMap(found => membersNamed({ members: [], ...found }, word));
    if (member !== undefined) return printSource(member);
    for (const place of placesFor(reference)) {
        const [, file, line] = /^(.*):(\d+)$/u.exec(place) ?? [];
        if (line !== undefined) console.log(`  ${lines(join(dirname(library), file))[Number(line) - 1].trim().slice(0, 200)}`);
    }
};

const printTests = resources => {
    for (const resource of resources.filter(one => isTests(one) || isAssurances(one))) {
        const { name, file } = resource;
        const tests = isAssurances(resource) ? readAssurances(file) : readTests(file);
        console.log(`  ${isAssurances(resource) ? 'assurances' : /^unit-/u.test(name) ? 'unit' : 'views'}, ${tests.length}: ${shown(file)}`);
        for (const { line, name, see } of tests) {
            console.log(`    ${line} ${name}`);
            for (const reference of see) printReference(reference, '        see ');
        }
    }
};

const printDeclaration = (found, view) => {
    console.log(`${[...found.path, found.name].join(' / ')}\n${located(found)}`);
    if (view === 'files') return;
    if (view === 'tests') return chapters.filter(({ path }) => path.join() === found.path.join()).forEach(({ resources }) => printTests(resources));
    if (view === 'uses') return printUses(found);
    if (view === 'references') return printReferences(chapters.filter(({ path }) => path.join() === found.path.join()).map(({ file }) => file), found.path);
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
    if (view === 'tests' && found.kind !== 'class' && found.kind !== 'member') {
        const held = found.kind === 'book' ? chaptersIn(found).flatMap(({ resources }) => resources) : found.resources ?? [found];
        console.log([...found.path ?? [], ...found.kind === 'chapter' ? [] : [found.name]].join(' / '));
        return printTests(held);
    }
    if (view === 'references' && found.kind !== 'class' && found.kind !== 'member') return printReferences(found.kind === 'book' ? chaptersIn(found).map(({ file }) => file) : chapters.filter(({ path }) => path.join() === found.path.join()).map(({ file }) => file), found.path ?? [found.name]);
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
    if (view === 'text') {
        printMatches(path);
        continue;
    }
    if (path.includes(':')) {
        for (const reference of path.replace(/^\[?see:|\]$/gu, '').split(',')) printPlace(reference.trim());
        continue;
    }
    const found = find(path);
    if (found.length === 0) {
        console.log(`nothing in the library is named ${path}`);
        process.exitCode = 1;
    }
    for (const one of found) print(one, view);
}
