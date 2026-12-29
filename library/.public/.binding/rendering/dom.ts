import { Window } from 'happy-dom';

export const window = new Window({ url: 'http://localhost/' });

// The document reports standards mode, which is correct. Every page that this binder writes starts
// with `<!doctype html>`, so the mode is standards mode. happy-dom does not implement the property
// `compatMode`, so a package that reads it gets `undefined` and assumes quirks mode. KaTeX does that,
// and it warned five times in a build, once for each page: "KaTeX doesn't work in quirks mode. Make
// sure your website has a suitable doctype." The doctype was never missing. The code is a condition
// and not an assignment, so that it does nothing after happy-dom implements the property, and it
// uses `in` because the property is absent from the types of happy-dom.
if (!('compatMode' in window.document))
    Object.defineProperty(window.document, 'compatMode', { value: 'CSS1Compat', configurable: true });

const held = globalThis as unknown as Record<string, unknown>;
const own = window as unknown as Record<string, unknown>;

const define = (key: string, value: unknown): void => {
    try {
        Object.defineProperty(held, key, { value, configurable: true, writable: true, enumerable: true });
    } catch {
        // A global that the runtime does not allow to be redefined keeps the value of the runtime.
    }
};

for (const key of ['window', 'document', 'navigator', 'location', 'history', 'localStorage', 'sessionStorage', 'matchMedia', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'customElements'])
    if (own[key] !== undefined) define(key, typeof own[key] === 'function' ? (own[key] as (...args: unknown[]) => unknown).bind(window) : own[key]);
for (const key of Object.getOwnPropertyNames(window))
    if (/^[A-Z]/.test(key) && held[key] === undefined) define(key, own[key]);

held.IS_REACT_ACT_ENVIRONMENT = true;
process.env.SC_DISABLE_SPEEDY = 'true';
