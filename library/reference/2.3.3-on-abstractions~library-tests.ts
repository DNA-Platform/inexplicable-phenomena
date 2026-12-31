import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { parsePlates } from './2.3.3-on-abstractions~code.tsx';

const library = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const compiled = join(library, '.public', '.public');
const skipped = new Set(['node_modules', '.git', '.binding', 'package', '.lib']);
const named = (file: string): string => relative(library, file).split(sep).join('/');

const files: string[] = [];
const walk = (folder: string): void => {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
        const at = join(folder, entry.name);
        if (entry.isDirectory()) {
            if (!skipped.has(entry.name) && at !== compiled) walk(at);
        } else if (entry.name.endsWith('~abstraction.txt')) files.push(at);
    }
};
walk(library);

const chapterOf = (file: string): string => join(dirname(file), `${basename(file).slice(0, basename(file).indexOf('~'))}.tsx`);

const said = (element: ts.JsxOpeningElement | ts.JsxSelfClosingElement, attribute: string): string | undefined => {
    const found = element.attributes.properties.find(one => ts.isJsxAttribute(one) && one.name.getText() === attribute);
    return found !== undefined && ts.isJsxAttribute(found) && found.initializer !== undefined && ts.isStringLiteral(found.initializer) ? found.initializer.text : undefined;
};

const drawingsIn = (chapter: string): string[] => {
    const source = ts.createSourceFile(chapter, readFileSync(chapter, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const names: string[] = [];
    const visit = (node: ts.Node): void => {
        if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && node.tagName.getText() === 'Diagram' && (said(node, 'identifier') ?? 'abstraction') === 'abstraction') {
            names.push(said(node, 'name') ?? '');
        }
        ts.forEachChild(node, visit);
    };
    visit(source);
    return names;
};

describe('every abstraction in the library is drawn in its chapter', () => {
    it('finds the files of abstractions', () => {
        assert.notEqual(files.length, 0);
    });

    it('has a chapter beside every file of abstractions', () => {
        assert.deepEqual(files.filter(file => !existsSync(chapterOf(file))).map(named), []);
    });

    it('draws every named abstraction as a figure in its chapter', () => {
        const undrawn = files.filter(file => existsSync(chapterOf(file))).flatMap(file => {
            const drawn = drawingsIn(chapterOf(file));
            return parsePlates(readFileSync(file, 'utf8'))
                .filter(plate => plate.name !== '' && !drawn.includes(plate.name))
                .map(plate => `${named(file)} [ ${plate.name} ]`);
        });
        assert.deepEqual(undrawn, []);
    });

    it('says click, tap, on or off in an abstraction, and press only as the name of a method', () => {
        const pressed = files.flatMap(file => readFileSync(file, 'utf8').split(/\r?\n/u)
            .map((line, at) => /\bpress(?:es|ed|ing)?\b(?!\()/iu.test(line) ? `${named(file)}:${at + 1}` : '')
            .filter(place => place !== ''));
        assert.deepEqual(pressed, []);
    });
});
