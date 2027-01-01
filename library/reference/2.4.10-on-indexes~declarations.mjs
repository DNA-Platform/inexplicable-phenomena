import { existsSync, readdirSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { library, parse } from './2.4.10-on-indexes~contents.mjs';

const ts = createRequire(import.meta.url)('typescript');
const longest = 140;

const short = text => {
    const line = text.replace(/`[\s\S]*`/gu, '`…`').replace(/\s+/gu, ' ').trim();
    return line.length > longest ? `${line.slice(0, longest - 1)}…` : line;
};

const isPrinted = modifier => modifier.kind !== ts.SyntaxKind.ExportKeyword && modifier.kind !== ts.SyntaxKind.Decorator;

const signature = (node, source) => {
    const modifiers = ts.canHaveModifiers(node) ? (ts.getModifiers(node) ?? []).filter(isPrinted).map(modifier => modifier.getText(source)) : [];
    const kind = ts.isGetAccessor(node) ? ['get'] : ts.isSetAccessor(node) ? ['set'] : [];
    const start = (node.name ?? node).getStart(source);
    const end = node.body?.getStart(source) ?? node.getEnd();
    return [...modifiers, ...kind, short(source.text.slice(start, end)).replace(/;$/u, '')].join(' ');
};

const place = (node, source) => ({
    line: source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1,
    end: source.getLineAndCharacterOfPosition(node.getEnd()).line + 1,
});

const promise = (node, source) => {
    const decorators = ts.canHaveDecorators(node) ? ts.getDecorators(node) ?? [] : [];
    const call = decorators.map(({ expression }) => expression).find(expression => ts.isCallExpression(expression) && expression.expression.getText(source) === 'specify');
    return call?.arguments[0]?.text;
};

const extended = (node, source) => node.heritageClauses?.find(({ token }) => token === ts.SyntaxKind.ExtendsKeyword)?.types[0]?.expression.getText(source);

const readImports = source => new Map(source.statements.filter(ts.isImportDeclaration).flatMap(({ importClause, moduleSpecifier }) => {
    const named = importClause?.namedBindings;
    return named !== undefined && ts.isNamedImports(named)
        ? named.elements.map(({ name, propertyName }) => [name.text, { name: (propertyName ?? name).text, from: moduleSpecifier.text }]) : [];
}));

export const readDeclarations = file => {
    const source = parse(file);
    const imports = readImports(source);
    const member = node => ({ name: node.name?.getText(source) ?? 'constructor', signature: signature(node, source), promise: promise(node, source), ...place(node, source) });
    return source.statements.flatMap(node => {
        const at = { file, ...place(node, source) };
        if (ts.isClassDeclaration(node) || ts.isInterfaceDeclaration(node)) {
            const base = extended(node, source);
            return [{
                ...at, kind: ts.isClassDeclaration(node) ? 'class' : 'interface', name: node.name.text,
                base: base === undefined ? undefined : imports.get(base) ?? { name: base },
                members: node.members.filter(one => !ts.isSemicolonClassElement(one)).map(member),
            }];
        }
        if (ts.isFunctionDeclaration(node) || ts.isTypeAliasDeclaration(node))
            return [{ ...at, kind: ts.isFunctionDeclaration(node) ? 'function' : 'type', name: node.name.text, signature: signature(node, source), members: [] }];
        if (ts.isVariableStatement(node))
            return node.declarationList.declarations.map(one => ({ ...at, kind: 'constant', name: one.name.getText(source), signature: signature(one, source), members: [] }));
        return [];
    });
};

const sources = folder => readdirSync(folder, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? sources(join(folder, entry.name)) : /\.tsx?$/u.test(entry.name) && entry.name !== 'index.ts' ? [join(folder, entry.name)] : []);

export const packageFiles = name => {
    for (let folder = library; folder !== dirname(folder); folder = dirname(folder)) {
        const found = join(folder, 'node_modules', name);
        if (existsSync(found)) return existsSync(join(found, 'src')) ? sources(join(realpathSync(found), 'src')) : [];
    }
    return [];
};
