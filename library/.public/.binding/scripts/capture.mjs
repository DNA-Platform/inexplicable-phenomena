// Capture: the classes of the library, read from the code and written as the model of a design book.
//
//     node library/.public/.binding/scripts/capture.mjs library/design
//
// It takes the folder of a book that the binder knows. It parses the package, the code and the themes of the
// Reference Manual, the code of Public Identity, and each file of the book that ends in ~design.ts, where a
// planned class is declared. It writes the same ~model.json beside every chapter of the book that inserts a model,
// and it writes the glossary of the manual, reference/2.3.4-on-code-abstractions~glossary.tsx. Run it after a
// class changes. Never edit a model by hand.

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Project } from 'ts-morph';

const here = dirname(fileURLToPath(import.meta.url));
const library = resolve(here, '..', '..', '..');

const [given] = process.argv.slice(2);
if (given === undefined) {
    console.log('give the book to capture for, as: library/design');
    process.exit(1);
}
const book = resolve(given);
const route = JSON.parse(readFileSync(resolve(library, '.public/.binding/.places.json'), 'utf8')).table.routes.find(one => resolve(library, one.folder) === book);
if (route === undefined) {
    console.log(`${given} is not a book the binder knows`);
    process.exit(1);
}
const kept = readdirSync(book);

const renamed = {};

const struck = ['$Mode', '$EditorMode', '$FilePage', '$Notes', '$PoppedOut'];

const called = (name, chapter) => renamed[`${chapter}/${name}`] ?? renamed[name];

const sources = [
    { where: 'package', files: '.public/package/src/**/*.tsx' },
    { where: 'manual', files: 'reference/*~code.tsx' },
    { where: 'manual', files: 'reference/*~theme.tsx' },
    { where: 'identity', files: 'identity/.subject/*~code.tsx' },
    ...kept.filter(file => file.endsWith('~design.ts')).map(file => ({ where: 'planned', files: relative(library, resolve(book, file)).replaceAll('\\', '/') })),
];

const chapters = kept.filter(file => file.endsWith('.tsx') && !file.includes('~') && readFileSync(resolve(book, file), 'utf8').includes('identifier="model"')).map(file => file.slice(0, -4));

const titled = file => {
    const named = /^[\d.]+-([a-z-]+)~/u.exec(file.split('/').pop() ?? '');
    return named === null ? '' : named[1].split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
};

const short = (text, most) => text.length > most ? `${text.slice(0, most - 1)}…` : text;

const member = (kind, name, signature, scope, override) => ({ kind, name, signature, scope, ...(override ? { override: true } : {}) });

const overrides = node => node.getModifiers().some(modifier => modifier.getText() === 'override');

const members = declaration => {
    const read = [];
    for (const one of declaration.getConstructors())
        read.push(member('constructor', 'constructor', `constructor(${one.getParameters().map(parameter => parameter.getText()).join(', ')})`, 'public', false));
    for (const one of declaration.getProperties()) {
        const name = one.getName();
        if (name === 'specification' || one.isStatic()) continue;
        const type = one.getTypeNode()?.getText();
        const initializer = one.getInitializer()?.getText();
        const signature = type !== undefined ? `${name}: ${short(type, 60)}` : initializer !== undefined ? `${name} = ${short(initializer.replace(/\s+/gu, ' '), 40)}` : name;
        read.push(member('field', name, signature, one.getScope(), overrides(one)));
    }
    for (const one of declaration.getGetAccessors())
        read.push(member('getter', one.getName(), `get ${one.getName()}(): ${short(one.getReturnTypeNode()?.getText() ?? '', 60)}`, one.getScope(), overrides(one)));
    for (const one of declaration.getSetAccessors())
        read.push(member('setter', one.getName(), `set ${one.getName()}(${one.getParameters().map(parameter => parameter.getText()).join(', ')})`, one.getScope(), overrides(one)));
    for (const one of declaration.getMethods()) {
        if (one.isStatic()) continue;
        const name = one.getName();
        const parameters = one.getParameters().map(parameter => short(parameter.getText().replace(/\s+/gu, ' '), 40)).join(', ');
        const returns = one.getReturnTypeNode()?.getText();
        read.push(member(/^[$][A-Z]/u.test(name) ? 'constructor' : 'method', name, `${name}(${parameters})${returns === undefined ? '' : `: ${short(returns, 40)}`}`, one.getScope(), overrides(one)));
    }
    return read;
};

const clauses = declaration =>
    declaration.getMethods().flatMap(one => {
        const said = one.getDecorator('specify')?.getArguments()[0]?.getText();
        return said === undefined ? [] : [said.slice(1, -1)];
    });

const imported = (file, local) => {
    for (const declaration of file.getImportDeclarations())
        for (const named of declaration.getNamedImports())
            if ((named.getAliasNode()?.getText() ?? named.getName()) === local)
                return { name: named.getName(), from: declaration.getModuleSpecifierValue() };
    return undefined;
};

const placed = (from, where) =>
    from === undefined ? where
        : from === '@dna-platform/public' ? 'package'
            : from === '@dna-platform/chemistry' ? 'chemistry'
                : from.includes('reference/') ? 'manual'
                    : where;

const project = new Project({ skipAddingFilesFromTsConfig: true, skipFileDependencyResolution: true });
const files = [];
for (const source of sources)
    for (const file of project.addSourceFilesAtPaths(resolve(library, source.files).replaceAll('\\', '/')))
        files.push({ where: source.where, file });

const specifications = new Map();
const standing = new Map();
const planned = new Map();

for (const { where, file } of files) {
    const path = relative(library, file.getFilePath()).replaceAll('\\', '/');
    for (const declaration of file.getClasses()) {
        const name = declaration.getName() ?? '';
        if (name.endsWith('Specification')) {
            specifications.set(name, clauses(declaration));
            continue;
        }
        if (!name.startsWith('$')) continue;
        const local = declaration.getExtends()?.getExpression().getText() ?? '';
        const source = imported(file, local);
        const base = source?.name ?? local;
        const basePlace = placed(source?.from, where);
        const specification = declaration.getProperty('specification')?.getInitializer()?.getText().match(/new (\w+)/u)?.[1] ?? `${name.slice(1)}Specification`;
        const entry = { name, base, basePlace, where, file: path, chapter: where === 'package' ? '' : titled(path), members: members(declaration), specification };
        (where === 'planned' ? planned : standing).set(where === 'planned' ? `${where}/${name}` : `${path}/${name}`, entry);
    }
}

const classes = [];
for (const entry of standing.values()) {
    const later = entry.where === 'manual' ? called(entry.name, entry.chapter) : undefined;
    const name = later ?? entry.name;
    const base = entry.basePlace === 'manual' ? called(entry.base, entry.chapter) ?? entry.base : entry.base;
    classes.push({
        id: `${entry.where}/${name}`,
        name,
        base,
        baseId: `${entry.basePlace}/${base}`,
        where: entry.where,
        file: entry.file,
        chapter: entry.chapter,
        standing: struck.includes(entry.name) ? 'struck' : later !== undefined ? 'renamed' : 'built',
        ...(later !== undefined ? { was: entry.name } : {}),
        says: specifications.get(entry.specification) ?? [],
        members: entry.members,
    });
}

const ids = new Set(classes.map(one => one.id));
const chemistry = new Set(classes.filter(one => one.baseId.startsWith("chemistry/")).map(one => one.base));
const found = name => chemistry.has(name) ? `chemistry/${name}` : ids.has(`manual/${name}`) ? `manual/${name}` : ids.has(`package/${name}`) ? `package/${name}` : ids.has(`identity/${name}`) ? `identity/${name}` : `planned/${name}`;

for (const design of planned.values()) {
    const id = found(design.name);
    const baseId = found(design.base);
    const one = classes.find(one => one.id === id);
    if (one === undefined) {
        classes.push({ id, name: design.name, base: design.base, baseId, where: 'planned', file: design.file, chapter: design.chapter, standing: 'planned', says: [], members: design.members.map(one => ({ ...one, planned: true })) });
        continue;
    }
    const own = new Set(one.members.map(one => one.name));
    if (baseId !== one.baseId) Object.assign(one, { plannedBase: design.base, plannedBaseId: baseId });
    one.members.push(...design.members.filter(one => !own.has(one.name)).map(one => ({ ...one, planned: true })));
}

const order = { package: 0, manual: 1, identity: 2, planned: 3 };
classes.sort((one, other) => order[one.where] - order[other.where] || one.file.localeCompare(other.file));

const model = { captured: new Date().toLocaleDateString('en-CA'), classes };
const text = JSON.stringify(model, null, 1);
for (const chapter of chapters) writeFileSync(resolve(book, `${chapter}~model.json`), text);

const byId = new Map(classes.map(one => [one.id, one]));
const typed = one => {
    for (let at = one, steps = 0; at !== undefined && steps < 64; at = byId.get(at.plannedBaseId ?? at.baseId), steps += 1)
        if (at.id === 'package/$Annotation') return true;
    return false;
};
const quoted = text => `'${text.replace(/\\/gu, '\\\\').replace(/'/gu, "\\'")}'`;
const booksOf = { manual: 'Public Reference Manual', package: 'Public Reference Manual', planned: route.name, identity: 'Public Identity' };
const referenceOf = one => {
    const chapter = one.chapter !== '' ? one.chapter : one.where === 'package' ? 'On Public' : '';
    return chapter === '' ? '' : `$[[ ${chapter} ]]( ${booksOf[one.where]} / ${chapter} )`;
};
const drawn = classes.flatMap(one => {
    const later = one.where === 'planned' || one.standing === 'planned' || one.standing === 'renamed';
    const now = one.was === undefined ? [] : [{ one, name: one.was, later: false }];
    return [...now, { one, name: one.name, later }];
});
const entries = drawn.map(({ one, name, later }) => `    { name: ${quoted(name)}, where: ${quoted(one.where)}, chapter: ${quoted(one.chapter)}, typed: ${typed(one)}, planned: ${later}, says: ${quoted(one.says[0] ?? '')}, reference: ${quoted(referenceOf(one))} },`);
writeFileSync(resolve(library, 'reference', '2.3.4-on-code-abstractions~glossary.tsx'),`import type { Entry } from './2.3.3-on-abstractions~code.tsx';\n\nexport const glossary: Entry[] = [\n${entries.join('\n')}\n];\n`);

const counts = Object.fromEntries(Object.keys(order).map(where => [where, classes.filter(one => one.where === where).length]));
console.log(`${classes.length} classes captured into ${chapters.length} chapters:`, counts, `${classes.filter(one => one.standing === 'renamed').length} renamed, ${classes.filter(one => one.standing === 'struck').length} struck, ${classes.filter(one => one.plannedBase !== undefined).length} to be moved`);
