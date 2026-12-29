import React, { ReactNode } from 'react';
import styledImport, { ThemeProvider } from 'styled-components';
import { $type$, $$template$$, $isChemicalBase$, $handed$, $provided$, $original$, theme, framework, selector, styled } from '../implementation/symbols';
import { names as roster } from '../implementation/css';
import { templating } from '../implementation/template';

// ===========================================================================
// Styled particles: a class declares the element that it is styled as and
// writes plain HTML, and the walk renders that element through the component
// compiled from the CSS fields of the class. Nothing is added to the tree, and
// no bond constructor receives a styled component.
//
// There are four phases, in the order in which they run, and each reads only
// the output of the phase before it: read the declared fields of a class,
// decide which spelling of each CSS property applies, compile one component
// for each class, and cache the result so that the walk only reads it.
// ===========================================================================

// The single place that resolves the two module shapes of styled-components: the
// default import of v6 is the callable under ESM, and under CJS the callable is at
// .default. It is exported so that no other code repeats this.
// The callable has the name `selection`, which Doug chose: `style` and `styled` are symbols of
// $Chemistry, and a class writes `[selector] = selection.section`.
export const selection = ((styledImport as any).div ? styledImport : (styledImport as any).default) as typeof styledImport;

// The component that a class renders through, the tag of the element at the root
// of that component, and every live property that the whole chain reads. One
// spread of props at the element supplies every interpolation, including the
// interpolations of the components that it extends.
export interface $Styled {
    component: any;
    tag?: string;
    live: { from: string; prop: string }[];
}

// ===========================================================================
// Reading: the declarations of a class, and the object to read them from
// ===========================================================================

// A field is CSS when the roster of CSS property names contains it. The
// platform is not consulted. The platform used to be consulted first, with the
// roster as a fallback. A fallback corrects a platform that has fewer
// properties than the browser, and a union can only make the properties of the
// server a superset of the properties of the browser. Measured 2026-09-15:
// happy-dom 20 lists `rule`, the Gap Decorations shorthand that Chrome has not
// shipped, so a prerender wrote `rule:#a2a9b1` into the sheet and the browser did
// not. The sheets differed, and the componentId is a hash of the sheet, so every
// page served a <main> whose class list React could not reconcile: one hydration
// mismatch that cannot be patched, on each of the five pages. The roster is the
// only source that does not depend on a platform, so a prerender and the
// browser compile the same sheet.
function css(name: string): boolean {
    return roster.has(name);
}

// The CSS property is the last part of a name separated by underscores, so a
// prefix makes a second member for the same property under a different selector.
function property(name: string): string | undefined {
    const mark = name.charCodeAt(0);
    const read = name.slice(mark === 36 || mark === 95 ? 1 : 0);
    const named = read.slice(read.lastIndexOf(':') + 1).trim();
    const asked = named.slice(named.lastIndexOf('_') + 1);
    return asked !== '' && css(asked) ? asked : undefined;
}

const selectors = new Map<any, Map<string, string>>();

// The prefix of a member is everything before the property, and it is opaque: one
// prefix identifies one selector, however many parts the author writes in it. A
// selector is therefore declared once for a prefix, and every member with that
// prefix is under it. Two different selectors for one prefix are an error of the
// author and throw, so the last one does not silently apply.
const grouped = new Map<any, Map<string, string>>();

function prefix(name: string): string {
    const mark = name.charCodeAt(0);
    const read = name.slice(mark === 36 || mark === 95 ? 1 : 0);
    const cut = read.lastIndexOf('_');
    return cut > 0 ? read.slice(0, cut) : '';
}

export function select(selector: string) {
    return function (prototype: any, member: string) {
        let named = selectors.get(prototype);
        if (!named) selectors.set(prototype, named = new Map());
        named.set(member, selector);

        if (selector.trim() === '') throw new Error(`a selector says where a declaration stands, and this one says nothing: ${member}`);

        const under = prefix(member);
        let group = grouped.get(prototype);
        if (!group) grouped.set(prototype, group = new Map());

        // A class declares the selector of a prefix once. A subclass can declare it
        // again, and the whole group then moves to the new selector. A subclass can
        // therefore override a selector and does not repeat a string for each property.
        const held = group.get(under);
        if (held !== undefined)
            throw new Error(held === selector
                ? `a prefix says its selector once, and "${under}" says ${selector} again at ${member}`
                : `one prefix names one selector, and "${under}" names two: ${held} and ${selector}`);
        group.set(under, selector);
        answered.clear();
    };
}

// Returns the number of levels that a selector opens. A selector with its own
// opening braces declares its own nesting, so a media query can contain a
// descendant rule. A selector with no braces is the ordinary single level. The
// author never writes a closing brace: the emit writes every closing brace,
// because only the emit has the position at which the declarations end.
function opened(where: string): number {
    const closes = (where.match(/\}/gu) ?? []).length;
    if (closes > 0) throw new Error(`a selector opens the levels it needs and closes none of them, and this one closes ${closes}: ${where}`);
    return (where.match(/\{/gu) ?? []).length;
}

// The levels that a selector opens, in order: the text between its braces. A
// selector with no braces is one level. Two selectors that open the same level
// share one node of the tree, so an opening is written once for all the groups under it.
type Level = { opens: Map<string, Level>; holds: [string, string][] };
const level = (): Level => ({ opens: new Map(), holds: [] });

function steps(where: string): string[] {
    opened(where);
    return where.split('{').map(one => one.trim()).filter(one => one !== '');
}

function into(of: Level, where: string): Level {
    for (const step of steps(where)) of = of.opens.get(step) ?? (of.opens.set(step, level()), of.opens.get(step)!);
    return of;
}

// A named at-rule (@keyframes, @font-face, @page, @property) is one block, and
// CSS replaces the whole block when the name occurs again. A conditional at-rule
// (@media, @supports, @container, @layer, @scope) is a group that the cascade
// merges. The CSS grammar makes this distinction, and it determines whether two
// classes can each contribute a part of a level.
const conditional = /^@(media|supports|container|layer|scope)\b/u;
function named(step: string): boolean {
    return step.charCodeAt(0) === 64 && !conditional.test(step);
}

function split(at: string): [string, string] {
    const cut = at.indexOf('|');
    return [at.slice(0, cut), at.slice(cut + 1)];
}

// The emit determines the order of the ranged levels, as it writes the closing
// braces. The position of a media query in the cascade depends on its bounds,
// not on the place where it was written or the class that wrote it. Plain
// levels come first, then the ranged levels from the widest to the narrowest
// (max-width descending, then min-width ascending), so a narrower query
// overrides a wider one. The bounds are read as the browser reads them: em and
// rem are 16px in a media query.
const minWidth = /\(\s*min-width\s*:\s*([\d.]+)(px|em|rem)?\s*\)/u;
const maxWidth = /\(\s*max-width\s*:\s*([\d.]+)(px|em|rem)?\s*\)/u;

function width(found: RegExpExecArray | null): number | undefined {
    if (!found) return undefined;
    return parseFloat(found[1]) * (found[2] === 'em' || found[2] === 'rem' ? 16 : 1);
}

function ranged(step: string): boolean {
    return minWidth.test(step) || maxWidth.test(step);
}

function ordered(opens: Map<string, Level>): [string, Level][] {
    const plain: [string, Level][] = [];
    const bounded: { step: string; level: Level; lower: number; upper: number }[] = [];
    for (const [step, level] of opens) {
        const lower = width(minWidth.exec(step));
        const upper = width(maxWidth.exec(step));
        if (lower === undefined && upper === undefined) plain.push([step, level]);
        else bounded.push({ step, level, lower: lower ?? 0, upper: upper ?? Number.MAX_SAFE_INTEGER });
    }
    bounded.sort((a, b) => a.lower - b.lower || b.upper - a.upper);
    return [...plain, ...bounded.map(one => [one.step, one.level] as [string, Level])];
}

const answered = new Map<string, string>();

function selected(cls: any, name: string): string {
    const key = `${cls?.name} ${name}`;
    const known = answered.get(key);
    if (known !== undefined) return known;
    const found = reading(cls, name);
    answered.set(key, found);
    return found;
}

function reading(cls: any, name: string): string {
    const mark = name.charCodeAt(0);
    const read = name.slice(mark === 36 || mark === 95 ? 1 : 0);
    const cut = read.lastIndexOf(':');
    if (cut > 0) return read.slice(0, cut).trim();

    for (let at = cls?.prototype; at; at = Object.getPrototypeOf(at)) {
        const found = selectors.get(at)?.get(name);
        if (found !== undefined) return found;
    }

    const under = prefix(name);
    for (let at = cls?.prototype; at; at = Object.getPrototypeOf(at)) {
        const found = grouped.get(at)?.get(under);
        if (found !== undefined) return found;
    }
    return '';
}

// A $ name outranks a plain name, and a plain name outranks an _ name. This is the
// order of the reactive naming rule: a prop, then a reactive member, then an inert member.
function tier(name: string): number {
    const mark = name.charCodeAt(0);
    return mark === 36 ? 2 : mark === 95 ? 0 : 1;
}

function kebab(name: string): string {
    return name.replace(/(?<!^)[A-Z]/gu, '-$&').toLowerCase();
}

function root(cls: any): boolean {
    return !cls?.prototype || Object.prototype.hasOwnProperty.call(cls.prototype, $isChemicalBase$);
}

// Read the template, never the derivative. The derivative of one mount has almost
// no own properties, and the declarations are on the only instance of a class
// that has the fields. This function can create the template of an ancestor, so
// compiling is done when a component is resolved and never inside a render.
const seeding = new Set<any>();

function template(cls: any): any {
    if (root(cls)) return undefined;
    if (cls[$$template$$] instanceof cls) return cls[$$template$$];
    if (seeding.has(cls)) return undefined;
    seeding.add(cls);
    try { templating(cls, () => new cls()); } catch { /* a class wanting arguments declares nothing here */ } finally { seeding.delete(cls); }
    return cls[$$template$$] instanceof cls ? cls[$$template$$] : undefined;
}

function chain(cls: any): any[] {
    const held: any[] = [];
    for (let at = cls; !root(at); at = Object.getPrototypeOf(at)) held.push(at);
    return held;
}

// A getter is a value that is read at each render, so it is never written into
// the sheet as a constant. `get background() { return this.theme.paper }`
// therefore follows a theme. A getter is on the prototype and not on the
// template, and the prototype that declares it belongs to its class, so no
// comparison with the parent is needed to find the class that declared it.
function accessor(cls: any, name: string): boolean {
    for (let at = cls?.prototype; at && at !== Object.prototype; at = Object.getPrototypeOf(at))
        if (Object.getOwnPropertyDescriptor(at, name)?.get) return true;
    return false;
}

// Every class field of a whole chain is on one template instance, so the
// contribution of a class is the set of fields that its template has and the
// template of its parent does not have. Its accessors are read separately, from
// the prototype that declares them.
function declared(cls: any): string[] {
    const found: string[] = [];
    const mine = template(cls);
    const theirs = mine && template(Object.getPrototypeOf(cls));

    if (mine) for (const name of Object.getOwnPropertyNames(mine)) {
        // A wrapped accessor is also an own property of the template. It is read below, from its prototype.
        if ((Object.getOwnPropertyDescriptor(mine, name)?.get as any)?.[$original$]) continue;
        const value = mine[name];
        if (typeof value !== 'string' && typeof value !== 'number') continue;
        if (!property(name)) continue;
        // A subclass that moves a group to another selector contributes the
        // member, even when the value is the value of its parent. A change of only
        // the selector is an override, and a comparison of the value alone would drop it.
        if (theirs && theirs[name] === value && selected(cls, name) === selected(Object.getPrototypeOf(cls), name)) continue;
        found.push(name);
    }

    for (const [name, held] of Object.entries(Object.getOwnPropertyDescriptors(cls.prototype ?? {})))
        if (held.get && property(name)) found.push(name);

    return found;
}

// ===========================================================================
// Deciding: one CSS property is emitted once, by the class that has its
// highest-ranking spelling, and the nearest class is preferred among equals. The
// decision is made here and not by the cascade, so that the `_x` of a subclass
// does not override the `$x` of a base class only because it comes later.
// ===========================================================================

function standing(cls: any): Map<any, Map<string, string>> {
    const best = new Map<string, { cls: any; name: string; tier: number }>();
    for (const one of chain(cls))
        for (const name of declared(one)) {
            const at = `${selected(one, name)}|${property(name)}`;
            const held = best.get(at);
            if (held && held.tier >= tier(name)) continue;
            best.set(at, { cls: one, name, tier: tier(name) });
        }

    const per = new Map<any, Map<string, string>>();
    for (const [at, one] of best) {
        let mine = per.get(one.cls);
        if (!mine) per.set(one.cls, mine = new Map());
        mine.set(at, one.name);
    }
    return per;
}

// ===========================================================================
// Compiling: one component for each class, which extends the component of its base class
// ===========================================================================

function selectorOf(cls: any): any {
    return template(cls)?.[selector];
}

// undefined defers to the selector, and true or false is the explicit setting.
function opted(cls: any): boolean {
    const mine = template(cls);
    if (!mine) return false;
    return mine[styled] === undefined ? mine[selector] !== undefined : !!mine[styled];
}

// Returns the tag at the root of a styled component. styled(Parent) has the
// component that it extends as `target`, so the function follows the chain to the tag.
export function tagOf(component: any): string | undefined {
    let at = component;
    while (at && typeof at !== 'string') at = at.target;
    return typeof at === 'string' ? at : undefined;
}

function build(cls: any, per: Map<any, Map<string, string>>): $Styled | null {
    if (root(cls) || !opted(cls)) return null;

    const parent = Object.getPrototypeOf(cls);
    const beneath = opted(parent) ? build(parent, per) : null;
    const selector = selectorOf(cls);

    // A class with its own selector starts a new root. Otherwise it extends the
    // component of its base class, so JS inheritance becomes the CSS cascade.
    const base = beneath && selector === selectorOf(parent) ? beneath.component : selector;
    if (base === undefined) return beneath;

    const mine = per.get(cls);
    if (!mine?.size) return beneath ?? seat(base, []);

    const live = [...(beneath?.live ?? [])];
    const parts: string[] = [''];
    const values: any[] = [];
    const held = template(cls);
    const tree = level();

    for (const [at, name] of mine) {
        const [where, asked] = split(at);
        (where === '' ? tree : into(tree, where)).holds.push([asked, name]);
    }

    // A named at-rule is always emitted whole. A subclass that declares one stop of
    // an animation again emits every inherited stop with it, in the same way as a
    // subclass that declares the selector of a prefix again moves the whole group.
    // CSS replaces such a block and does not cascade it, so two classes cannot each
    // contribute a part. The set of ranged levels is also emitted whole: a class
    // that declares one ranged level emits every ranged level that the chain
    // declares. The order that the cascade needs is then written once, last, by the
    // class that has all of them. The block of a subclass always follows the block
    // of its base class in the sheet, so an order inside one block cannot correct
    // the order across blocks.
    const touches = [...tree.opens.keys()].some(ranged);
    for (const one of chain(cls).slice(1))
        for (const [at, name] of per.get(one) ?? []) {
            const [where, asked] = split(at);
            const first = steps(where)[0];
            if (first === undefined) continue;
            if ((named(first) && tree.opens.has(first)) || (touches && ranged(first))) into(tree, where).holds.push([asked, name]);
        }

    const write = (asked: string, name: string) => {
        parts[parts.length - 1] += `${kebab(asked)}:`;
        if (tier(name) === 0 && !accessor(cls, name)) {
            parts[parts.length - 1] += `${held[name]};`;
            return;
        }
        const prop = '$' + name.replace(/^[$_]/, '').replace(/[.]/g, '');
        live.push({ from: name, prop });
        values.push((given: any) => given[prop]);
        parts.push(';');
    };

    // The author writes the opening braces and the emit writes the closing braces. The
    // emit closes each opening once, so two groups under one media query, or two stops
    // of one animation, share one block.
    const emit = (of: Level) => {
        for (const [asked, name] of of.holds) write(asked, name);
        for (const [step, under] of ordered(of.opens)) {
            parts[parts.length - 1] += `${step}{`;
            emit(under);
            parts[parts.length - 1] += '}';
        }
    };
    emit(tree);

    const from = (typeof base === 'function' ? base : selection(base as any)).withConfig({ componentId: identity(parts, live) });
    const text = Object.assign([...parts], { raw: [...parts] });
    return seat(from(text as any, ...values), live);
}

// The id of the component of a styled class is derived from the declarations of
// the class, never from the order of compilation and never from the name of the
// class. styled-components would number the component, and a prerender that
// compiles the classes of every route in one process numbers them differently
// from a browser that compiles the classes of one route. A class name is not
// stable either, because a bundler can rename it. The hash of the text and the
// live names is the same wherever the class is compiled.
function identity(parts: string[], live: $Styled['live']): string {
    const text = parts.join('|') + '|' + live.map(one => one.from).join(',');
    let hash = 5381;
    for (let i = 0; i < text.length; i++) hash = ((hash * 33) ^ text.charCodeAt(i)) >>> 0;
    return `chem-${hash.toString(36)}`;
}

function seat(component: any, live: $Styled['live']): $Styled {
    return { component, tag: tagOf(component), live };
}

// ===========================================================================
// The cache: compiled once for each class, read from any instance of the class
// ===========================================================================

const compiled = new WeakMap<any, $Styled | null>();

// Called when the component of a class is resolved, which is before any instance
// of the class renders. The walk that reads this cache therefore never compiles
// and never creates a template.
export function compile(particle: any): $Styled | null {
    const cls = particle?.[$type$];
    if (!cls) return null;
    const known = compiled.get(cls);
    if (known !== undefined) return known;
    const made = build(cls, standing(cls));
    compiled.set(cls, made);
    return made;
}

// Returns the live values that the interpolations of a compiled component read,
// from the instance that is rendering, together with the props that the author
// passed to the instance. A styled class with no view of its own forwards its
// own $ props without the $, as an html chemical does, so `href` reaches the
// element that the class is styled as. The function is beside the compile, and
// `styling` calls it once for both of its cases.
export function given(made: $Styled, particle: any): Record<string, any> {
    const props: Record<string, any> = {};
    for (const one of made.live) props[one.prop] = particle[one.from];

    // for...in is used because a reactive prop is defined on the template and read
    // through the prototype. Object.keys would return only the own properties of a derivative.
    for (const name in particle) {
        if (name.charCodeAt(0) !== 36 || framework.has(name)) continue;
        if (name in props || particle[name] === undefined) continue;
        props[name.slice(1)] = particle[name];
    }

    return props;
}

export function styledFor(particle: any): $Styled | null {
    const cls = particle?.[$type$];
    return cls ? compiled.get(cls) ?? null : null;
}

// A chemical whose theme is not the theme that it received provides its theme.
// Its output is wrapped in the provider of styled-components, so a styled
// chemical or a raw styled component below it reads that theme. The provided
// value is an object created with Object.create(theme): it reads the fields of
// the theme live and keeps the getters and the class of the theme. The object
// is created again only when the value of a named field changed. A write
// therefore updates the readers of the theme, and a render without a change
// keeps the identity of the object, which the view diff needs. The theme is
// passed as a function so that styled-components uses it whole and does not
// spread it over an outer theme: the nearer theme replaces the farther one.
export function providing(particle: any, drawn: ReactNode): ReactNode {
    const of = particle[theme];
    if (typeof of !== 'object' || of === null || of === particle[$handed$]) return drawn;
    let held = particle[$provided$];
    const now = fields(of);
    if (held === undefined || held.of !== of || !same(held.was, now)) {
        const face = Object.create(of);
        held = { of, was: now, hand: () => face };
        particle[$provided$] = held;
    }
    return React.createElement(ThemeProvider, { theme: held.hand }, drawn);
}

// Returns the named fields that determine whether a theme changed. It excludes
// the fields of the framework, the $ props and `children`.
function fields(of: any): any[] {
    const held: any[] = [];
    if (typeof of !== 'object' || of === null) return held;
    for (const name in of) {
        if (name === 'children' || name.charCodeAt(0) === 36 || framework.has(name)) continue;
        held.push(name, of[name]);
    }
    return held;
}

function same(a: any[], b: any[]): boolean {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
}
