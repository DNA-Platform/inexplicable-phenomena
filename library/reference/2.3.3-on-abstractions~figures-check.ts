import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { parsePlates } from './2.3.3-on-abstractions~code.tsx';

const chapterBeside = (folder: string, file: string): string => join(folder, `${file.slice(0, file.indexOf('~'))}.tsx`);

const attribute = (element: ts.JsxOpeningElement | ts.JsxSelfClosingElement, name: string): string | undefined => {
    const found = element.attributes.properties.find(property => ts.isJsxAttribute(property) && property.name.getText() === name);
    return found !== undefined && ts.isJsxAttribute(found) && found.initializer !== undefined && ts.isStringLiteral(found.initializer) ? found.initializer.text : undefined;
};

const figuresIn = (chapter: string): string[] => {
    const source = ts.createSourceFile(chapter, readFileSync(chapter, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const names: string[] = [];
    const visit = (node: ts.Node): void => {
        if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && node.tagName.getText() === 'Diagram' && (attribute(node, 'identifier') ?? 'abstraction') === 'abstraction') {
            names.push(attribute(node, 'name') ?? '');
        }
        ts.forEachChild(node, visit);
    };
    visit(source);
    return names;
};

export const checkFigures = (address: string): void => {
    const folder = dirname(fileURLToPath(address));
    const files = readdirSync(folder).filter(file => file.endsWith('~abstraction.txt'));

    describe(`the abstractions of ${basename(folder)}`, () => {
        it('are beside a chapter', () => {
            assert.notEqual(files.length, 0);
            assert.deepEqual(files.filter(file => !existsSync(chapterBeside(folder, file))), []);
        });

        it('are each a figure of that chapter', () => {
            const missing = files.flatMap(file => {
                const figures = figuresIn(chapterBeside(folder, file));
                return parsePlates(readFileSync(join(folder, file), 'utf8'))
                    .filter(plate => plate.name !== '' && !figures.includes(plate.name))
                    .map(plate => `${file} [ ${plate.name} ]`);
            });
            assert.deepEqual(missing, []);
        });

        it('have click, tap, on or off for an action of a reader, and press only as the name of a method', () => {
            const pressed = files.flatMap(file => readFileSync(join(folder, file), 'utf8').split(/\r?\n/u)
                .map((line, at) => /\bpress(?:es|ed|ing)?\b(?!\()/iu.test(line) ? `${file}:${at + 1}` : '')
                .filter(place => place !== ''));
            assert.deepEqual(pressed, []);
        });
    });
};
