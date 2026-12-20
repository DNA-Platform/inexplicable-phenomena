import { describe, expect, it } from 'vitest';
import { compilation } from './compilation';

// A COMPILATION FOLDER IS A FOLDER OF THE LIBRARY, written from its root, and nowhere else: a bind
// writes pages and removes the ones it no longer draws there, so a folder outside the library or inside
// a binding would be one the binder empties of things it does not own.

describe('the compilation folder', () => {
    it('is the host when it is not named', () => {
        expect(compilation.check({})).toBeUndefined();
    });

    it('is any folder of the library, written from its root', () => {
        expect(compilation.check({ folder: '.public/.public' })).toBeUndefined();
        expect(compilation.check({ folder: 'site' })).toBeUndefined();
    });

    it('is refused when it is not a folder of the library', () => {
        for (const folder of ['', '/site', 'C:/site', '.public\\.public', '../site', 'a/../site', 'a//site', './site', '.public/.binding/site', '.public/.Binding', '.public/.BINDING/site'])
            expect(compilation.check({ folder }), folder).toBeDefined();
    });
});
