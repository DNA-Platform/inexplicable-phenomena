import { existsSync, mkdirSync, renameSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import type { Window as HappyWindow } from 'happy-dom';

type Box = { left: number; top: number; width: number; height: number };
type Pseudo = { name: string; arguments: string | null };
type Weight = { priorityWeight: number } | null;
type Match = (this: unknown, scope: Element, element: Element, siblings: Element[], pseudo: Pseudo, ignoreErrors: boolean) => Weight;
type Query = { matches(element: Element, selector: string, options: object): object | null; querySelector(element: Element, selector: string): Element | null };

type HappyDom = {
    Window: typeof HappyWindow;
    SelectorItem: { prototype: { matchPseudoItem: Match } };
    QuerySelector: Query;
    symbols: Record<string, symbol>;
};

const load = createRequire(import.meta.url);
const bundled = (): string => {
    const lib = dirname(load.resolve('happy-dom'));
    const { version } = load(join(lib, '..', 'package.json')) as { version: string };
    const folder = join(tmpdir(), 'the-library-tests');
    const file = join(folder, `happy-dom-${version}.cjs`);
    if (existsSync(file)) return file;
    mkdirSync(folder, { recursive: true });
    const made = join(folder, `happy-dom-${process.pid}.cjs`);
    (load('esbuild') as typeof import('esbuild')).buildSync({
        stdin: {
            contents: "export { Window } from './index.js'; export { default as SelectorItem } from './query-selector/SelectorItem.js'; export { default as QuerySelector } from './query-selector/QuerySelector.js'; export * as symbols from './PropertySymbol.js';",
            resolveDir: lib,
        },
        bundle: true, platform: 'node', format: 'cjs', outfile: made, logLevel: 'error',
    });
    renameSync(made, file);
    return file;
};
const { Window, SelectorItem, QuerySelector, symbols } = load(bundled()) as HappyDom;

export const simulated = new Window({
    url: 'http://localhost/a-book/',
    width: 1540,
    height: 884,
    settings: { errorCapture: 'processLevel' as never, disableJavaScriptFileLoading: true, disableCSSFileLoading: true },
});
export const errors: unknown[] = [];
export const boxes = new Map<string, Box>();
export const pointed: { element?: Element; at?: { node: Node; offset: number } } = {};

const source = simulated as unknown as Record<string, unknown>;
const define = (name: string, value: unknown): void => { Object.defineProperty(globalThis, name, { value, configurable: true, writable: true }); };
const own = new Set([
    'undefined', 'NaN', 'Infinity', 'globalThis', 'global', 'process', 'Buffer', 'console', 'performance', 'queueMicrotask', 'structuredClone', 'constructor',
    'setTimeout', 'setInterval', 'setImmediate', 'clearTimeout', 'clearInterval', 'clearImmediate', 'URL', 'URLSearchParams',
    'Object', 'Array', 'Function', 'Map', 'Set', 'WeakMap', 'WeakSet', 'Promise', 'Symbol', 'Error', 'TypeError', 'JSON', 'Math', 'Date', 'RegExp', 'String', 'Number', 'Boolean', 'BigInt', 'Proxy', 'Reflect',
]);
for (const name of new Set([...Object.getOwnPropertyNames(simulated), ...Object.getOwnPropertyNames(Object.getPrototypeOf(simulated))])) {
    const value = source[name];
    if (own.has(name) || name.startsWith('_') || value === undefined) continue;
    const bound = typeof value === 'function' && !/^[A-Z]/u.test(name) ? value.bind(simulated) : undefined;
    Object.defineProperty(globalThis, name, { get: () => bound ?? source[name], set: given => define(name, given), configurable: true });
}

define('window', globalThis);
define('IS_REACT_ACT_ENVIRONMENT', true);
define('CSS', Object.assign(simulated.CSS, { highlights: new Map() }));
define('Highlight', class extends Set<unknown> { constructor(...ranges: unknown[]) { super(ranges); } });
define('StaticRange', class { constructor(ends: object) { Object.assign(this, ends); } });
define('requestAnimationFrame', (work: FrameRequestCallback) => setTimeout(() => work(performance.now()), 16));
define('cancelAnimationFrame', (frame: number) => clearTimeout(frame));
define('reportError', (error: unknown) => { errors.push(error); });
Object.assign(console, { createTask: undefined });
const { __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE: internals } = load('react') as Record<string, object>;
Object.defineProperty(internals, 'recentlyCreatedOwnerStacks', { get: () => Infinity, set: () => undefined, configurable: true });
console.error = (...words: unknown[]) => { errors.push(words.map(String).join(' ')); };
process.on('uncaughtException', error => { errors.push(error); });

Object.defineProperty(document, 'compatMode', { value: 'CSS1Compat', configurable: true });
Object.assign(document, {
    getAnimations: () => [],
    fonts: Object.assign(new EventTarget(), { ready: Promise.resolve(), load: async () => [] }),
    elementFromPoint: () => pointed.element ?? null,
    caretRangeFromPoint: () => pointed.at === undefined ? null : { startContainer: pointed.at.node, startOffset: pointed.at.offset },
});

const argumentsOf = (words: string): string[] => {
    const found = [''];
    let depth = 0;
    for (const letter of words) {
        if ('(['.includes(letter)) depth += 1;
        if (')]'.includes(letter)) depth -= 1;
        if (letter === ',' && depth === 0) found.push('');
        else found[found.length - 1] += letter;
    }
    return found.map(words => words.trim());
};
const matches = (element: Element, selector: string): boolean => QuerySelector.matches(element, selector, { ignoreErrors: true }) !== null;
const contains = (element: Element, selector: string): boolean => {
    if (!'+~'.includes(selector[0])) return QuerySelector.querySelector(element, `:scope ${selector}`) !== null;
    const rest = selector.slice(1).trim();
    for (let next = element.nextElementSibling; next !== null; next = selector[0] === '+' ? null : next.nextElementSibling) if (matches(next, rest)) return true;
    return false;
};
const { matchPseudoItem } = SelectorItem.prototype;
SelectorItem.prototype.matchPseudoItem = function (scope, element, siblings, pseudo, ignoreErrors) {
    if (pseudo.name === 'hover') return pointed.element !== undefined && element.contains(pointed.element) ? { priorityWeight: 10 } : null;
    const words = pseudo.arguments;
    if (words === null || !/[\s>+~]/u.test(words)) return matchPseudoItem.call(this, scope, element, siblings, pseudo, ignoreErrors);
    if (pseudo.name === 'has') return argumentsOf(words).some(selector => contains(element, selector)) ? { priorityWeight: 10 } : null;
    if (pseudo.name === 'not') return argumentsOf(words).some(selector => matches(element, selector)) ? null : { priorityWeight: 10 };
    if (pseudo.name === 'is' || pseudo.name === 'where') return argumentsOf(words).some(selector => matches(element, selector)) ? { priorityWeight: pseudo.name === 'is' ? 10 : 0 } : null;
    return matchPseudoItem.call(this, scope, element, siblings, pseudo, ignoreErrors);
};

type Rule = { selector: string; classes: string[]; display: string; visibility: string; isImportant: boolean };
const caches = simulated.document as unknown as Record<symbol, { result: unknown }[]>;
const read = new WeakMap<object, Rule[]>();
const unseen = new Set(['HEAD', 'STYLE', 'SCRIPT', 'LINK', 'META', 'TITLE']);
let rules: Rule[] = [];
let drawn = new Map<Element, boolean>();
let hasChanged = true;
let size = '';
let under: Element | undefined;
let count = -1;
const observer = new MutationObserver(() => { hasChanged = true; });
observer.observe(document, { subtree: true, childList: true, attributes: true, characterData: true });

const lastOf = (selector: string): string => {
    let depth = 0;
    for (let at = selector.length - 1; at >= 0; at -= 1) {
        if (')]'.includes(selector[at])) depth += 1;
        else if ('(['.includes(selector[at])) depth -= 1;
        else if (depth === 0 && ' >+~'.includes(selector[at])) return selector.slice(at + 1);
    }
    return selector;
};
const outside = (selector: string): string => {
    let depth = 0;
    return [...selector].filter(letter => {
        if (letter === '(') depth += 1;
        if (letter === ')') depth -= 1;
        return depth === 0;
    }).join('');
};
const readRule = (rule: CSSStyleRule): Rule[] => {
    const known = read.get(rule);
    if (known !== undefined) return known;
    const { display, visibility } = rule.style;
    const isImportant = rule.style.getPropertyPriority(display === '' ? 'visibility' : 'display') === 'important';
    const given = display === '' && visibility === '' ? [] : argumentsOf(rule.selectorText)
        .map(selector => ({ selector, classes: [...outside(lastOf(selector)).matchAll(/\.([\w-]+)/gu)].map(([, name]) => name), display, visibility, isImportant }));
    read.set(rule, given);
    return given;
};
const rulesIn = (given: CSSRuleList): Rule[] => [...given].flatMap(rule => {
    if ('selectorText' in rule) return readRule(rule as CSSStyleRule);
    if ('media' in rule) return matchMedia((rule as CSSMediaRule).conditionText).matches ? rulesIn((rule as CSSMediaRule).cssRules) : [];
    return 'cssRules' in rule && !('name' in rule) ? rulesIn((rule as CSSGroupingRule).cssRules) : [];
});
const refresh = (): void => {
    const now = `${innerWidth} ${innerHeight} ${navigator.maxTouchPoints}`;
    if (observer.takeRecords().length === 0 && !hasChanged && now === size && pointed.element === under) return;
    for (const cache of [symbols.affectsComputedStyleCache, symbols.affectsCache]) {
        for (const item of caches[cache]) item.result = null;
        caches[cache] = [];
    }
    const sheets = [...document.styleSheets];
    const given = sheets.reduce((sum, { cssRules }) => sum + cssRules.length, 0);
    if (given !== count || now !== size) rules = sheets.flatMap(({ cssRules }) => rulesIn(cssRules));
    count = given;
    drawn = new Map();
    hasChanged = false;
    size = now;
    under = pointed.element;
};
const styled = (element: Element, name: 'display' | 'visibility'): string => {
    let found = (element as HTMLElement).style?.[name] ?? '';
    let weight = found === '' ? -1 : 1000000;
    for (const rule of rules) {
        if (rule[name] === '' || !rule.classes.every(name => element.classList.contains(name))) continue;
        const match = QuerySelector.matches(element, rule.selector, { ignoreErrors: true }) as Weight;
        if (match === null) continue;
        const own = match.priorityWeight + (rule.isImportant ? 2000000 : 0);
        if (own < weight) continue;
        weight = own;
        found = rule[name];
    }
    return found;
};
const isDrawn = (element: Element | null): boolean => {
    if (element === null) return true;
    const known = drawn.get(element) ?? (isDrawn(element.parentElement) && !unseen.has(element.tagName) && !element.hasAttribute('hidden') && styled(element, 'display') !== 'none');
    drawn.set(element, known);
    return known;
};
const isVisible = (element: Element | null): boolean => {
    for (let at = element; at !== null; at = at.parentElement) {
        const visibility = styled(at, 'visibility');
        if (visibility !== '' && visibility !== 'inherit') return visibility === 'visible';
    }
    return true;
};
define('getComputedStyle', (element: Element) => {
    refresh();
    return { display: isDrawn(element) ? 'block' : 'none', visibility: isVisible(element) ? 'visible' : 'hidden', lineHeight: '20px', paddingTop: '0px', font: '16px serif' };
});

HTMLAnchorElement.prototype.dispatchEvent = EventTarget.prototype.dispatchEvent;

const boxOf = (element: Element): Box => {
    if (!element.checkVisibility()) return { left: 0, top: 0, width: 0, height: 0 };
    for (let at: Element | null = element; at !== null; at = at.parentElement) for (const [selector, box] of boxes) if (at.matches(selector)) return box;
    return { left: 0, top: 0, width: innerWidth, height: 20 };
};
Object.defineProperty(HTMLElement.prototype, 'clientHeight', { get(this: HTMLElement) { return [...boxes].find(([selector]) => this.matches(selector))?.[1].height ?? 0; }, configurable: true });
Object.assign(Element.prototype, {
    getAnimations: () => [],
    scrollIntoView: () => undefined,
    checkVisibility(this: Element, options?: CheckVisibilityOptions): boolean {
        refresh();
        return this.isConnected && isDrawn(this) && (options?.visibilityProperty !== true || isVisible(this));
    },
    getBoundingClientRect(this: Element): DOMRect {
        const { left, top, width, height } = boxOf(this);
        return new DOMRect(left, top, width, height);
    },
    getClientRects(this: Element): DOMRect[] { return this.checkVisibility() ? [this.getBoundingClientRect()] : []; },
});

export const resize = (width: number, height: number): void => {
    Object.defineProperty(navigator, 'maxTouchPoints', { value: width < 600 ? 5 : 0, configurable: true });
    simulated.happyDOM.setViewport({ width, height });
};
