import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { library } from './2.4.10-on-indexes~contents.mjs';

const lookup = (...words: string[]): string => spawnSync(process.execPath, [join(library, 'reference', '2.4.10-on-indexes~lookup.mjs'), ...words], { encoding: 'utf8' }).stdout;

describe('a lookup', () => {
    it('finds the file of a class from its name [see: lookup.mjs:search]', () => {
        assert.match(lookup('Index'), /reference\/2\.4\.10-on-indexes~code\.tsx:\d+-\d+\nclass \$Index/u);
    });

    it('finds the same class from its path [see: lookup.mjs:search]', () => {
        assert.equal(lookup('On Manuals / On Indexes / Index'), lookup('Index'));
    });

    it('prints the code of a member [see: lookup.mjs:printSource]', () => {
        assert.match(lookup('Index.names'), /get names\(\): \$Content\[\]/u);
    });

    it('finds words in every file, with the class that has them and the number of files that it read [see: On Indexes]', () => {
        assert.match(lookup('EditorMode', 'text'), /^EditorMode: \d+ in \d+ of \d+ files\n(?:.*\n)*Public Reference Manual \/ On Books \/ \$Book\n\s+library\/reference\/2-on-books~code\.tsx:\d+/u);
    });

    it('says that no file has the words, with the number of files that it read [see: lookup.mjs:printText]', () => {
        const words = 'zq'.repeat(4);
        assert.match(lookup(words, 'text'), new RegExp(`^${words}: 0 in 0 of \\d{3,} files`, 'u'));
    });

    it('gives a book with the number, the name and the subtitle of each chapter [see: lookup.mjs:printBook]', () => {
        assert.match(lookup('reference'), /1\.1 On Contents, \S.*\n(?:.*\n)*\s+2\.4\.8 On Tests, \S/u);
    });

    it('finds a file beside a chapter [see: contents.mjs:filesBeside]', () => {
        assert.match(lookup('On Indexes / code.tsx'), /reference\/2\.4\.10-on-indexes~code\.tsx\n.*class \$Index extends \$Parenthetical/u);
    });

    it('gives the tests of a chapter, each with its line [see: declarations.mjs:readTests]', () => {
        assert.match(lookup('On Indexes', 'tests'), /unit, \d+: library\/reference\/2\.4\.10-on-indexes~unit-tests\.ts\n(?:.*\n)*\s+\d+ finds the file of a class from its name/u);
    });

    it('gives a test that a loop makes, with the value as it is written [see: declarations.mjs:textOf]', () => {
        assert.match(lookup('On Editors', 'tests'), /\n\s+16 \S.*\$\{/u);
    });

    it('gives the same tests for a class that the chapter defines [see: lookup.mjs:printTests]', () => {
        assert.match(lookup('Index', 'tests'), /2\.4\.10-on-indexes~unit-tests\.ts\n/u);
    });

    it('gives the assurances of a chapter with its tests [see: lookup.mjs:isAssurances]', () => {
        assert.match(lookup('On Section Catalogues', 'tests'), /assurances, \d+: library\/reference\/2\.4\.9-on-section-catalogues~assurances\.md\n\s+\d+ The row resources looks like the rows above it\n\s+see ContentCatalogue/u);
    });

    it('gives the line of a word inside a class [see: lookup.mjs:printPlace]', () => {
        assert.match(lookup('Index:entries'), /^Index:entries {2}library\/reference\/2\.4\.10-on-indexes~code\.tsx:\d+-\d+\n/u);
        assert.match(lookup('Index:flatMap'), /^Index:flatMap {2}library\/reference\/2\.4\.10-on-indexes~code\.tsx:\d+\n/u);
    });

    it('takes the references of a test as a report prints them, and prints the code of each [see: lookup.mjs:printPlace]', () => {
        const printed = lookup('[see: Index:names, Index:flatMap]');
        assert.match(printed, /^Index:names {2}\S+:\d+-\d+\n\s+get names\(\): \$Content\[\]/u);
        assert.match(printed, /\nIndex:flatMap {2}\S+:\d+\n\s+\S.*flatMap/u);
    });

    it('gives the lines that use a class in the code, and no line that only has its name as a word [see: declarations.mjs:readUses]', () => {
        const uses = lookup('Index', 'uses').split('\n').slice(1).filter(line => /:\d+ /u.test(line));
        assert.ok(uses.length > 0);
        for (const line of uses) assert.match(line, /\$?\bIndex\b/u);
        assert.ok(!uses.some(line => line.includes('$[[')), uses.join('\n'));
    });

    it('gives the chapters that a chapter refers to, and those that refer to it [see: lookup.mjs:printReferences]', () => {
        const [to, from] = lookup('On Code Abstractions', 'references').split('is referred to in');
        assert.match(to, /refers to: \d+\n(?:.*\n)*?.*On Abstractions  /u);
        assert.match(from, /2\.3\.3-on-abstractions\.tsx:\d+/u);
    });

    it('reports a name that no book has [see: lookup.mjs:find]', () => {
        assert.match(lookup('Nowhere'), /nothing in the library is named Nowhere/u);
    });
});
