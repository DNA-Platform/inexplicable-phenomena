import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { fileName } from './1.7-on-margins~code.tsx';

const file = ($identifier: string, $type: string): Parameters<typeof fileName>[0] =>
    ({ $identifier, $type }) as unknown as Parameters<typeof fileName>[0];

describe('the name of a file in a place', () => {
    it('is the identifier of the file and its type, with nothing between them', () => {
        assert.equal(fileName(file('regions', '.json')), 'regions.json');
    });

    it('is the identifier alone for a file with no type', () => {
        assert.equal(fileName(file('regions', '')), 'regions');
    });

    it('is different for two files of one identifier', () => {
        assert.notEqual(fileName(file('code', '.tsx')), fileName(file('code', '.ts')));
    });
});
