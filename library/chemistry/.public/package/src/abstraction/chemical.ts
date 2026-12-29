import React, { ReactNode, JSX } from "react";
import {
    $cid$, $symbol$, $type$, $molecule$, $reaction$, $template$, $isTemplate$, $derived$,
    $isBound$, $$parent$$, $parent$, $synthesis$, $component$, $resolveComponent$, $children$,
    $props$, $lastProps$, $apply$, $bond$,
    $destroy$, $destroyed$, $remove$, $catalyst$, $isCatalyst$,
    $$template$$, $$getNextCid$$, $$createSymbol$$,
    $phase$, $phases$, $resolve$, $update$, $viewCache$, $rendering$, $original$,
    $isChemicalBase$, $lifted$, $construction$, $deriveInit$,
    $devError$, $devException$, $watched$,
    $registry$, $reference$, $cache$, $formula$, $keyOf$, $isFormulaBase$, $facade$, $facades$, cache, children, resolved, $formed$, $recall$, framework, formula, resolve, persist, inline
} from "../implementation/symbols";
import { templating } from "../implementation/template";
import { memoize, $hooks$ } from "../implementation/symbols";
import { assign } from "./bond";
import { $symbolize } from "../implementation/representation";
import { $subject } from "../implementation/catalogue";
import { currentAsker, drawing, withAsker } from "../implementation/scope";
import { hydration } from "../implementation/hydration";
import type { Component, $Component, Element, $Element, $Props, $ParameterType, $HtmlTag } from "../implementation/types";
import { $Particle, $phaseOrder, $lift, applyRenderFilters, isParticle } from "./particle";
import { $Bond, $Reagent, $Reflection, inert, reactive } from "./bond";
import { $Molecule } from "./molecule";
import { $Reaction } from "./reaction";
import { dev, warn, $exceptions } from "../implementation/dev";
import { asking } from "../implementation/augment";

// Re-export bond / reflection / molecule / reaction / scope machinery for
// consumers that import from chemical.ts.
export { $Bond, $Reagent, $Reflection, inert, reactive } from "./bond";
export { $Molecule } from "./molecule";
export { $Reaction } from "./reaction";
export { $Scope, withScope } from "../implementation/scope";


// ===========================================================================
// Bond orchestration
// ===========================================================================

export interface $BondParameter {
    isArray: boolean;
    isSpread: boolean;
}

// $Reactants is the wrapper that a bond constructor receives. It exposes only
// `.values` (the array of arguments). It is narrower than $SynthesisContext on
// purpose: a bond constructor must not reach parent contexts, the state of
// parameter parsing, or the contexts of sibling children.
export class $Reactants {
    values: any[] = [];
}

export class $SynthesisContext {
    private parameters: $BondParameter[];
    private parameterIndex = -1;
    arguments: $Reactants;
    args: any[] = [];
    chemical: $Chemical;
    node: any = undefined;
    children: ReactNode[] = [];
    childContexts: $SynthesisContext[] = [];
    singleton: boolean = false;
    parameter?: $BondParameter;
    argsValid?: boolean = true;
    parent: $SynthesisContext = this;
    get isElement() { return React.isValidElement(this.node); }

    private _isModified = false;
    get isModified() { return this._isModified; }
    set isModified(value: boolean) {
        this._isModified = value;
    }

    constructor(chemical: $Chemical, parameters: $BondParameter[] = []) {
        this.chemical = chemical;
        this.parameters = parameters;
        this.arguments = new $Reactants();
        this.args = this.arguments.values;
    }

    next(node: any) {
        const context = this.clone();
        context.node = node;

        if (!context.parameter && context.parameterIndex == -1) {
            if (context.parameters && context.parameters.length > 0) {
                context.parameterIndex = 0;
                context.parameter = context.parameters[context.parameterIndex];
            } else {
                context.argsValid = false;
            }
        } else if (context.parameter && context.parameter.isSpread) {
            context.args = context.arguments.values;
        } else if (context.parameter && !context.parameter.isSpread) {
            context.parameterIndex++;
            if (context.parameters && context.parameterIndex < context.parameters.length) {
                context.parameter = context.parameters[context.parameterIndex];
                if (context.parameter && context.parameter.isSpread) {
                    context.args = context.arguments.values;
                }
            } else {
                context.parameter = undefined;
                context.argsValid = false;
            }
        }
        return context;
    }

    array() {
        const context = this.clone();
        context.parent = this;
        context.args = [];
        context.parameters = [];
        context.parameterIndex = -1;
        context.parameter = { isArray: true, isSpread: false };
        this.args.push(context.args);

        context.children = [];
        this.children.push(context.children);
        return context;
    }

    child(chemical: $Chemical, props: any): any {
        if ((chemical as any)[$lastProps$] === props) return props;
        props = (chemical as any)[$synthesis$].bond(props, this);
        (chemical as any)[$lastProps$] = props;
        return props;
    }

    build(): any {
        if (!this.isModified) return undefined;
        return this.singleton && this.children.length === 1
            ? this.children[0]
            : this.children;
    }

    private clone(): this {
        const context = Object.create(Object.getPrototypeOf(this));
        Object.assign(context, this);
        context.parent = this;
        return context;
    }
}

const $htmlInstances = new Map<string, $Html$>();

const $chainReached = new WeakMap<object, Set<string>>();

export class $Synthesis<T extends $Chemical = $Chemical> {
    private _chemical: T;
    private _bondConstructor?: Function;
    private _declared: string[] = [];
    private _parameters: { isArray: boolean; isSpread: boolean }[] = [];
    private _boundChildren: Map<any, Map<string, any>> = new Map();
    private _lastBondArgs?: any[];

    constructor(chemical: T) {
        this._chemical = chemical;
        let cls: any = (chemical as any)[$type$];
        while (cls && cls.name) {
            const named = $Synthesis.bondName(cls);
            if (named) this._declared.push(named);
            if (!this._bondConstructor && named) this._bondConstructor = (chemical as any)[named];
            cls = Object.getPrototypeOf(cls);
        }
        this.parseBondConstructor();
    }

    // The bond constructor of a class has the name of the class, but the class
    // name at runtime is not a reliable key for finding it. A decorator on any
    // member makes the compiler wrap the class and rename its binding (`$Writing`
    // becomes `_$Writing`), while the method keeps the name in the source. The
    // lookup by the runtime name then found no bond constructor, and a chemical
    // stopped grouping its own prose into a block without reporting an error.
    private static bondName(cls: any): string | undefined {
        const proto = cls.prototype;
        if (!proto) return undefined;
        if (Object.prototype.hasOwnProperty.call(proto, cls.name)) return cls.name;

        const authored = $Synthesis.authored(cls.name);
        for (const name of Object.getOwnPropertyNames(proto)) {
            if (name === 'constructor' || $Synthesis.authored(name) !== authored) continue;
            if (typeof Object.getOwnPropertyDescriptor(proto, name)?.value === 'function') return name;
        }
        return undefined;
    }

    // Returns the name as written in the source, without the characters that a
    // build adds: esbuild prefixes an underscore and appends a digit when it renames.
    private static authored(name: string): string {
        return name.replace(/^_+/, '').replace(/\d+$/, '');
    }

    // The wrapper is on the prototype, because `super.$Ancestor()` resolves on the prototype and never reads an instance property.
    private watchChain(): { reached: Set<string>; restore: () => void } | undefined {
        if (this._declared.length < 2) return undefined;
        const chemical = this._chemical as any;
        let cls: any = chemical[$type$];
        while (cls && cls.name) {
            $Synthesis.watch(cls);
            cls = Object.getPrototypeOf(cls);
        }
        const reached = new Set<string>([this._declared[0]]);
        $chainReached.set(chemical, reached);
        return { reached, restore: () => { $chainReached.delete(chemical); } };
    }

    private static watch(cls: any) {
        const name = $Synthesis.bondName(cls);
        if (!name) return;
        const existing = Object.getOwnPropertyDescriptor(cls.prototype, name);
        if (!existing || typeof existing.value !== 'function' || existing.value[$watched$]) return;
        const inner = existing.value;
        const wrapper = function (this: any, ...args: any[]) {
            $chainReached.get(this)?.add(name);
            return inner.apply(this, args);
        };
        // The wrapper stores the function that it wraps, not a flag. The signature
        // of the wrapper is `(...args)`, and parseBondConstructor reads a signature
        // to count the arguments of a bond. With a flag, a synthesis created after a
        // class was watched would read the signature of the wrapper and not the
        // signature in the source.
        (wrapper as any)[$watched$] = inner;
        Object.defineProperty(cls.prototype, name, { ...existing, value: wrapper });
    }

    private assertChainReached(watch?: { reached: Set<string> }) {
        if (!watch) return;
        const missed = this._declared.filter(name => !watch.reached.has(name));
        if (missed.length) throw new Error(`${this._declared[0]} did not call ${missed.join(', ')} — every declared bond constructor on the chain must be called.`);
    }

    bond(props: any, parentContext?: $SynthesisContext): any {
        const chemical = this._chemical as any;
        let children: ReactNode = props.children;
        const context = new $SynthesisContext(chemical, this._parameters);
        parentContext?.childContexts.push(context);

        // The assignment of props is construction, not mutation. A chemical in the
        // JSX of another chemical is constructed during the render of that other
        // chemical, and it receives its props here. If these writes were recorded as
        // changes, they would mark the running scope dirty: the render would run
        // again, the child would be constructed again, and the cycle would not end.
        // The host would loop and the child would never render. The rendering flag
        // marks a write that is not a change, and it is set only for this assignment.
        const lastProps = chemical[$lastProps$] || {};
        const rendering = chemical[$rendering$];
        chemical[$rendering$] = true;
        try {
            for (const prop in props) {
                if (prop === 'children' || prop === 'key' || prop === 'ref') continue;
                const value = props[prop];
                if (prop in lastProps && lastProps[prop] == value) continue;
                chemical['$' + prop] = value;
            }
        } finally {
            chemical[$rendering$] = rendering;
        }

        // Written arguments replace children. A caller can pass a bond constructor
        // its arguments directly: prose, numbers and chemicals that already exist.
        // The arguments then do not go through React's handling of children, which
        // rejects a class instance.
        const written = (props as any)?.[$written$] as any[] | undefined;
        this.process(written ?? children, context, !!written);
        if (context.isModified) {
            children = context.build();
            props = { ...props, children: children || [] };
        }

        (chemical as any)[$children$] = props.children;

        const c = this._chemical as any;

        if (this._bondConstructor && context.argsValid) {
            const newArgs = context.arguments.values;
            if (this._lastBondArgs && $Synthesis.sameArgs(newArgs, this._lastBondArgs)) {
                // The children are unchanged, so the bond constructor does not run.
            } else {
                this._lastBondArgs = $Synthesis.snapshotArgs(newArgs);
                $paramValidation.reset();
                $paramValidation.chemical = this._chemical;
                $paramValidation.count = this._parameters.length;
                let bondResult: any;
                const watch = this.watchChain();
                // The construction of a chemical is not a change. The assignment of props
                // already sets the rendering flag. The bond constructor did not, so a field
                // that it wrote updated the composition tree and ran the same bond
                // constructor again. Writes to other chemicals still react.
                const bonding = c[$rendering$];
                c[$rendering$] = true;
                try {
                if ($exceptions.mode === 'throw') {
                    try {
                        // The asker is set here, at the invocation, and not only in the wrapper of
                        // $lift: the eval path reaches this line without $lift, and a bond
                        // constructor is user code of this chemical.
                        bondResult = withAsker(c, () => this._bondConstructor!.apply(this._chemical, newArgs), true);
                        if (!(bondResult instanceof Promise)) this.assertChainReached(watch);
                        assertValid(c);
                        $paramValidation.evaluate();
                        if (!c[$formed$]) { c[$formed$] = true; hydration.overwrite(c); }
                    } finally {
                        watch?.restore();
                        $paramValidation.chemical = null;
                    }
                } else {
                    try {
                        bondResult = withAsker(c, () => this._bondConstructor!.apply(this._chemical, newArgs), true);
                        if (!(bondResult instanceof Promise)) this.assertChainReached(watch);
                        assertValid(c);
                        $paramValidation.evaluate();
                        if (!c[$formed$]) { c[$formed$] = true; hydration.overwrite(c); }
                        c[$devError$] = undefined;
                        c[$devException$] = undefined;
                    } catch (e: any) {
                        c[$devError$] = e?.message || String(e);
                        c[$devException$] = e instanceof Error ? e : new Error(String(e));
                        if (!dev) console.error('$Chemistry: Bond Constructor Failed —', e);
                    } finally {
                        watch?.restore();
                        $paramValidation.chemical = null;
                    }
                }
                } finally {
                    c[$rendering$] = bonding;
                }

                if (!c[$construction$]) {
                    const parentConstruction = Object.getPrototypeOf(c)?.[$construction$];
                    const promises: Promise<any>[] = [];
                    if (bondResult instanceof Promise) promises.push(bondResult);
                    if (parentConstruction) promises.push(parentConstruction);
                    if (promises.length > 0) {
                        c[$construction$] = Promise.allSettled(promises).then(() => {
                            c[$reaction$]?.react();
                        });
                    } else {
                        c[$construction$] = Promise.resolve();
                    }
                } else if (bondResult instanceof Promise) {
                    bondResult.catch(() => {});
                }
            }
        }

        return props;
    }

    private static sameArgs(a: any[], b: any[]): boolean {
        if (a.length !== b.length) return false;
        for (let i = 0; i < a.length; i++) {
            if (a[i] === b[i]) continue;
            if (Array.isArray(a[i]) && Array.isArray(b[i])) {
                if (!$Synthesis.sameArgs(a[i], b[i])) return false;
            } else {
                return false;
            }
        }
        return true;
    }

    private static snapshotArgs(args: any[]): any[] {
        return args.map(a => Array.isArray(a) ? $Synthesis.snapshotArgs(a) : a);
    }

    // AUDIT: this method is brittle. It parses the source string of the bond
    // constructor with a regex to find each parameter and whether it is a spread.
    // The parse fails for an arrow function, a default value, a destructured
    // parameter, parameters on several lines, and a `__decorate` wrapper that
    // TypeScript emits. A more robust approach is Function.prototype.length for
    // the number of parameters and an explicit `@spread` decorator for a spread
    // parameter. See the caveat bond-ctor-source-parsing (TBD).
    private parseBondConstructor() {
        if (!this._bondConstructor) return;

        const written: Function = (this._bondConstructor as any)[$watched$] || this._bondConstructor;
        const match = written.toString().match(/\(([^)]*)\)/);
        if (!match) throw new Error(`Cannot parse constructor for ${(this._chemical as any)[$type$].name}`);

        const paramString = match[1].trim();
        if (!paramString) return;

        this._parameters = paramString.split(',')
            .map(p => p.trim())
            .map(p => ({
                isSpread: p.startsWith('...'),
                isArray: false
            }));
    }

    // Returns whether the child is inline, which means that it flows within a block
    // of text. The type decides: a tag in the inline set is inline, and so is a
    // chemical whose template declares itself inline. Raw text and numbers are
    // inline. Grouping has no other information at runtime.
    private isInline(child: any): boolean {
        if (child == null || typeof child === 'boolean') return false;
        if (typeof child === 'string' || typeof child === 'number') return true;
        // A chemical instance has its own `inline` value.
        if (child instanceof $Chemical) return child[inline];
        if (!React.isValidElement(child)) return false;
        const type = (child as any).type;
        if (typeof type === 'string') return $inlineTypes.has(type);
        if (typeof type === 'function') return !!(type as any).$chemical?.[inline];
        return false;
    }

    // Each longest run of consecutive inline children becomes one <block>, and block
    // children are unchanged. A single inline child also becomes a block. The method
    // returns its input when no child is inline, so a bond constructor with only
    // block children is not affected.
    private groupInline(childArray: any[]): any[] {
        if (!childArray.some(c => this.isInline(c))) return childArray;
        const out: any[] = [];
        let run: any[] = [];
        const flush = () => {
            if (!run.length) return;
            // Each inline node is lifted to an instance once. Its parent is the chemical
            // whose bond constructor is interpreting it, not the block, so an element in a
            // block can reach the chemicals outside the block.
            // $Block receives each node unchanged and in source order: a raw string, a raw
            // number or a chemical. When the raw nodes were wrapped, prose could not be
            // distinguished from a written element. An existing chemical is passed whole,
            // because constructing it again would run its bond constructor with no
            // arguments and empty it.
            const els = run.map(c =>
                (typeof c === 'string' || typeof c === 'number' || c instanceof $Chemical)
                    ? c
                    : evalElement(c, this._chemical));
            out.push(React.createElement('block' as any, { key: `$b${out.length}`, elements: els }));
            run = [];
        };
        for (const child of childArray) {
            if (this.isInline(child)) run.push(child);
            else { flush(); out.push(child); }
        }
        flush();
        return out;
    }

    // React rejects a chemical as a child: `Children.toArray` throws on any
    // object that is not an element. This method flattens written arguments
    // instead and leaves an existing chemical whole. The JSX path is unchanged
    // and still goes through React.
    private flatten(written: any): any[] {
        const out: any[] = [];
        const walk = (child: any): void => {
            if (child === null || child === undefined || typeof child === 'boolean') return;
            if (Array.isArray(child)) { child.forEach(walk); return; }
            out.push(child);
        };
        walk(written);
        return out;
    }

    private process(children: ReactNode, context: $SynthesisContext, written = false) {
        // Grouping runs only when a bond constructor interprets its own children. This
        // condition also prevents a second grouping of the run of a block or the text of a tag.
        const raw = written ? this.flatten(children) : React.Children.toArray(children);
        const grouping = this._bondConstructor && !(this._chemical instanceof $Eval);
        const childArray = grouping ? this.groupInline(raw) : raw;
        context.singleton = !Array.isArray(children) && childArray.length === 1;
        const parent = (this._chemical instanceof $Eval && this._chemical.parentFor) || this._chemical;
        let ctx = context;
        // Siblings of the same type need keys only where the author builds the
        // list, with a `.map()` inside view(). $Chemistry gives a key to each child
        // that a bond constructor interprets, from the identity of the chemical, and
        // the bond preserves their order. A warning there would require the author
        // to write a key that the framework already supplies.
        const typeCounts: Map<any, number> | undefined = (dev && !this._bondConstructor) ? new Map() : undefined;
        for (const child of childArray) {
            ctx = ctx.next(child);
            if (!React.isValidElement(child)) {
                if (typeof child === 'string') { ctx = ctx.parent; continue; }
                ctx.args.push(child);
                ctx.children.push(child);
                continue;
            }
            const element = child as React.ReactElement<any>;
            const type = element.type as any;
            const elementKey = element.key?.toString() || '';
            if (type === $Include || (type as any)?.$chemical instanceof $Include) {
                ctx.isModified = true;
                const arrayContext = ctx.array();
                this.processArray(React.Children.toArray(element.props?.children || []), arrayContext);
            } else if (typeof type === 'function') {
                let component: $Component = type as any;
                if (!(component as any).$bind) component = $wrap(type as React.FC)[$resolveComponent$]();
                if (typeCounts) typeCounts.set(type, (typeCounts.get(type) || 0) + 1);
                let typeCache = this._boundChildren.get(type);
                if (!typeCache) {
                    typeCache = new Map();
                    this._boundChildren.set(type, typeCache);
                }
                const cached = typeCache.get(elementKey);
                if (cached && (cached as any).$chemical?.[$parent$] === parent) {
                    component = cached;
                } else if ((component as any).$chemical?.[$parent$] !== parent) {
                    component = (component as any).$bind(parent);
                    typeCache.set(elementKey, component);
                }
                const chemical = (component as any).$chemical;
                const props = ctx.child(chemical, element.props);
                ctx.args.push(chemical);
                if (props !== element.props || `${chemical[$cid$]}` !== element.key) {
                    ctx.children.push({ type: component, props, key: chemical[$symbol$] } as any);
                    ctx.isModified = true;
                }
            } else if (Array.isArray(child)) {
                const arrayContext = ctx.array();
                this.processArray(child as any, arrayContext);
            } else if (typeof type === 'string') {
                let html$Instance = $htmlInstances.get(type);
                if (!html$Instance) {
                    html$Instance = htmlFor(type);
                    $htmlInstances.set(type, html$Instance);
                }
                let typeCache = this._boundChildren.get(type);
                if (!typeCache) {
                    typeCache = new Map();
                    this._boundChildren.set(type, typeCache);
                }
                const cached = typeCache.get(elementKey);
                let $type: any;
                if (cached && (cached as any).$chemical?.[$parent$] === parent) {
                    $type = cached;
                } else {
                    $type = (html$Instance[$resolveComponent$]() as any).$bind(parent);
                    typeCache.set(elementKey, $type);
                }
                const chemical = $type.$chemical;
                const props = ctx.child(chemical, element.props);
                ctx.isModified = true;
                ctx.args.push(chemical);
                ctx.children.push({ type: $type, props, key: chemical[$symbol$] } as any);
            } else {
                ctx.args.push(element.props);
                ctx.children.push(element);
            }
        }
        if (typeCounts) {
            const parentName = (parent as any)[$type$]?.name || 'unknown';
            for (const [type, count] of typeCounts) {
                if (count < 2) continue;
                const childName = type.$chemical?.[$type$]?.name
                    || type.$chemical?.constructor?.name
                    || type.name
                    || 'unknown';
                warn(
                    `${parentName} has ${count} children of type ${childName} without explicit keys. ` +
                    `Same-type siblings need unique key props to preserve identity across re-renders. ` +
                    `Without keys, swapping or reordering children will swap their state.`
                );
            }
        }
    }

    private processArray(elements: any[], context: $SynthesisContext) {
        for (const item of elements) {
            context.isModified = true;
            context = context.next(item);
            if (React.isValidElement(item)) {
                this.process([item], context);
            } else if (Array.isArray(item)) {
                const arrayContext = context.array();
                this.processArray(item, arrayContext);
            } else {
                context.args.push(item);
                context.children.push(item);
            }
        }
    }
}

// ===========================================================================
// $ParamValidation: runtime parameter type checking
// ===========================================================================

export class $ParamValidation {
    index = 0;
    count = -1;
    types: string[] = [];
    errors: string[] = [];
    // The reasons why the instance is not valid. The classes add them while the
    // bond constructor runs. A parameter mismatch and a validity failure are
    // collected in one place and thrown once, so one error message contains both
    // and a developer can see whether they are related.
    reasons: string[] = [];
    chemical: $Chemical | null = null;
    validated = false;

    reason(text: string) {
        this.reasons.push(text);
    }

    // Whether a bond constructor is running. `chemical` is set when one starts and
    // cleared when it ends, so `raise` can determine whether a reason will be collected.
    get bonding(): boolean {
        return this.chemical !== null;
    }

    // A reason given outside a bond constructor is thrown immediately. Inside a bond
    // constructor it is collected, because a bond that threw on the first reason
    // could never construct an invalid part. An invalid part is still a part: it
    // exists and shows its failure in its place. Outside a bond constructor no code
    // collects reasons: a reason used to remain in this object until the next
    // reset() discarded it, and no code reported it.
    raise(text: string) {
        this.reason(text);
        if (!this.bonding) throw new Error(text);
    }

    check<T>(arg: T, ...types: $ParameterType[]): T {
        const paramNumber = this.index++;
        // An empty inline run produces no block. For a 'block' parameter this method
        // creates an empty $Block, so a caller can write $check(x, 'block') without a
        // null guard. The empty block renders nothing.
        if (arg === undefined && types.some(t => t === 'block' || t === ($Block as any))) {
            arg = new $Block() as any;
        }
        const typeDescription = types.map(type => {
            if (Array.isArray(type))
                return `${$ParamValidation.describeType(type[0])}[]`;
            return $ParamValidation.describeType(type);
        }).join(' | ');

        this.types[paramNumber] = typeDescription;
        let valid = false;

        for (const type of types) {
            if ($ParamValidation.validateArgument(arg, type)) {
                valid = true;
                break;
            }
        }

        if (!valid) {
            this.errors.push(
                `Parameter ${paramNumber + 1}: expected ${typeDescription}, received ${$ParamValidation.describeActual(arg)}`
            );
        }

        if (this.count == this.index + 1)
            this.evaluate();

        return arg;
    }

    evaluate() {
        if (this.validated) return;
        // There is nothing to report yet. `validated` is not set, because a class
        // adds its validity reasons after the parameters are checked.
        if (this.errors.length === 0 && this.reasons.length === 0) return;

        const className = this.chemical ? this.chemical.constructor.name : 'Unknown';
        let message = `\n$Chemistry Constructor Validation Failed: ${className}\n\n`;
        if (this.types.length) {
            message += `Expected signature:\n`;
            message += `  ${className}(\n`;
            this.types.forEach((type, i) => {
                message += `    ${type}${i < this.types.length - 1 ? ',' : ''}\n`;
            });
            message += `  )\n\n`;
        }
        if (this.errors.length) message += this.errors.join('\n');
        // One error contains both types of failure, so a developer can see whether they are related.
        if (this.reasons.length) {
            if (this.errors.length) message += `\n`;
            message += `\nNot valid because:\n  ${this.reasons.join('\n  ')}`;
        }

        this.validated = true;
        throw new Error(message);
    }

    reset() {
        this.index = 0;
        this.count = -1;
        this.types = [];
        this.errors = [];
        this.reasons = [];
        this.chemical = null;
        this.validated = false;
    }

    private static describeType(type: any): string {
        if (Array.isArray(type)) {
            return `${$ParamValidation.describeType(type[0])}[]`;
        }
        if (type === 'any') return 'any';
        if (type === undefined) return 'undefined';
        if (type === null) return 'null';
        if (type === String) return 'string';
        if (type === Number) return 'number';
        if (type === Boolean) return 'boolean';
        if (type === Function) return 'function';
        if (type === Object) return 'object';

        if (typeof type === 'string') {
            if ($ParamValidation.isPrimitiveType(type)) {
                return type;
            } else {
                return `$${type}`;
            }
        }

        if (type === $Block) return "$Block";
        if (type?.prototype instanceof $Html$) return "$Html";
        if (type?.prototype instanceof $Function$) return "$Function";
        if (type?.prototype && typeof type.prototype.view === 'function') return type.name;
        if (typeof type === 'function') return type.name;
        return 'unknown';
    }

    private static describeActual(arg: any, depth: number = 0): string {
        if (arg === null) return 'null';
        if (arg === undefined) return 'undefined';

        if (Array.isArray(arg)) {
            if (arg.length === 0) return '[]';
            if (depth > 2) return `array(${arg.length})`;

            const maxSample = 3;
            const samples = arg.slice(0, maxSample).map(el => {
                return $ParamValidation.describeActual(el, depth + 1);
            });

            const allSame = samples.every(s => s === samples[0]);

            if (allSame && arg.length <= maxSample) {
                return `${samples[0]}[${arg.length}]`;
            } else if (allSame && arg.length > maxSample) {
                return `${samples[0]}[${arg.length}]`;
            } else {
                const preview = samples.join(', ');
                if (arg.length > maxSample) {
                    return `[${preview}, ...](${arg.length} total)`;
                } else {
                    return `[${preview}]`;
                }
            }
        }

        if (arg instanceof $Block) return "$Block";
        if (arg instanceof $Html$) return `$${arg.type}`;
        if (arg instanceof $Function$) return `${(arg as any).__$Function?.name || '[Function]'}>`;
        if (arg && typeof arg.view === 'function' && $symbol$ in arg) return arg.constructor.name;
        if (React.isValidElement(arg)) {
            const elementType = arg.type;
            if (typeof elementType === 'string') return `<${elementType}>`;
            if (typeof elementType === 'function') return `<${elementType.name || 'Component'}>`;
            return 'ReactElement';
        }

        if (typeof arg === 'object') {
            const constructor = arg?.constructor?.name;
            if (constructor && constructor !== 'Object') {
                return `${constructor}`;
            }
            return 'object';
        }

        if (typeof arg === 'string' && depth > 0) return 'string';
        if (typeof arg === 'number' && depth > 0) return 'number';
        if (typeof arg === 'boolean' && depth > 0) return 'boolean';

        return typeof arg;
    }

    private static isPrimitiveType(type: string): boolean {
        return ['string', 'number', 'boolean', 'object', 'function', 'undefined', 'bigint', 'symbol'].includes(type);
    }

    private static isValidReactNode(arg: any): boolean {
        if (arg === null || arg === undefined) return true;
        if (typeof arg === 'string' || typeof arg === 'number') return true;
        if (typeof arg === 'boolean' || typeof arg === 'bigint') return true;
        if (arg && typeof arg.view === 'function' && $symbol$ in arg) return true;
        if (arg instanceof $Function$) return true;
        if (arg instanceof $Html$) return true;
        if (React.isValidElement(arg)) return true;
        if (Array.isArray(arg)) return arg.every($ParamValidation.isValidReactNode);
        return false;
    }

    static validateArgument(arg: any, type: any): boolean {
        if (Array.isArray(type)) {
            if (!Array.isArray(arg)) return false;
            const elementType = type[0];

            if (Array.isArray(elementType)) {
                return arg.every(element => $ParamValidation.validateArgument(element, elementType));
            }

            if (elementType === 'any') {
                return arg.every(element => $ParamValidation.isValidReactNode(element));
            } else if (elementType === String || elementType === Number || elementType === Boolean ||
                    elementType === Function || elementType === Object) {
                return arg.every(element => $ParamValidation.validatePrimitive(element, elementType));
            } else if (typeof elementType === 'string') {
                if ($ParamValidation.isPrimitiveType(elementType)) {
                    return arg.every(element => typeof element === elementType);
                } else {
                    return arg.every(element => element instanceof $Html$ && element.type === elementType);
                }
            } else if (elementType?.prototype && typeof elementType.prototype.view === 'function') {
                return arg.every(element => element instanceof elementType);
            } else if (typeof elementType === 'function') {
                return arg.every(element => element instanceof $Function$ && (element as any).__$Function === elementType);
            }
        } else if (type === 'any') {
            return $ParamValidation.isValidReactNode(arg);
        } else if (type === undefined) {
            return arg === undefined;
        } else if (type === null) {
            return arg === null;
        } else if (type === String || type === Number || type === Boolean ||
                type === Function || type === Object) {
            return $ParamValidation.validatePrimitive(arg, type);
        } else if (typeof type === 'string') {
            if ($ParamValidation.isPrimitiveType(type)) {
                return typeof arg === type;
            } else {
                return arg instanceof $Html$ && arg.type === type;
            }
        } else if (type?.prototype && typeof type.prototype.view === 'function') {
            return arg instanceof type;
        // A component identifies its class. $check(arg, Kind, '!') accepts the kind
        // as a component or as a class, as the overloads declare. The argument is
        // valid when it is an instance of the class of the component.
        } else if (typeof type === 'function' && (type as any).$chemical) {
            const kind = (type as any).$chemical[$type$] ?? (type as any).$chemical.constructor;
            return typeof kind === 'function' && arg instanceof kind;
        } else if (typeof type === 'function') {
            return arg instanceof $Function$ && (arg as any).__$Function === type;
        }
        return false;
    }

    private static validatePrimitive(arg: any, type: any): boolean {
        if (type === String) return typeof arg === 'string';
        if (type === Number) return typeof arg === 'number';
        if (type === Boolean) return typeof arg === 'boolean';
        if (type === Function) return typeof arg === 'function' || arg instanceof $Function$;
        if (type === Object) return typeof arg === 'object' && arg !== null;
        return false;
    }
}

export const $paramValidation = new $ParamValidation();

// With '!' as the last argument, $check returns an instance and records no
// error. $check(Kind, '!') creates an instance. $check(arg, Kind, '!') returns the
// argument when it is valid and creates an instance when it is not. The instance
// is created through $, so the scope supplies the component that is registered
// for that kind, as it does for $(<Kind />). One call does both the lookup and
// the evaluation, so a caller cannot omit either. This generalizes the behavior
// of a 'block' parameter, which creates an empty block for a missing argument.
export function $check<T>(kind: Component<T> | (new () => T), made: '!'): T;
export function $check<T>(arg: unknown, kind: Component<T> | (new () => T), made: '!'): T;
export function $check<T>(arg: T, ...types: $ParameterType[]): T;
export function $check(held: boolean, reason: string): boolean;

export function $check(arg: any, ...rest: any[]): any {
    if (typeof arg === 'boolean' && rest.length === 1 && typeof rest[0] === 'string') {
        if (!arg) $paramValidation.raise(rest[0]);
        return arg;
    }
    if (rest[rest.length - 1] === '!') {
        const types = rest.slice(0, -1);
        const kind = types.length === 0 ? arg
            : arg === undefined || !types.some(type => $ParamValidation.validateArgument(arg, type)) ? types[0]
            : undefined;
        if (kind === undefined) return $paramValidation.check(arg, ...types);
        return $(React.createElement($(kind) as any));
    }
    return $paramValidation.check(arg, ...rest);
}

export function $is<T>(ctor: abstract new (...args: any[]) => T): T {
    return ctor as any;
}

// Calls `valid()` on the instance. The instance can give its reason during the
// call: a class that gives its reason through $check adds it at that point. For a
// class that only returns false, this function adds a reason, and evaluate() throws it.
function assertValid(chemical: any) {
    if (chemical[$isTemplate$]) return;
    if (typeof chemical.valid === 'function' && !chemical.valid()) {
        if ($paramValidation.reasons.length === 0) {
            $paramValidation.reason(`${chemical.constructor.name} is not valid after its bond constructor.`);
        }
    }
}

// ===========================================================================
// $Chemical
// ===========================================================================

const standing = { $ref: ' standing' };
const kept = { $ref: ' kept' };
const seeding = new Set<any>();

function templateOf(cls: any): any {
    if (Object.prototype.hasOwnProperty.call(cls, $$template$$)) return cls[$$template$$];
    if (typeof cls !== 'function' || seeding.has(cls)) return undefined;
    seeding.add(cls);
    try { templating(cls, () => new cls()); } finally { seeding.delete(cls); }
    return Object.prototype.hasOwnProperty.call(cls, $$template$$) ? cls[$$template$$] : undefined;
}

function isFormula(cls: any): boolean {
    return !!templateOf(cls)?.[formula];
}

// `formula = 'new'` starts a separate catalogue, so a name registered for this
// class is not registered in the catalogues of the formulas that the class
// inherits from. The declaring class is the class whose parent does not have the
// value: a class field is also initialized on the template of every subclass, so
// the value alone does not identify the class that declared it.
function fresh(cls: any): boolean {
    return templateOf(cls)?.[formula] === 'new'
        && templateOf(Object.getPrototypeOf(cls))?.[formula] !== 'new';
}

function branch(cls: any): any[] {
    const chain: any[] = [];
    let at = cls;
    while (at && isFormula(at) && !Object.prototype.hasOwnProperty.call(at, $isFormulaBase$)) {
        chain.push(at);
        if (fresh(at)) break;
        at = Object.getPrototypeOf(at);
    }
    return chain;
}

const noFacades: any[] = [];

// This map is not stored on the class object. A lazy assignment to the
// constructor would add a symbol to it at the first render, and the
// constructor-static invariant forbids that.
const worn = new WeakMap<any, any[]>();


// A facade is a member whose value is a component. `facade = Card` declares that
// this chemical renders as a Card, and Card needs no code for it. The declaration
// is read from the class, because the walk decides before any instance of the class exists.
function facadesOf(chemical: any): any[] {
    const cls = chemical?.[$type$];
    if (!cls) return noFacades;
    const known = worn.get(cls);
    if (known) return known;
    // Read the template, never the derivative. The derivative of one mount is
    // Object.create(template) and has almost no own properties. The declaration is
    // on the template, which is the only instance of a class that has the fields.
    const declared = templateOf(cls) ?? chemical;
    const found: any[] = [];
    for (const name of Object.getOwnPropertyNames(declared)) {
        // A member with a $ prefix is a prop: context that code outside the chemical
        // passes in. A facade declares what the chemical is, so a prop is never a facade.
        if (name.charCodeAt(0) === 36) continue;
        // A wrapped accessor is not a field: it returns a value during a render, and the template never renders.
        if ((Object.getOwnPropertyDescriptor(declared, name)?.get as any)?.[$original$]) continue;
        const value = (declared as any)[name];
        const held = typeof value === 'function' ? (value as any).$chemical : undefined;
        if (held) found.push(value);
    }
    worn.set(cls, found);
    return found;
}

// One facade exists for each chemical and each declaration, and it is reused, not
// created again. It is bound to the chemical that it represents, so it is a part
// of the graph. It receives that chemical as `of`, which makes the facade
// addressable in the place of the chemical.
const dressed = new WeakMap<any, Map<any, { component: any; chemical: any }>>();

function dress(chemical: any, declared: any): { component: any; chemical: any } {
    let held = dressed.get(chemical);
    if (!held) dressed.set(chemical, held = new Map());
    let made = held.get(declared);
    if (!made) {
        const component = bind(declared.$chemical, chemical) as any;
        made = { component, chemical: component.$chemical };
        held.set(declared, made);
    }
    return made;
}

function catalogueOf(cls: any): any {
    if (Object.prototype.hasOwnProperty.call(cls, $cache$)) return cls[$cache$];
    const held = $subject(`$Formula.${cls?.name ?? 'anonymous'}`);
    Object.defineProperty(cls, $cache$, { value: held, configurable: true });
    return held;
}

function seed(cls: any): void {
    for (const ancestor of branch(cls).slice(1).reverse()) {
        if (seeding.has(ancestor)) continue;
        if (Object.prototype.hasOwnProperty.call(ancestor, $$template$$)) continue;
        seeding.add(ancestor);
        try { new ancestor(); } finally { seeding.delete(ancestor); }
    }
}

function said(node: unknown): string {
    if (node == null || node === true || node === false) return '';
    if (typeof node === 'string') return node;
    if (typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(said).join('');
    const props = (node as any)?.props;
    return props && 'children' in props ? said(props.children) : '';
}

function missing(formula: any, asked: string, names: string[]): string {
    const whose = formula[$type$]?.name ?? 'a formula';
    return `${whose} stands for nothing called ${JSON.stringify(asked)} — it stands for ${names.join(', ')}.`;
}

export class $Chemical extends $Particle {
    [resolve] = true;
    [formula]: boolean | 'new' = false;
    $pid?: string;
    protected _persist = false;

    get [persist](): boolean { return this._persist; }
    set [persist](persist: boolean) {
        if (this._persist && !persist) hydration.clear(this);
        this._persist = persist;
        if (persist) {
            if (!(this as any)[$formed$]) {
                (this as any)[$formed$] = true;
                const was = (this as any)[$rendering$];
                (this as any)[$rendering$] = true;
                // A recall is setup. It is not a change of the fields, and it does not render the page: a
                // hydrated page has the markup that the server wrote. A chemical that recalled values while
                // hydrating therefore requests a render at mount, and only if it recalled a value.
                try { if (hydration.overwrite(this)) (this as any)[$recall$] = true; } finally { (this as any)[$rendering$] = was; }
            }
            hydration.changed(this);
        }
    }

    get [$cache$]() { return catalogueOf((this as any)[$type$]); }

    [$keyOf$](written: unknown): string | undefined {
        const read = said(written).trim();
        return read === '' ? undefined : read;
    }

    protected [cache](key?: string): void {
        const chain = branch((this as any)[$type$]);
        const ref = key === undefined ? standing : { $ref: key };
        Object.defineProperty(this, $isTemplate$, { value: true, configurable: true });
        for (const cls of chain) {
            const held = catalogueOf(cls);
            if (held.$find(ref) !== undefined) continue;
            held.$index(ref, this);
            if (key === undefined) continue;
            const names: string[] = held.$find(kept) ?? [];
            names.push(key);
            held.$index(kept, names);
        }
    }

    [$formula$](element: React.ReactElement, asker?: any): any {
        if (!this[formula] || !this[resolve]) return undefined;
        seed((this as any)[$type$]);
        const key = (this as any)[$keyOf$]((element.props as any)?.children);
        if (key === undefined) return undefined;
        const held = catalogueOf((this as any)[$type$]);
        const found = held.$find({ $ref: key }) ?? held.$find(standing);
        if (found) {
            // The mark is set on the template, and every derivative reads it through
            // the prototype chain. A symbol property is never bonded, so this write
            // does not trigger the render of another chemical.
            found[resolved] = true;
            const component = found[$resolveComponent$]();
            return asker ? withAsker(asker, () => $(component)) : component;
        }
        const names: string[] = held.$find(kept) ?? [];
        if (names.length === 0) return undefined;
        throw new Error(missing(this, key, names));
    }
    [$remove$] = false;

    // The facade that the scope resolved. `facade` is the declaration of the class.
    // `$facade` is the component that the walk resolved for the declaration at the
    // place of the element. It is a prop for the same reason as every `$` member:
    // its value comes from outside the chemical.
    $facade?: any;
    [$facade$]?: $Chemical;
    [$facades$]() { return facadesOf(this); }
    [$synthesis$]!: $Synthesis<any>;
    [$lastProps$]: any;

    get [$isBound$]() { return this == this?.[$component$]?.$chemical; }

    [$catalyst$]!: $Chemical;
    get [$isCatalyst$]() { return this == this[$catalyst$]; }

    [$$parent$$]?: $Chemical;
    get [$parent$](): $Chemical | undefined { return this?.[$$parent$$]; }
    // Joining a catalyst graph: this setter replaces the default $Particle
    // reaction of this chemical with one that shares the reaction system of the
    // catalyst, so writes to this chemical propagate through the tree of the
    // parent. The default reaction created in $Particle.constructor is correct
    // for a chemical with no parent. This setter changes the reaction when the
    // chemical becomes part of a composition.
    set [$parent$](parent: $Chemical) {
        parent = parent || this;
        const wasCatalyst = this[$isCatalyst$];
        this[$$parent$$] = parent;
        if (!wasCatalyst && this[$$parent$$] == this) {
            this[$catalyst$] = this;
            this[$reaction$] = new $Reaction(this);
        } else {
            this[$catalyst$] = parent[$catalyst$];
            this[$catalyst$][$reaction$].add(this);
        }
    }

    declare [children]: ReactNode;

    get parent(): $Chemical | undefined { return this[$parent$]; }
    set parent(parent: $Chemical) { this[$parent$] = parent; }


    [$resolveComponent$](): Component<any> {
        if (Object.prototype.hasOwnProperty.call(this, $component$)) return this[$component$]!;
        if (this[$isTemplate$]) {
            this.assertViewConstructors();
            this[$template$][$molecule$].reactivate();
        }
        const component = $lift(this, undefined, true) as any;
        component.$bind = (parent?: $Chemical) => bind(this, parent);
        this[$component$] = component;
        return this[$component$]!;
    }

    [$deriveInit$]() {
        this[$molecule$] = new $Molecule(this);
        this[$synthesis$] = new $Synthesis(this);
    }

    constructor() {
        super();
        this[$$parent$$] = this;
        this[$catalyst$] = this;
        this[$synthesis$] = new $Synthesis(this);
    }

    view(): ReactNode {
        return this[$children$];
    }

    // Wrapping is done for each instance, and frame() is the method in which a
    // particle wraps its rendered output. A chemical that declares a facade
    // renders inside the facade. The wrapping is done here, on the derivative of
    // one mount, so each mount site decides separately and no element needs a
    // mark.
    //
    // The facade receives this instance as `of` and the rendered output of this
    // instance as its children. There is one object, so the values that the
    // interface reads and writes are the values on the screen. `of` is an
    // ordinary prop because React's createElement copies its config with
    // for...in, which skips symbol keys, so this method cannot use the channel
    // for written arguments.
    //
    // No facade calls the view again, so a stack of facades ends, and each
    // facade receives the chemical and not the facade inside it.
    override frame(drawn: ReactNode): ReactNode {
        if (this[$isTemplate$]) return super.frame(drawn);
        // The facade that the scope resolved replaces the declaration of the class.
        // null means that the walk found the chemical already inside a facade.
        // undefined means that the walk resolved nothing, so the declaration applies.
        const wearing = this.$facade === null ? noFacades
            : this.$facade ? [this.$facade] : facadesOf(this);
        if (wearing.length === 0) return super.frame(drawn);
        let out: ReactNode = super.frame(drawn);
        const outermost = dress(this, wearing[0]);
        for (let at = wearing.length - 1; at >= 0; at--) {
            const held = at === 0 ? outermost : dress(this, wearing[at]);
            // The assignment also moves to the facade. A facade exists so that callers
            // refer to the facade and not to the chemical that it represents. The
            // outermost facade therefore receives the `on` prop and assigns itself, so
            // no later code needs a case for a chemical that has a facade.
            const carries = at === 0 ? { of: this, on: this.$on, children: out } : { of: this, children: out };
            out = React.createElement(held.component, carries as any);
        }
        this[$facade$] = outermost.chemical;
        return out;
    }

    protected [$bond$]() {
        this[$molecule$].reactivate();
        this[$synthesis$].bond({ children: this[$children$] });
        this[$molecule$].reactivate();
    }

    [$props$](): any {
        const $this = this as any;
        const props: Record<string, any> = this[$children$] ?
            { key: this[$symbol$], children: this[$children$] } :
            { key: this[$symbol$] };
        const seen = new Set<string>();
        for (const bond of this[$molecule$].bonds.values())
            if ($Reflection.isSpecial(bond.property)) {
                seen.add(bond.property);
                if (framework.has(bond.property)) continue;
                const value = $this[bond.property];
                if (value !== undefined) props[bond.property.slice(1)] = value;
            }
        for (const key of Object.keys($this)) {
            if (seen.has(key)) continue;
            if (!$Reflection.isSpecial(key) || framework.has(key)) continue;
            const value = $this[key];
            if (value !== undefined) props[key.slice(1)] = value;
        }
        return props;
    }

    $new(): this {
        const clone = super.$new();
        if (this[$$parent$$] && this[$$parent$$] !== this) {
            clone[$parent$] = this[$$parent$$]!;
        }
        return clone;
    }

    [$destroy$]() {
        if (this[$isTemplate$] || this[$isBound$]) return;
        this[$$parent$$] = undefined as any;
        this[$molecule$]?.destroy();
        this[$reaction$]?.destroy();
        // A scope is released together with the chemical that owns it. `$deref` is
        // the only release in this design, and it exists to prevent one leak: a
        // published component that retains its children forever.
        if (Object.prototype.hasOwnProperty.call(this, $registry$)) (this as any)[$registry$]?.$deref?.();
        this[$destroyed$] = true;
    }

    private assertViewConstructors(prototype?: any) {
        if (!prototype) prototype = Object.getPrototypeOf(this[$template$]);
        if (!prototype || prototype === $Chemical.prototype) return;
        const className = prototype.constructor.name;
        const thisConstructor = prototype[className];
        if (thisConstructor && typeof thisConstructor !== 'function')
            throw new Error(`The ${className} class has property ${className} but it's not a function`);
        this.assertViewConstructors(Object.getPrototypeOf(prototype));
    }
}

// Sentinel: $isChemicalBase$ marked $Chemical.prototype so that $Molecule can
// stop its prototype walk at the framework boundary without importing
// $Chemical. It is now on $Particle.prototype (the framework root for
// reactive entities), and $Chemical inherits it.

// bind(chemical, parent?) creates a bound child instance of a chemical.
export function bind<T extends $Chemical>(chemical: T, parent?: $Chemical): Component<T> {
    const template = chemical[$template$];
    const child = Object.create(template) as T;
    assign(child);
    child[$cid$] = $Particle[$$getNextCid$$]();
    child[$symbol$] = $Particle[$$createSymbol$$](child);
    child[$molecule$] = new $Molecule(child);
    child[$synthesis$] = new $Synthesis(child);
    child[$phases$] = new Map($phaseOrder.map(p => [p, []]));
    child[$phase$] = 'setup';
    if (parent) child[$parent$] = parent;
    const component = $lift(child) as any;
    component.$bind = (p?: $Chemical) => bind(child, p);
    Object.defineProperty(component, '$', { get: () => child, configurable: true });
    child[$component$] = component;
    return component;
}

// ===========================================================================
// Wrapped chemicals: $Function$, $Html$, $Include
// ===========================================================================

export class $Function$<P = any> extends $Chemical {
    private _component: React.FC<P>;
    get __$Function() { return this._component; }
    get __name() { return this.__$Function.name; }

    constructor(component: React.FC<P>) {
        super();
        this._component = component;
    }

    // The function component is called inside the render of this chemical and is
    // never rendered as its own element. Its reads are therefore reads of this
    // render, and this chemical renders again when a value that it read changes.
    // The hooks of the function belong to this component, so the component is
    // always called, because the memo would skip the hooks, and its view never
    // runs in the settle pass of an effect.
    [memoize] = false;
    [$hooks$] = true;

    view() {
        return (this._component as any)((this as any)[$props$]());
    }
}

// The tags that flow inline within a block of text. A tag that is not in this set
// is a block. Raw strings and numbers are also inline, and isInline handles them
// directly: $Block receives them unchanged, so they have no type.
const $inlineTypes = new Set<string>([
    'a', 'abbr', 'b', 'bdi', 'bdo', 'cite', 'code', 'data', 'dfn', 'em', 'i',
    'kbd', 'mark', 'q', 's', 'samp', 'small', 'span', 'strong', 'sub', 'sup',
    'time', 'u', 'var', 'wbr']);

// The chemical of a tag. It renders its content inside the element of that tag.
export class $Html$<T extends $HtmlTag = any> extends $Chemical {
    get type() { return this._type; }
    protected _type: T;

    constructor(type: T) {
        super();
        this._type = type;
        this[inline] = $inlineTypes.has(type as string);
    }

    view(): ReactNode {
        return React.createElement(this._type as any, (this as any)[$props$]());
    }
}

// $Block is the only type of content, and the only argument that a bond
// constructor receives for prose: a longest run of inline content collected into
// one argument.
//
// A block is its contents and not a wrapper around them, so it renders them
// directly. It stores each element as it is in the source (a raw string, a raw
// number or a whole chemical), because wrapping the raw elements made prose and
// a written element indistinguishable to later code.
//
// Every operation below returns a block, without exception. The result of one
// operation can therefore be the input of another, so a caller composes
// operations and never receives an array from which it must construct a block
// by hand. The operations are over blocks and not over elements. A caller that
// needs one element searches `elements`, which needs no other member.
export class $Block extends $Html$<'block'> {
    $elements?: $Inline[];
    get elements(): $Inline[] { return this.$elements ?? []; }
    get length(): number { return this.elements.length; }

    constructor() {
        super('block');
    }

    [Symbol.iterator](): IterableIterator<$Inline> {
        return this.elements[Symbol.iterator]();
    }

    filter(match: (piece: $Inline, at: number) => boolean): $Block {
        return block(this.elements.filter(match));
    }

    map(pick: (piece: $Inline, at: number) => $Inline): $Block {
        return block(this.elements.map(pick));
    }

    flatMap(pick: (piece: $Inline, at: number) => $Inline[]): $Block {
        return block(this.elements.flatMap(pick));
    }

    // A fold returns a block like every other operation here, so its accumulator is
    // a block and its default seed is an empty block. No operation on a block
    // returns an array.
    reduce(fold: (held: $Block, piece: $Inline, at: number) => $Block, seed = new $Block()): $Block {
        return this.elements.reduce(fold, seed);
    }

    // Concatenation combines its arguments into one new block and never modifies the
    // blocks that it reads. A block argument contributes its elements and is not
    // added as one element.
    //
    // A bond constructor uses this member. An assignment to `$elements` is a write
    // to a live chemical while its own tree is under construction, and that type of
    // write has caused a defect in this codebase twice.
    concat(...elements: $Inline[]): $Block {
        return block(elements.reduce<$Inline[]>(
            (held, piece) => held.concat(piece instanceof $Block ? piece.elements : piece),
            this.elements));
    }

    override view(): ReactNode {
        return this.elements.map((piece, at) =>
            typeof piece === 'object' ? React.createElement($(piece) as any, { key: at }) : piece);
    }
}

// The type of an element of a block. It is declared once, so the union is in one place.
export type $Inline = string | number | $Chemical;

function block(elements: $Inline[]): $Block {
    const made = new $Block();
    made.$elements = elements;
    return made;
}

// Returns the chemical for a tag. `block` is the only tag with its own behavior,
// so it has a class and not a condition inside $Html$.
function htmlFor(type: string): $Html$ {
    return type === 'block' ? new $Block() : new $Html$(type as any);
}

export class $Include extends $Chemical {
    view(): ReactNode {
        return this[$children$];
    }
}


export function $wrap<P>(Component: React.FC<P>): any {
    if (typeof Component !== "function")
        throw new Error(`Expected a function component, got ${Component}`);
    return new $Function$(Component);
}

// $Eval is a temporary host whose bond constructor captures the one child that it
// receives. `$(<Word/>)` runs the real synthesis over the element and returns the
// resulting instance. It reuses the dispatch of process() (chemical, HTML,
// function component, text) and has no second binding path.
// $written$ is the key of the written arguments, which go directly to a bond
// constructor. The key is a symbol, so it cannot collide with a prop of an
// author, and `for...in` does not enumerate it, so it is never assigned to the
// chemical as a prop.
const $written$ = Symbol('$Chemistry.written');

class $Eval extends $Chemical {
    result: any;
    parentFor?: $Chemical;
    $Eval(...parts: any[]) { this.result = parts.length === 1 ? parts[0] : parts; }
    view(): ReactNode { return null; }
}

function evalElement(element: React.ReactElement, parent?: $Chemical, written?: any[]): any {
    const host = new $Eval();
    host.parentFor = parent;
    // The element keeps its own props, and the written arguments are added beside
    // them. This code does not use cloneElement: cloneElement copies props with
    // `for...in`, which does not enumerate a symbol, so it dropped the key without an error.
    const described = written?.length
        ? { ...element, props: { ...(element.props as object), [$written$]: written } } as React.ReactElement
        : element;
    (host as any)[$synthesis$].bond({ children: described });
    return host.result;
}

// ===========================================================================
// $Chemistry: the callable type with several call forms, exported as `$`.
//
// Overloads:
//   $(props)              JSX:    <$>...</$> renders a fragment.
//   $(chemical)           inst:   returns $Component<T>.
//   $(particle)           inst:   returns $Element<T>.
//   $($ChemicalClass)     class:  Component<T> if empty ctor; else
//                                 (...args) => Component<T>.
//   $($ParticleClass)     class:  Element<T> if empty ctor; else
//                                 (...args) => Element<T>.
//
// Empty or with arguments refers to the arity of the JS constructor, not of the
// bond constructor. `$` has no `.foo` members yet. The namespace is reserved.
// ===========================================================================

// The options that narrow a registration: its reach, the class of asker that it
// applies to, and whether one instance serves every mount (`single`). A
// registration without options applies to the scope and its progeny and derives
// an instance for each mount. The string `'single'` is the short form of the last
// option, and this interface combines it with the other two.
export interface $Narrowing {
    reach?: 'self' | 'progeny';
    asker?: abstract new (...args: any[]) => any;
    single?: boolean;
}

interface $Chemistry {
    // Eval with a kind: $(<Cover>…</Cover>, Cover) returns a $Cover, and the
    // compiler checks it. $<$Cover>(…) is only an assertion: $<$Cover>(<Section/>)
    // compiles without an error, because JSX erases the chemical and the `type` of
    // the element is `any`. A component is not erased: Cover is Component<$Cover>,
    // so the second argument binds T, and the markup still checks its own children.
    // This overload precedes the eval overload below, which a component as the
    // second argument never matches.
    <T extends $Chemical>(element: React.ReactElement, kind: Component<T>): T;
    // Eval: $(<Word/>) evaluates a description and returns the live instance. The
    // default type is `any`, which is accurate: JSX erased the real type, and the
    // result is assigned to a slot that already has a type. $<$Word>(<Word/>)
    // narrows it. This overload must precede the props overload, which an element
    // matches structurally.
    // The other arguments go to the bond constructor of the instance:
    // `$(<Sentence prop="x"/>, ...written)` keeps the props of the element and
    // composes the arguments. A composition is therefore built from the written
    // values themselves and not from their text. The second position used to be a
    // parent. It had two callers, which now set the parent in another way, and a
    // composition that needs its contents is much more common.
    <T = any>(element: React.ReactElement, ...written: (string | number | $Chemical)[]): T;
    (props: { children?: ReactNode; key?: any }): ReactNode;
    <T extends $Chemical>(chemical: T): $Component<T>;
    <T extends $Particle>(particle: T): $Element<T>;
    <T extends $Chemical>(klass: new () => T): Component<T>;
    <T extends $Particle>(klass: new () => T): Element<T>;
    <T extends $Chemical, A extends any[]>(klass: new (...args: A) => T): (...args: A) => Component<T>;
    <T extends $Particle, A extends any[]>(klass: new (...args: A) => T): (...args: A) => Element<T>;
    // The representative as the first argument: returns a new component derived
    // from the given component. The scope of the new component falls back to the
    // scope of the given one. `$` cannot be an element, a chemical or a
    // constructor, so this overload cannot shadow an overload above it.
    <T extends $Particle>(representative: $Chemistry, component: Component<T>): Component<T>;
    <T extends $Particle>(representative: $Chemistry, element: Element<T>): Element<T>;
    // Resolve: returns the component to render at this place. The overload
    // preserves the type, so the caller does not see a substitution, and a
    // replacement must be a subclass.
    <T extends $Particle>(component: Component<T>): Component<T>;
    <T extends $Particle>(element: Element<T>): Element<T>;
    // A plain function component is wrapped once and the wrapper is cached, so it
    // can be resolved and replaced like any other component. It has no chemical
    // class of its own, so the return type is `Component<any>`, which is accurate.
    <P>(fc: React.FC<P>): Component<any>;
    // The representative as the last argument: returns the chemical of a component.
    // This form is rare. It is for debugging and test harnesses, and consumer code does not call it.
    <T extends $Particle>(component: Component<T> | Element<T>, representative: $Chemistry): T;
    // Register: `$(A,B)(C)` means "for A, a B is a C". Every form of
    // registration names a scope.
    <A extends $Particle, B extends $Particle>(
        scope: Component<A> | Element<A>,
        requested: Component<B> | Element<B>
    ): <C extends B>(replacement: Component<C> | Element<C>, options?: $Narrowing | 'single') => Component<C> | Element<C>;
    // The same overload, for scopes or parts that are plain function components.
    (scope: Component<any> | Element<any> | React.FC<any>, requested: React.FC<any>):
        (replacement: React.FC<any> | Component<any> | Element<any>, options?: $Narrowing | 'single') => any;
    // HTML element catalogue: `$('div')` creates a reactive $Html$ chemical for
    // the tag on first use, caches its Component and returns it. `$('div', X)`
    // registers `X` as the override for that tag, and later lookups return the
    // override.
    <K extends keyof JSX.IntrinsicElements>(tag: K): Component<$Html$<K>>;
    <K extends keyof JSX.IntrinsicElements>(tag: K, override: any): any;
    // Hydration: `$(pid)` returns the live chemical that is enrolled under that
    // persistence id, or undefined if none is alive. The pid is checked before the
    // HTML catalogue, so a pid that is also a tag name takes precedence. Give a pid
    // a name that is not a tag name.
    (pid: string): any;
}

// HTML catalogue: a lazy registry of one Component for each tag name. An entry is
// created on the first `$('div')`, and `$('div', CoolDiv)` overrides it.
const $catalogue = new Map<string, any>();

// ===========================================================================
// The representative: `$` as an argument, and the scoping that it selects.
//
// A component is a scope. Its registrations are in a catalogue on the chemical
// that it wraps. The derivative of one mount reads the catalogue of its
// template through the prototype chain, and the catalogue of a derived scope
// is the `$new()` of the catalogue of its parent. The fallback is therefore
// the recursive `$find` of the catalogue and not a walk in this file. The only
// walk in this file is over the composition lineage, because that lineage is
// dynamic.
// ===========================================================================

// Returns the chemical that a chemical is derived from, or undefined for a
// template. The `.prototype` of a class has an own `constructor` property, and
// a chemical never has one.
function derivedFrom(chemical: any): any {
    const proto = Object.getPrototypeOf(chemical);
    if (!proto || Object.prototype.hasOwnProperty.call(proto, 'constructor')) return undefined;
    return proto;
}

const $wrappers = new WeakMap<Function, any>();

function wrapped(fn: any): any {
    if (!fn || typeof fn !== 'function') return fn;
    if (fn.$chemical) return fn;
    if (typeof fn.prototype?.view === 'function') return fn;
    let made = $wrappers.get(fn);
    if (!made) {
        made = ($wrap(fn) as any)[$resolveComponent$]();
        $wrappers.set(fn, made);
    }
    return made;
}

function reference(component: any): any {
    if (!component[$reference$])
        component[$reference$] = { $ref: `$Chemistry.component[${$Particle[$$getNextCid$$]()}]` };
    return component[$reference$];
}

function registry(chemical: any): any {
    if (Object.prototype.hasOwnProperty.call(chemical, $registry$)) return chemical[$registry$];
    const from = derivedFrom(chemical);
    const held = from ? registry(from).$new() : $subject(String(chemical[$symbol$]));
    Object.defineProperty(chemical, $registry$, { value: held, configurable: true });
    return held;
}

// Each record of entries has the catalogue that owns it as `owner`. `$find`
// searches the chain of topics, so without the owner a registration would
// append to the record of a parent and copy that record into the derived
// scope. Shadowing would become merging, which is the opposite of the
// behavior of a derived scope.
function entriesOf(held: any, key: any, own: boolean): any[] {
    const record = held?.$find(key);
    if (!record) return [];
    if (own && record.owner !== held) return [];
    return record.entries;
}

// The more specific entry is chosen, and specificity is an explicit score: an
// entry with an asker outranks an entry without one, and the reach `self`
// outranks the reach `progeny`. Among entries with the same score, the later
// registration is chosen.
function chosen(entries: any[], asker: any, depth: number): any {
    let best: any;
    let rank = -1;
    for (const entry of entries) {
        if (entry.reach === 'self' && depth > 0) continue;
        if (entry.asker && !(asker instanceof entry.asker)) continue;
        const score = (entry.asker ? 2 : 0) + (entry.reach === 'self' ? 1 : 0);
        if (score >= rank) { rank = score; best = entry; }
    }
    return best?.replacement;
}

// Returns the registration for one chemical. It searches the catalogue of the
// chemical, which already includes its derivation chain, and then the class
// chain: the scope of the template of each superclass. A subclass therefore
// inherits the registrations of the classes that it extends.
function registered(chemical: any, key: any, asker: any, depth: number): any {
    const own = chosen(entriesOf(chemical[$registry$], key, false), asker, depth);
    if (own !== undefined) return own;
    let cls = Object.getPrototypeOf(chemical[$type$]);
    while (cls && cls.name) {
        const template = cls[$$template$$];
        const found = chosen(entriesOf(template?.[$registry$], key, false), asker, depth);
        if (found !== undefined) return found;
        cls = Object.getPrototypeOf(cls);
    }
    return undefined;
}

// Searches the asker first, then each parent in the composition lineage. If no
// registration is found, it returns the argument, because the default
// component is never in a catalogue.
function askedFor(component: any): any {
    const asker = currentAsker();
    if (!asker) return component;
    const key = component[$reference$];
    if (!key) return component;
    let chemical: any = asker;
    let depth = 0;
    const seen = new Set<any>();
    while (chemical && !seen.has(chemical)) {
        seen.add(chemical);
        const found = registered(chemical, key, asker, depth);
        if (found !== undefined) return found;
        const up = chemical[$parent$];
        chemical = up === chemical ? undefined : up;
        depth++;
    }
    return component;
}

// Configuration is rejected during a render, which means inside a bond
// constructor or a view. A handler has an asker so that it can resolve, and it
// runs after the paint, so a handler can configure. A scope that changed
// during a paint would resolve one component in two ways in one frame.
function configuring(act: string) {
    if (!drawing()) return;
    const asker = currentAsker();
    const name = asker?.[$type$]?.name || 'a chemical';
    throw new Error(
        `\n$Chemistry: ${act} during a render.\n\n` +
        `  ${name} was being drawn when this ran.\n` +
        `  Configuration belongs before anything renders — in a configuration\n` +
        `  module, not inside a view, a bond constructor or a handler.\n`
    );
}

// `$(A,B)(C)` means: for A, a B is a C. `(C, {reach: 'self'})` limits the
// registration to lookups by A itself and excludes its progeny.
// `(C, {asker: $Class})` limits it to lookups by an instance of that class.
// The form without options also applies to the progeny, because otherwise a
// registration would have to name every class between the scope and the part.
function registrar(scope: any, requested: any) {
    return (replacement: any, options?: $Narrowing | 'single') => {
        configuring('a registration arrived');
        const held = registry(scope.$chemical);
        const key = reference(wrapped(requested));
        const narrowing = options === 'single' ? { single: true } : options;
        replacement = narrowing?.single ? single(wrapped(replacement)) : wrapped(replacement);
        const entries = entriesOf(held, key, true).slice();
        entries.push({ replacement, reach: narrowing?.reach ?? 'progeny', asker: narrowing?.asker });
        held.$index(key, { owner: held, entries });
        redrawn(scope.$chemical);
        return replacement;
    };
}

// A registration renders again the chemicals that it applies to, and only
// mounted chemicals. A scope reacts its mounted derivatives, and React
// propagates the update to their progeny, because the view of a parent creates
// the elements of its children again. The root scope of a class is a
// registration for the type: it reacts every mounted instance of the type,
// including instances of subclasses, because a subclass inherits the
// registrations of its base class. react() does nothing for a chemical
// without an update handle, so this function does nothing before a render
// context exists, as intended. A registration is rejected during a render,
// so the update never happens in the middle of a render.
function redrawn(chemical: any): void {
    if (!chemical) return;
    if (chemical[$isTemplate$]) {
        const cls = chemical[$type$];
        $Reaction.redraw((one: any) => one instanceof cls);
        return;
    }
    $Reaction.redraw((one: any) => one === chemical || Object.getPrototypeOf(one) === chemical);
}

// A `single` registration: for A, a B is one shared instance of C. A class
// component derives an instance for each mount. A component created from an
// existing instance is that instance at every mount, which is the instance
// form of `$`. A single registration therefore creates one instance, bonds it
// once through its own component, and returns that component. Every lookup
// returns the same component, the bond constructor never runs again, and
// every mount reads the values written to the one instance. The instance is
// created here, at configuration, which is the only time when a registration
// is accepted, and never during a render. A component that already
// represents one instance (an existing instance, or the wrapper of a plain
// function) is returned unchanged.
function single(component: any): any {
    const template = component?.$chemical;
    if (!template?.[$isTemplate$]) return component;
    const one = new (template[$type$])();
    const One = $(one);
    $(React.createElement(One));
    return One;
}

// $($,Component) returns a new component derived from the given component.
// The scope of the new component falls back to the scope of the given one. The
// chemical is derived, so it inherits state in the same way, and it is its own
// template, so it still derives an instance for each mount.
function derive(component: any): any {
    configuring('a scope was created');
    const from = component.$chemical;
    registry(from);
    const child = Object.create(from);
    child[$cid$] = $Particle[$$getNextCid$$]();
    child[$symbol$] = $Particle[$$createSymbol$$](child);
    child[$template$] = child;
    child[$molecule$] = new $Molecule(child);
    child[$synthesis$] = new $Synthesis(child);
    child[$phases$] = new Map($phaseOrder.map(p => [p, []]));
    child[$phase$] = 'setup';
    child[$$parent$$] = child;
    child[$catalyst$] = child;
    child[$reaction$] = new $Reaction(child);
    const derived = $lift(child, undefined, true) as any;
    derived.$bind = (p?: $Chemical) => bind(child, p);
    child[$component$] = derived;
    return derived;
}

// $Chemistry$ is one class, and its view is the dispatch. The view is typed `any`
// so that the runtime can be dynamic. The types at a call site come from the
// `$Chemistry` interface, which is the declared type of `$`.
class $Chemistry$ extends $Chemical {
    view(arg?: any): any {
        // The representative in the first position: `$($,Component)`. `$` is
        // one object with no `$chemical`, so a comparison by identity cannot
        // match any other argument.
        if (arg === ($ as any)) return derive(arguments[1]);

        // Fast path for JSX usage: null or undefined, or a plain object that is
        // empty (<$ />) or has children (<$>...</$>).
        if (arg == null ||
            (Object.getPrototypeOf(arg) === Object.prototype &&
            (Object.keys(arg).length === 0 || 'children' in arg))
        ) {
            const children = React.Children.toArray(arg?.children);
            return React.createElement(React.Fragment, null,
                ...children.map((child, i) => {
                    if (React.isValidElement(child)) {
                        // The key is the symbol of the chemical and the position, so
                        // siblings that share one template chemical do not collide.
                        const chemical = (child.type as any)?.$chemical;
                        const key = chemical
                            ? `${chemical[$symbol$]}.${i}`
                            : child.key || `${i}`;
                        return React.cloneElement(child as React.ReactElement<any>, { key });
                    }
                    return child;
                })
            );
        }

        // Eval form: $(<Word>hello</Word>) evaluates a description (an element)
        // into a live instance, through the same synthesis that binds the
        // children of a bond constructor. The erased type is $Chemical, and
        // $<$Word>(...) narrows it. An instance created inside an <X> is a
        // child of X. The asker is set around the bond constructor, the view
        // and an augmented handler. It is the chemical in which `$` is running,
        // and the evaluated instance has the asker as its parent. Outside those
        // three, there is no asker and the instance is a root.
        // A component passed after the markup identifies the kind and is not
        // written content. $(<Cover>…</Cover>, Cover) is checked by the compiler
        // and is not an assertion. Cover only supplies the type.
        if (React.isValidElement(arg)) {
            const rest = Array.prototype.slice.call(arguments, 1);
            const written = rest.filter((one: any) => !(typeof one === 'function' && one.$chemical));
            const asker = currentAsker();
            return evalElement(arg as React.ReactElement, asker instanceof $Chemical ? asker : undefined, written);
        }

        // Instance form: the particle or chemical already exists. Reusing it
        // means rendering its view, optionally with overridden props. The bond
        // constructor does not run again: this path goes through $lift, which
        // skips $bond(). The result is cached for each instance, so the identity
        // of the React component is stable across calls of $(x).
        if (isParticle(arg)) {
            const inst = arg as any;
            if (Object.prototype.hasOwnProperty.call(inst, $lifted$)) return inst[$lifted$];
            return inst[$lifted$] = $lift(arg);
        }

        // A plain function component is also a component: it is a function whose
        // props are its parameters, and it can have side effects and no visual
        // output. It is wrapped once and the wrapper is cached, so it can be
        // resolved, registered and replaced like any other component.
        if (typeof arg === 'function' && !(arg as any).$chemical && typeof (arg as any).prototype?.view !== 'function') {
            arg = wrapped(arg);
        }

        // The argument is a component. The result depends on the second
        // argument. With no second argument, the component is resolved in the
        // scope that is rendering. With the representative, the result is the
        // chemical of the component. With another component, the result is a
        // registrar: `$(A,B)(C)`.
        if (typeof arg === 'function' && (arg as any).$chemical) {
            const second = arguments[1];
            if (second === undefined) return askedFor(arg);
            if (second === ($ as any)) return (arg as any).$chemical;
            return registrar(arg, second);
        }

        // String argument: a pid first, then the HTML catalogue. `$(pid)`
        // returns the live chemical enrolled under that persistence id.
        // `$('div')` returns the cached Component for that tag and creates it
        // on first use. `$('div', X)` registers X as the override for that tag.
        if (typeof arg === 'string') {
            const override = arguments[1];
            if (override !== undefined) {
                $catalogue.set(arg, override);
                // A global registration renders every mounted chemical again,
                // because any of them may have resolved this tag.
                $Reaction.redraw(() => true);
                return override;
            }
            const recalled = hydration.recollect(arg);
            if (recalled !== undefined) return recalled;
            if (!/^[a-z][a-z0-9-]*$/.test(arg)) return undefined;
            let cached = $catalogue.get(arg);
            if (!cached) {
                cached = htmlFor(arg)[$resolveComponent$]();
                $catalogue.set(arg, cached);
            }
            return cached;
        }

        // Class form: the arity of the JS constructor selects the return type.
        if (typeof arg === 'function') {
            const cls = arg as any;
            if (cls.length === 0) {
                // The lookup on the static prototype chain can find the template of
                // an ancestor, so this code verifies that the template is an instance of this class.
                let template = cls[$$template$$];
                if (!template || !(template instanceof cls)) {
                    templating(cls, () => new cls());
                    template = cls[$$template$$];
                }
                return template[$resolveComponent$]();
            }
            return (...args: any[]) => new cls(...args)[$resolveComponent$]();
        }

        // The argument is not recognized. Returning null is safer than entering the JSX path again.
        return null;
    }
}

export const $ = new $Chemistry$().view as any as $Chemistry;

// The walk resolves a facade in the scope of the chemical that wrote the
// element, and it resolves through `$` like all other code. `$` is passed to
// the walk here, so the walk imports nothing from this layer.
asking((component: any) => ($ as any)(component));
