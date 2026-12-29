import ts from 'typescript';

// Parses the source of a file with the TypeScript parser, once, for every pass that reads the
// notation. The parser locates the text of the file: JSX text, a string literal, and a template
// with no substitution. No other part of a file is read: not a comment, not the path of an import,
// not the name of a tag. The scanner and the transform both use these runs, so the two cannot read
// different text. Reading TSX with the Compiler API (.lib/the-catalogue-and-the-specification/10)
// has the measurements that explain why the parser locates the runs and a regex reads within a run,
// and why an edit is a splice by position.
//
// `catalogue/source.ts` is a proxy name. Doug has not approved it.

// A run is the raw slice, so every offset in it is an offset into the file. The kind of the run decides
// whether its reader applies the rule of JSX or reads it as written.
// A run of prose also has the element that contains it, by the name of the tag and the start of the element,
// so that a pass can find the runs that are the text of one heading. The structure claims the id of a
// heading as it claims the id of a title. Sprint 118, D5.
export type Run = { kind: 'prose' | 'string'; from: number; to: number; text: string; element?: string; within?: number };

// Every element, by its start: the name of its tag, the start of its parent element, and the names of its
// child elements, including a self-closing element, so that a pass can find the elements around a heading.
// Sprint 118, U4.
export type Element = { name: string; parent?: number; children: string[] };

// The imports of a file, by their specifiers as written. A specifier is never read for the notation, but
// it is read for use: a file beside a chapter that the chapter imports is a tool that the chapter runs, so
// the file is used. Each imported name is also mapped to its module, so that a pass can find the module
// that defines an element.
export type Source = { runs: Run[]; imports: string[]; imported: Map<string, string>; elements: Map<number, Element>; line: (at: number) => number };

export const source = (file: string, code: string): Source => {
    const parsed = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, false, ts.ScriptKind.TSX);
    const runs: Run[] = [];
    const imports: string[] = [];
    const imported = new Map<string, string>();
    const elements = new Map<number, Element>();
    const standing: { at: number; element: Element }[] = [];
    const visit = (node: ts.Node): void => {
        if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
            const name = (ts.isJsxElement(node) ? node.openingElement : node).tagName.getText(parsed);
            const at = node.getStart(parsed);
            const within = standing[standing.length - 1];
            const element: Element = { name, ...(within === undefined ? {} : { parent: within.at }), children: [] };
            if (within !== undefined) within.element.children.push(name);
            elements.set(at, element);
            standing.push({ at, element });
            ts.forEachChild(node, visit);
            standing.pop();
            return;
        }
        // An import or an export is code. Its path is a string literal, but the path is never a run.
        if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
            if (node.moduleSpecifier !== undefined && ts.isStringLiteral(node.moduleSpecifier)) {
                imports.push(node.moduleSpecifier.text);
                const bindings = ts.isImportDeclaration(node) ? node.importClause?.namedBindings : undefined;
                if (bindings !== undefined && ts.isNamedImports(bindings))
                    for (const one of bindings.elements) imported.set(one.name.text, node.moduleSpecifier.text);
            }
            return;
        }
        // JSX text that is only whitespace is the indentation between tags and is not a run. It was a
        // third of the text nodes of the test library, measured 2026-09-28.
        if (ts.isJsxText(node)) {
            if (node.containsOnlyTriviaWhiteSpaces) return;
            const from = node.getStart(parsed);
            const within = standing[standing.length - 1];
            runs.push({ kind: 'prose', from, to: node.end, text: code.slice(from, node.end), ...(within === undefined ? {} : { element: within.element.name, within: within.at }) });

            return;
        }
        // A string at any position (a prop, a literal in a helper), without its quotes.
        if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
            const from = node.getStart(parsed) + 1;
            runs.push({ kind: 'string', from, to: node.end - 1, text: code.slice(from, node.end - 1) });

            return;
        }
        ts.forEachChild(node, visit);
    };
    visit(parsed);

    return { runs, imports, imported, elements, line: at => parsed.getLineAndCharacterOfPosition(at).line + 1 };
};
