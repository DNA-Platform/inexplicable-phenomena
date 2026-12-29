import React, { ReactNode, useState, useEffect, useLayoutEffect, useContext, useSyncExternalStore } from 'react';
import { ThemeContext } from 'styled-components';
import {
    $cid$, $symbol$, $type$, $prototype$, $children$, $apply$, $bond$,
    $phase$, $phases$, $resolve$, $update$, $viewCache$, $rendering$,
    $reaction$, $destroyed$, $molecule$, $construction$, $formRan$, $formPromise$,
    $component$, $resolveComponent$, $template$, $isTemplate$, $derived$, $isChemicalBase$,
    $particleMarker$, $deriveInit$, $remove$, $destroy$, $parent$, $devError$, $devException$, $$parent$$,
    $$getNextCid$$, $$createSymbol$$, $$isSymbol$$, $$parseCid$$, $$template$$,
    $renderView$, $views$, $draw$, looks, style, inline, selector, styled, next, memoize,
    $dirty$, $drawn$, $skipped$, $settled$, $hooks$
} from "../implementation/symbols";
import { compile, given, styledFor, providing } from "./styled";
import { $handed$, $recall$, $defaults$, theme, $direct$ } from "../implementation/symbols";
import { templatingFor } from "../implementation/template";
import { assign } from "./bond";
import type { Component, $Component, $Props, $Phase } from "../implementation/types";
import { diff, equivalent, byIdentity } from "../implementation/reconcile";
import { augment, assigned, unassign } from "../implementation/augment";
import { $assigned$, $facade$ } from "../implementation/symbols";
import { dev, renderError, renderException } from "../implementation/dev";
import { withAsker, forgetReads } from "../implementation/scope";
import { hydration } from "../implementation/hydration";
import { $Reaction } from "./reaction";
import { $Molecule } from "./molecule";
import { lookName } from "./bond";

export const $phaseOrder: $Phase[] = ['setup', 'mount', 'render', 'layout', 'effect', 'unmount'];

// isParticle checks the marker on the prototype chain, which is set on
// $Particle.prototype. A particularized carrier has the marker as an own
// property, because its prototype is the original object, which is not a particle.
export function isParticle(x: any): boolean {
    return x != null && typeof x === 'object' && x[$particleMarker$] === true;
}

export class $Particle {
    [$cid$]!: number;
    [$type$]!: typeof this;
    [$symbol$]!: string;
    [$children$]: ReactNode;
    [$phase$]: $Phase = 'setup';
    [$phases$]!: Map<$Phase, (() => void)[]>;
    [$update$]?: () => void;
    [$viewCache$]?: ReactNode;
    [$rendering$] = false;
    [$reaction$]!: $Reaction;
    [$molecule$]!: $Molecule;
    [$template$]!: this;
    [$destroyed$]?: boolean;
    [$construction$]?: Promise<any>;
    [$formPromise$]?: Promise<any>;
    // The type of this slot is loose on purpose. $resolveComponent$ declares the
    // precise type, and this slot only stores a component. With the type
    // Component<this>, every public prop that mentions the type of the chemical would
    // make Component<T> contravariant, and a derived chemical would not be assignable
    // to its base class.
    [$component$]?: Component<any>;
    get [$isTemplate$]() { return this == (this as any)[$type$][$$template$$]; }
    get [$derived$]() { return this !== this[$template$]; }

    // Cross-cutting render-state props. Defaults: $show=true, $hide=false.
    // Hidden if $show is explicitly false or $hide is explicitly true.
    $show?: boolean;
    $hide?: boolean;

    // The look that this instance renders: a position in its series, or a name
    // declared with `@look`. It is reactive like any other $ field, so a write to it
    // renders the instance again.
    $look: number | string = 0;

    // The member that this instance is assigned to, declared by the chemical that
    // renders it: `on={() => this.member}`. The render walk resolves the arrow
    // function against that chemical, and the instance completes the assignment on
    // mount. The assignment cannot happen earlier, because this instance does not
    // exist when the walk runs.
    $on?: Function | Function[];

    // Inline or block: a class declares itself inline (it flows within a block of
    // text) in its constructor, and block is the default. The value is read from the
    // template and does not change.
    [inline] = false;

    // A chemical renders when its own state, its props, its theme, or a chemical that
    // it read during its last render changed. Otherwise it returns its last output.
    // With `[memoize] = false` it renders whenever its parent renders, as every
    // chemical did before the memo existed. That setting is for a chemical that
    // contains plain components which read values through a closure, because the memo
    // cannot detect those reads. The value is read from the template, so a base class
    // can set it for an application.
    [memoize] = true;

    // The element that this class is styled as. `[selector] = selection.main` declares
    // that the class renders through a <main> element with the CSS that its fields
    // declare. A finished styled component is used unchanged, and nothing is compiled.
    // [styled] is the explicit setting: undefined defers to the selector, and true or
    // false decides directly.
    [selector]?: any;

    // The theme that this chemical received. It is the theme of styled-components,
    // read during the render, so a styled getter follows the provider of the
    // theme, which is a chemical or a raw provider. A class whose getter returns a
    // different value provides that value to every chemical rendered below it. A
    // class that only narrows the type returns the same value and remains a
    // reader. The key is a symbol, so it uses no member name of the class.
    get [theme](): any { return (this as any)[$handed$]; }
    [styled]?: boolean;

    // The compiled component. It is built once for each class, and every instance
    // reads it through the prototype.
    get [style](): any { return compile(this)?.component; }

    get [$prototype$]() { return Object.getPrototypeOf(this); }

    // [$resolveComponent$] is an internal accessor. It returns the React FC for this
    // particle. $Chemical overrides it to add the bond constructor. Author code never
    // calls it: the public API is the `$()` callable.
    [$resolveComponent$](): Component<any> {
        if (Object.prototype.hasOwnProperty.call(this, $component$)) return this[$component$]!;
        return this[$component$] = $lift(this) as any;
    }

    constructor(particular?: object) {
        // Particularizing an existing particle is a no-op: return it as-is.
        // (JS uses an object returned from a constructor in place of `this`.)
        if (particular !== undefined && isParticle(particular)) {
            return particular as any;
        }

        this[$cid$] = $Particle[$$getNextCid$$]();
        this[$type$] = this.constructor as any;
        this[$symbol$] = $Particle[$$createSymbol$$](this);
        this[$phases$] = new Map($phaseOrder.map(p => [p, []]));

        // Reactive machinery: every particle has a molecule (its bond graph) and a
        // reaction (its single entry point for a re-render).
        this[$molecule$] = new $Molecule(this);
        this[$reaction$] = new $Reaction(this);

        // The framework creates the template. Only an instance that is constructed
        // while the templating flag is set for exactly this class becomes the template
        // of the class. An instance that an author constructs never becomes the
        // template, even if it is constructed first. A derivative made by $lift
        // inherits the $template$ of its parent through the prototype.
        const $this = this as any;
        if (templatingFor() === $this[$type$]) $this[$type$][$$template$$] = this;
        this[$template$] = this;

        if (particular === undefined) return;

        // see [docs/chemistry/books/particle/particularization.md].
        let proto = Object.getPrototypeOf(this);
        while (proto && proto !== Object.prototype) {
            for (const key of Reflect.ownKeys(proto)) {
                if (key === 'constructor') continue;
                if (Object.prototype.hasOwnProperty.call(this, key)) continue;
                const desc = Object.getOwnPropertyDescriptor(proto, key);
                if (desc) Object.defineProperty(this, key, desc);
            }
            proto = Object.getPrototypeOf(proto);
        }
        (this as any)[$particleMarker$] = true;
        Object.setPrototypeOf(this, particular);
    }

    view(): ReactNode {
        return this.toString();
    }

    // [$draw$] returns the content before any wrapper: the view that the look
    // selects, styled as the class declares. It adds nothing to the tree, so frame()
    // receives exactly the output of the view.
    [$draw$](): ReactNode {
        const table = this[$views$];
        const drawn = table.get(this.$look ?? 0);

        if (!drawn) throw new Error(missingLook(this, table, this.$look));

        const view = drawn.call(this);
        return this[selector] === undefined ? view : styling(this, view);
    }

    // frame is the template method of a render. The render entry of $lift calls
    // [$renderView$], which produces the content and passes it to frame. A class
    // that wraps therefore chooses the side of its base classes on which it wraps:
    //
    //   wrap `drawn` and pass it to super.frame   the wrapper is inside the wrappers of the base classes
    //   wrap `super.frame(drawn)`                 the wrapper is outside them
    //
    // The class decides the position. The depth of the class in the hierarchy no longer decides it.
    frame(drawn: ReactNode): ReactNode {
        return drawn;
    }

    [$renderView$](): ReactNode {
        return providing(this, this.frame(this[$draw$]()));
    }

    // The view dictionary: every look that this instance can render, stored under
    // its position and under any name declared with `@look`. `view` is 0, `$view` is
    // 1 and `$$view` is 2. A subclass extends the series by declaring the next
    // member, and it replaces a look by overriding the member.
    get [$views$](): Map<number | string, () => ReactNode> {
        const held = viewTables.get(this);
        if (held) return held;

        const table = new Map<number | string, () => ReactNode>();
        const highest = deepestLook(this);

        for (let at = 0; at <= highest; at++) {
            const member = '$'.repeat(at) + 'view';
            const drawn = (this as any)[member];

            if (typeof drawn !== 'function') {
                throw new Error(
                    `${(this as any)[$type$]?.name ?? 'a chemical'} declares ${'$'.repeat(highest)}view ` +
                    `but nothing at ${member} — a series of looks has no gaps.`
                );
            }

            table.set(at, drawn);
            const named = lookName(this, member);
            if (named !== undefined) table.set(named, drawn);
        }

        viewTables.set(this, table);
        return table;
    }

    $new(): this {
        const clone = new (this[$type$] as any)() as this;
        this[$molecule$].reactivate();
        for (const bond of this[$molecule$].bonds.values()) {
            if (bond.isField) {
                (clone as any)[bond.property] = (this as any)[bond.property];
            }
        }
        return clone;
    }

    [next](phase: $Phase): Promise<void> {
        if (phase === 'construction') {
            return (this[$construction$] || Promise.resolve()) as Promise<void>;
        }
        if (phase === 'formation') {
            return (this[$formPromise$] || Promise.resolve()) as Promise<void>;
        }
        if (this[$phase$] === 'unmount' && phase !== 'unmount') return Promise.reject();
        if (phase === this[$phase$]) return Promise.resolve();
        const current = $phaseOrder.indexOf(this[$phase$]);
        const target = $phaseOrder.indexOf(phase);
        if (phase !== 'unmount' && current >= target) return Promise.resolve();
        return new Promise<void>(resolve => {
            this[$phases$].get(phase)!.push(resolve);
        });
    }

    [$resolve$](phase: $Phase) {
        this[$phase$] = phase;
        const queue = this[$phases$].get(phase);
        if (queue) while (queue.length > 0) queue.shift()!();
        // See [docs/chemistry/books/particle/lifecycle.md] for the propagation along the prototype chain.
        const proto = Object.getPrototypeOf(this);
        if (proto && Object.prototype.hasOwnProperty.call(proto, $phases$)) {
            proto[$resolve$](phase);
        }
    }

    toString() {
        if (this[$symbol$]) return this[$symbol$];
        return $Particle[$$createSymbol$$](this);
    }

    protected [$apply$](props?: $Props) {
        if (!props) return;
        const $this = this as any;
        if ('children' in (props as any)) $this[$children$] = props.children;
        // A function in a prop is assigned by identity, as the memo compared it: a new
        // wrapper from the render of the parent is a change for the instance, even when its source text is the same.
        byIdentity(() => {
            for (const prop in props) {
                if (prop === 'children' || prop === 'key' || prop === 'ref') continue;

                if (looks.test('$' + prop))
                    throw new Error(
                        `${$this[$type$]?.name ?? 'a chemical'} was given a ${prop} prop, which would land on ` +
                        `$${prop} and overwrite a view. Choose which view draws with look.`
                    );

                $this['$' + prop] = props[prop];
            }
        });
    }

    static [$$getNextCid$$](): number { return $Particle.#nextCid++; }
    static #nextCid = 1;

    static [$$createSymbol$$](particle: $Particle) {
        const type = particle[$type$] as any;
        return `$Chemistry.${type.name}[${particle[$cid$]}]`;
    }

    static [$$isSymbol$$](symbol: string): boolean {
        return symbol.startsWith('$Chemistry.');
    }

    static [$$parseCid$$](symbol: string): number | undefined {
        if (!$Particle[$$isSymbol$$](symbol)) return undefined;
        const match = symbol.match($Particle.#symbolPattern);
        if (!match) throw new Error(`Invalid chemical symbol: ${symbol}`);
        return Number(match[1]);
    }

    static #symbolPattern = /\[(\d+)\]$/;
}

// Set the marker on $Particle.prototype, so that every particle constructed in
// the normal way (and every instance of a subclass) inherits it. A particularized
// carrier gets the marker as an own property when its prototype is replaced.
($Particle.prototype as any)[$particleMarker$] = true;

// $isChemicalBase$ stops the prototype walk of the molecule at the framework base.
// It is set on $Particle.prototype (the framework root for reactive entities), so
// subclasses inherit it, and the walk does not go beyond the classes of the user.
($Particle.prototype as any)[$isChemicalBase$] = true;

// The table of looks for each instance, built once and stored by instance. The
// prototype chain determines the content, and a derivative reads the same chain
// as its template.
const viewTables = new WeakMap<object, Map<number | string, () => ReactNode>>();

// Returns the position of the highest look declared on the prototype chain of an
// instance. The test of the descriptor value accepts a real function and skips an accessor.
function deepestLook(particle: any): number {
    let deepest = 0;
    let proto = Object.getPrototypeOf(particle);

    while (proto && proto !== Object.prototype) {
        for (const member of Object.getOwnPropertyNames(proto)) {
            if (!looks.test(member)) continue;
            const descriptor = Object.getOwnPropertyDescriptor(proto, member);
            if (typeof descriptor?.value !== 'function') continue;
            deepest = Math.max(deepest, member.length - 'view'.length);
        }
        proto = Object.getPrototypeOf(proto);
    }

    return deepest;
}

// The view of a styled particle writes the element that the particle is styled
// as. This function replaces the type of that element with the component
// compiled from the CSS fields of the particle, and adds as props the live values
// that the compiled interpolations read. It adds nothing to the tree: the element
// in the view is the element on the page. The function runs only when a selector
// is declared, so other particles have no cost from it. A class that needs the
// component itself overrides frame() and reads it at [style].
function styling(particle: any, drawn: ReactNode): ReactNode {
    const made = styledFor(particle);
    if (!made) return drawn;

    const props = given(made, particle);
    const written = outer(drawn);

    // When the view of a class wrote the element that the class is styled as, the
    // element is styled in place and nothing is added to the tree. A styled class
    // with no view of its own writes no element, because its content is the
    // children that it received, so this function creates the element around them.
    return written?.type === made.tag
        ? { ...written, props: { ...written.props as object, ...props }, type: made.component }
        : React.createElement(made.component, props, drawn);
}

// Returns the single element in the output of a view. It looks through an array of one item and a fragment.
function outer(node: ReactNode): any {
    if (Array.isArray(node)) return node.length === 1 ? outer(node[0]) : undefined;
    if (!React.isValidElement(node)) return undefined;
    return node.type === React.Fragment ? outer((node.props as any).children) : node;
}


function missingLook(particle: any, table: Map<number | string, unknown>, asked: number | string): string {
    const held = [...table.keys()];
    const drawn = held.filter(key => typeof key === 'number').length;
    const named = held.filter(key => typeof key === 'string');
    const whose = particle[$type$]?.name ?? 'a chemical';

    if (typeof asked === 'number')
        return `Nothing stands at look ${asked} — ${whose} draws ${drawn}.`;

    return named.length
        ? `${whose} has no look called ${asked} — it draws ${named.join(', ')}.`
        : `${whose} has no look called ${asked} — none of its ${drawn} looks is named.`;
}

// ===========================================================================
// Render filters: cross-cutting interception of view rendering.
//
// Each filter runs immediately after $apply(props), before $bond() and view().
// A filter that returns `undefined` does not intercept, and rendering
// continues. Any other return value (including null) is the rendered output,
// and view() is skipped. The first value that is not undefined is used.
//
// The framework uses a filter for $show/$hide. A framework developer can
// register a filter with `registerFilter(fn)` for cross-cutting concerns
// (loading, error, A/B gating, feature flags). The registry is at module
// scope, so the class has no member for it.
// ===========================================================================

export type $RenderFilter = (particle: $Particle) => ReactNode | undefined;

const $$filters: $RenderFilter[] = [
    // Default filter: $show/$hide visibility.
    (p: any) => (p.$show === false || p.$hide === true) ? null : undefined,
];

// registerFilter is the API of a framework developer for adding a render filter.
// It is exported from `@dna-platform/chemistry/symbolic` (the audience-1 surface).
// A component developer does not see it, and a developer who extends the
// framework imports it deliberately.
export function registerFilter(fn: $RenderFilter): void {
    $$filters.push(fn);
}

// applyRenderFilters runs the filter chain for a particle. It returns the
// ReactNode of the first filter that intercepts, or `undefined` if no filter
// intercepts and normal rendering continues.
export function applyRenderFilters(p: $Particle): ReactNode | undefined {
    for (const filter of $$filters) {
        const result = filter(p);
        if (result !== undefined) return result;
    }
    return undefined;
}

// $lift is the single FC factory for both particles and chemicals.
//
// It has two paths, selected by whether the parent is a template:
//   Template:     Object.create makes a derivative with its own cid, reaction and molecule.
//                 Each mount is isolated. The derivative is destroyed on unmount.
//   Non-template: The instance is the component. There is no clone and no derivative.
//                 State persists across unmount and remount. The caller owns the lifecycle.
export function $lift<T extends $Particle>(parent: T, contextParent?: any, bond?: boolean): $Component<T> {
    // The class is compiled here because this factory is the only one that both
    // particles and chemicals go through, and it runs before any instance of the
    // class renders. The walk therefore only reads a cached result, and no template
    // is created during a render.
    compile(parent);
    const direct = !(parent as any)[$isTemplate$] || !!(parent as any)[$direct$];
    // A persistent chemical reads from React whether this render is a hydration.
    // React reads the server snapshot of useSyncExternalStore during a hydration and
    // at no other time. `persistent` is decided at the lift, so the hook is called
    // unconditionally for the life of the component, and other components do not call it.
    const persistent = !!(parent as any)._persist;
    const Component = (props?: $Props): ReactNode => {
        const [cid, setCid] = useState(-1);
        const hydrating = persistent ? useSyncExternalStore(never, () => false, () => true) : false;
        let p: any;
        // A persistent chemical restores its stored values at derive, whether it is derived
        // or direct. During a hydration it renders the defaults that the server rendered and
        // restores at mount. Otherwise it restores now, as before.
        const remember = (made: any) => {
            if (!made._persist) return;
            const was = made[$rendering$];
            made[$rendering$] = true;
            if (hydrating) {
                made[$recall$] = true;
                const defaults = made[$defaults$];
                if (defaults) for (const [name, value] of Object.entries(defaults)) made[name] = value;
            } else {
                hydration.overwrite(made);
            }
            made[$rendering$] = was;
        };
        const derive = () => {
            if (direct) {
                const made = parent as any;
                made[$molecule$]?.reactivate?.();
                remember(made);
                return made;
            }
            const made: any = Object.create(parent);
            made[$cid$] = $Particle[$$getNextCid$$]();
            made[$symbol$] = $Particle[$$createSymbol$$](made);
            made[$phases$] = new Map($phaseOrder.map(ph => [ph, []]));
            made[$phase$] = 'setup';
            made[$reaction$] = new $Reaction(made);
            if ($$parent$$ in made) made[$$parent$$] = made;
            if (bond && typeof made[$deriveInit$] === 'function') {
                made[$deriveInit$]();
            } else {
                (parent as any)[$molecule$]?.reactivate?.();
            }
            // `assign` runs after the template is activated. For a particle the activation is
            // here, and for a chemical it was at the resolution of its component. The store
            // that is copied is therefore the live one.
            assign(made);
            if (contextParent && $parent$ in made) {
                made[$parent$] = contextParent;
            }
            // The parent is set before the chemical is bonded. An assignment written for
            // this element (by its author, or by the walk for a topmost chemical element)
            // identifies the chemical whose view wrote the element. A derivative with no
            // parent of its own gets that chemical as its parent here, so its bond
            // constructor is already in the lineage when it resolves a kind from the
            // scope. The mount confirms the same parent and never changes an existing parent.
            const told = (props as any)?.on?.[$assigned$]?.[0]?.receiver;
            if (told && told !== made && $parent$ in made && made[$parent$] === made) made[$parent$] = told;
            remember(made);
            return made;
        };
        if (cid === -1) {
            p = derive();
            setCid(p[$cid$]);
        } else {
            // The registry removes a cid when its reaction is destroyed, and React
            // can render again a component whose instance is destroyed. The state
            // then has a cid that the registry no longer has. Deriving a new
            // instance is the correct response. A non-null assertion (`!`) used to
            // be here, and it changed this case into "Cannot set properties of
            // undefined", nondeterministically and far from its cause.
            p = $Reaction.find(cid);
            if (!p) {
                p = derive();
                setCid(p[$cid$]);
            }
        }
        const [, setToken] = useState(0);
        p[$update$] = () => { p[$dirty$] = true; setToken((t: number) => t + 1); };
        p[$handed$] = useContext(ThemeContext);
        const react = () => p[$reaction$]?.react();
        useEffect(() => {
            if (direct && p[$phase$] === 'unmount') {
                p[$phase$] = 'setup';
                p[$phases$] = new Map($phaseOrder.map(ph => [ph, []]));
            }
            p[$resolve$]('mount');
            belong(p);
            if (p[$recall$]) {
                p[$recall$] = false;
                p[$rendering$] = true;
                hydration.overwrite(p);
                p[$rendering$] = false;
                p[$reaction$]?.react();
            }
            if (typeof p.$form === 'function' && !p[$formRan$]) {
                p[$formRan$] = true;
                const result = p.$form();
                if (result instanceof Promise) {
                    p[$formPromise$] = result.then(() => {
                        p[$reaction$]?.react();
                    });
                }
            }
            return () => {
                p[$drawn$] = undefined;
                p[$settled$] = false;
                forgetReads(p);
                p[$resolve$]('unmount');
                if (p[$facade$] === undefined) unassign(p.$on, p);
                if (direct) {
                    p[$update$] = undefined;
                } else {
                    if (typeof p[$destroy$] === 'function') {
                        if (!p[$remove$]) p[$remove$] = true;
                        else if (!p[$destroyed$]) p[$destroy$]();
                    } else {
                        p[$destroyed$] = true;
                    }
                }
            };
        }, []);
        useLayoutEffect(() => {
            p[$resolve$]('layout');
        });
        useEffect(() => {
            p[$resolve$]('effect');
            // One settle pass runs for each mount and one for each real render. The pass sets
            // the lineage and resolves the types that the render could not resolve. A render
            // that returned the cached output has nothing new to settle.
            if (p[$skipped$] && p[$settled$]) return;
            // A view that calls hooks runs only in a render.
            if (p[$hooks$]) return;
            p[$settled$] = true;
            p[$rendering$] = true;
            forgetReads(p);
            const current = augment(withAsker(p, () => p[$renderView$](), true), react, p, false);
            p[$rendering$] = false;
            if (diff(current, p[$viewCache$])) {
                p[$viewCache$] = current;
                p[$update$]!();
            }
        });
        // A chemical renders when its own state, its props, its theme, or a chemical that it
        // read during its last render changed. Otherwise it returns its last output, so a
        // render of a parent is not a render of its children: React bails out on identical elements.
        const drawn = p[$drawn$];
        if (drawn && p[memoize] !== false && !p[$dirty$] && drawn.handed === p[$handed$] && byIdentity(() => equivalent(props ?? {}, drawn.props ?? {}))) {
            p[$skipped$] = true;
            return p[$viewCache$];
        }
        p[$skipped$] = false;
        p[$dirty$] = false;
        forgetReads(p);
        try {
        p[$rendering$] = true;
        p[$apply$](props);
        p[$molecule$]?.reactivate?.();
        const filtered = applyRenderFilters(p);
        if (filtered !== undefined) {
            p[$rendering$] = false;
            return filtered;
        }
        if (bond && typeof p[$bond$] === 'function') withAsker(p, () => p[$bond$](), true);
        if (p[$devError$]) {
            p[$rendering$] = false;
            return renderException(p[$devException$] ?? new Error(p[$devError$]));
        }
        const output = augment(withAsker(p, () => p[$renderView$](), true), react, p);
        p[$viewCache$] = output;
        p[$drawn$] = { props, handed: p[$handed$] };
        p[$rendering$] = false;
        return output;
        } catch (error) {
            // A render that threw runs again and never returns the cached output. The error must
            // be thrown on the retry too. Otherwise React recovers and no code reports the error.
            p[$dirty$] = true;
            throw error;
        }
    };
    (Component as any).$chemical = parent;
    Object.defineProperty(Component, '$', { get: () => parent, configurable: true });
    (Component as any).$bound = !!contextParent;
    (Component as any).$bind = (cp?: any) => $lift(parent, cp, bond);
    return Component as any;
}

// A chemical assigns itself to its member on mount, not during its render. The
// render walk resolved the assignment, because the walk has the chemical that
// wrote the element, and the instance exists only at this point. An effect also
// makes the write valid: a write to a member of another chemical during a render
// is a state change in the middle of the render of that chemical.
function belong(particle: any): void {
    // A chemical with a facade does not assign itself. Its facade does, and frame()
    // has already passed the assignment to the facade. A facade exists so that callers
    // refer to the facade and not to the chemical that it represents.
    if (particle[$facade$] !== undefined) return;
    const assign = particle.$on;
    if (assign == null) return;
    if (typeof assign !== 'function') {
        if (!Array.isArray(assign)) return;
        throw new Error(
            `${particle[$type$]?.name ?? 'a chemical'} was told where it belongs by nothing that draws it. ` +
            `An assignment is resolved against the chemical whose view writes it, so it has to be written in one.`
        );
    }
    if (!assigned(assign))
        throw new Error(
            `${particle[$type$]?.name ?? 'a chemical'} was told where it belongs by nothing that draws it. ` +
            `An assignment is resolved against the chemical whose view writes it, so it has to be written in one.`
        );
    assign(particle);
    belongs(particle, assign);
}

// The assignment also sets the parent in the graph, not only the member. A
// chemical written in a view is its own parent, so its writes do not propagate to
// the chemical that contains it, and no lookup goes outward from it. The
// assignment is the only point at which the containing chemical is known, so the
// parent is set here, to the chemical whose view wrote the element.
//
// The parent is set only when the chemical has no parent of its own: a bonded
// child already has a parent, and this function must never change a parent that
// composition set.
function belongs(particle: any, assign: any): void {
    const places = assign?.[$assigned$] as { receiver: any }[] | undefined;
    const receiver = places?.[0]?.receiver;
    if (!receiver || receiver === particle) return;
    if (!($parent$ in particle) || !($parent$ in receiver)) return;
    if (particle[$parent$] && particle[$parent$] !== particle) return;
    particle[$parent$] = receiver;
}

// A subscription that never fires. The store that useSyncExternalStore reads has
// one value, whether this render is a hydration, and only React supplies it.
function never(): () => void { return () => {}; }
