import { describe, expect, it } from 'vitest';
import { compilation } from './compilation';

// A compilation folder is a folder of the library, written from the root of the library, and no other folder:
// a bind writes pages to it and removes the pages that it no longer renders, so with a folder outside the
// library or inside a binding, the binder would remove files that it does not own.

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
