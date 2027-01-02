import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createRequire, enableCompileCache } from 'node:module';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

enableCompileCache();
const ts = createRequire(import.meta.url)('typescript');

export const library = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const depth = 3;
const excluded = new Set(['node_modules', 'package', 'assets', '.binding', '.lib', '.git']);
const special = new Map([['synopsis', '.synopsis.tsx'], ['table-of-contents', '.table.tsx']]);
const languages = new Map([['.tsx', ts.ScriptKind.TSX], ['.ts', ts.ScriptKind.TS], ['.mjs', ts.ScriptKind.JS]]);

const folders = new Map();
const list = folder => {
    if (!folders.has(folder)) folders.set(folder, readdirSync(folder));
    return folders.get(folder);
};

export const parse = file => ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, languages.get(file.slice(file.lastIndexOf('.'))));

export const links = text => [...text.matchAll(/\[\[ (.+?) \]\](?:\( (.+?) \))?/gu)].map(([, name, address = name]) => ({ name: name.replace(/^\.\//u, ''), address }));

export const references = text => [...text.matchAll(/\$\[\[ (.+?) \]\](?:\( (.+?) \))?/gu)].map(({ 1: name, 2: address = name, index }) => ({ address, line: text.slice(0, index).split('\n').length }));

export const plain = text => text.replace(/[$*]*\[\[ (.+?) \]\](?:\( .+? \))?/gu, (_, name) => name.replace(/^\.\//u, '')).replace(/\{'(.+?)'\}/gu, '$1').replace(/\s+/gu, ' ').trim();

export const tag = node => ts.isJsxElement(node) ? node.openingElement.tagName.text : ts.isJsxSelfClosingElement(node) ? node.tagName.text : undefined;

export const elements = node => ts.isJsxElement(node) ? node.children.filter(child => tag(child) !== undefined) : [];

export const root = file => {
    const find = node => tag(node) === undefined ? ts.forEachChild(node, find) : node;
    return find(parse(file));
};

const slug = name => name.toLowerCase().replace(/['’]/gu, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/gu, '');

const chapterFile = (folder, name) => {
    const named = slug(name);
    const file = special.get(named) ?? list(folder).find(file => !file.includes('~') && /^o?[\d.]+-(.+)\.tsx$/u.exec(file)?.[1] === named);
    return file === undefined ? undefined : join(folder, file);
};

const bookFolders = () => {
    const walk = (folder, level) => [
        ...list(folder).includes('.table.tsx') ? [folder] : [],
        ...level === depth ? [] : readdirSync(folder, { withFileTypes: true })
            .filter(entry => entry.isDirectory() && !excluded.has(entry.name) && !(entry.name === '.public' && basename(folder) === '.public'))
            .flatMap(entry => walk(join(folder, entry.name), level + 1)),
    ];
    return walk(library, 0);
};

const shelf = new Map();
for (const folder of bookFolders()) {
    const title = elements(root(join(folder, '.cover.tsx'))).find(element => tag(element) === 'Title');
    shelf.set(links(title.getText())[0].address, folder);
}

export const fileAt = (address, folder) => {
    const [book, chapter] = address.split(/\s*\/\s*/u);
    if (book === '.') return chapterFile(folder, chapter);
    const at = shelf.get(book);
    return at === undefined ? undefined : chapter === undefined ? join(at, '.cover.tsx') : chapterFile(at, chapter);
};

const readEntry = ({ name, address }, folder) => ({ name, address, file: fileAt(address, folder), names: [], resources: [], entries: [] });

const readIndex = (element, folder) => {
    const read = { names: [], resources: [] };
    for (const { name, address } of links(element.getText())) {
        const chapter = fileAt(address, folder);
        if (name.includes('.')) read.resources.push({ name, address, file: chapter?.replace(/\.tsx$/u, `~${name}`) });
        else read.names.push({ name, address, file: chapter });
    }
    return read;
};

const readSection = (section, folder) => {
    const entries = [];
    let heading;
    for (const element of elements(section)) {
        const kind = tag(element);
        if (kind === 'Section') entries.push(readSection(element, folder));
        else if (kind === 'Heading' || kind === 'Fold') {
            const [named] = links(element.getText());
            heading = named === undefined
                ? { name: plain(element.getText().replace(/<[^>]+>/gu, '')), names: [], resources: [] }
                : readEntry(named, folder);
        } else if (elements(element).some(child => tag(child) === 'Index')) {
            const entry = entries.at(-1) ?? heading;
            const { names, resources } = readIndex(element, folder);
            entry.names.push(...names);
            entry.resources.push(...resources);
        } else if (kind === 'Paragraph') entries.push(...links(element.getText()).map(named => readEntry(named, folder)));
    }
    return { ...heading ?? { name: '', names: [], resources: [] }, entries };
};

export const books = () => [...shelf].map(([name, folder]) => ({
    name, folder,
    entries: elements(root(join(folder, '.table.tsx'))).filter(element => tag(element) === 'Section').map(section => readSection(section, folder)),
}));

export const chaptersIn = book => {
    const chapters = new Map();
    const collect = (entry, above) => {
        const { name, address = '', file, names, resources } = entry;
        const title = address.replace(/^\.\//u, '');
        const path = name === '' ? above : [...above, name];
        if (file !== undefined && dirname(file) === book.folder) {
            const before = chapters.get(file);
            chapters.set(file, {
                file, title: title, path: before === undefined || name === title ? path : before.path,
                names: [...before?.names ?? [], ...names], resources: [...before?.resources ?? [], ...resources],
            });
        }
        for (const inner of entry.entries) collect(inner, path);
    };
    for (const entry of book.entries) collect(entry, [book.name]);
    return [...chapters.values()];
};

export const filesBeside = chapter => list(dirname(chapter)).filter(file => file.startsWith(`${basename(chapter, '.tsx')}~`)).map(file => join(dirname(chapter), file));

export const exists = file => file !== undefined && existsSync(file);
