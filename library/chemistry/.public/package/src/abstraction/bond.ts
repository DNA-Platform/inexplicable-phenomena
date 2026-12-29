import {
    $cid$, $type$, $backing$, $rendering$, $reaction$, $phase$, $isChemicalBase$, looks
} from "../implementation/symbols";
import { currentScope, withScope, diffuse, withAsker, noteRead, wakeReaders } from "../implementation/scope";
import { hydration } from "../implementation/hydration";
import { $reinit$, $original$, $represented$ } from "../implementation/symbols";
import { equivalent, snapshot } from '../implementation/reconcile';

// ===========================================================================
// $Reflection: property annotation system
// ===========================================================================

// Module-private decorator registries. Hidden from the public class surface
// so they can't be mutated externally.
const inertDecorators = new Map<any, Set<string>>();
const reactiveDecorators = new Map<any, Set<string>>();
const lookDecorators = new Map<any, Map<string, string>>();

// A decoration is registered by prototype and looked up along the prototype
// chain. The lookup stops at the base, which is the only prototype that has the
// marker as an own property, because every chemical inherits the marker.
function decorated(registry: Map<any, Set<string>>, chemical: any, property: string): boolean {
    for (let proto = chemical; proto && !Object.hasOwn(proto, $isChemicalBase$); proto = Object.getPrototypeOf(proto))
        if (registry.get(proto)?.has(property)) return true;
    return false;
}

export class $Reflection {
    chemical: any;
    property: string;
    get reactive(): boolean {
        return $Reflection.isReactive(this.property) ?
            !decorated(inertDecorators, this.chemical, this.property) :
            decorated(reactiveDecorators, this.chemical, this.property);
    }
    constructor(chemical: any, property: string) {
        this.chemical = chemical;
        this.property = property;
    }
    static isReactive(property: string): boolean {
        if (property === "constructor") return false;
        if (property.startsWith('_')) return false;
        if (!property.startsWith("$")) return true;
        return this.isSpecial(property);
    }
    static isSpecial(property: string): boolean {
        // The minimum is two characters: `$` and one identifier character. `>= 2`
        // makes single-letter user props such as `$v` and `$x` reactive. `> 2`
        // made them inert without an error.
        return property.length >= 2 &&
            property[0] === '$' &&
            property[1] !== "$" &&
            property[1] !== "_" &&
            property[1] === property[1].toLowerCase();
    }
}

export function inert() {
    return function (prototype: any, property: string) {
        let properties = inertDecorators.get(prototype);
        if (!properties) inertDecorators.set(prototype, properties = new Set());
        properties.add(property);
    };
}

export function reactive() {
    return function (prototype: any, property: string) {
        let properties = reactiveDecorators.get(prototype);
        if (!properties) reactiveDecorators.set(prototype, properties = new Set());
        properties.add(property);
    };
}

// @represented() marks a class with value semantics, which its toString expresses.
// An instance is snapshotted and compared by that string and not by reference,
// so a scope that reads an instance and changes its string renders again.
export function represented() {
    return function (constructor: Function) {
        (constructor.prototype as any)[$represented$] = true;
    };
}

// @look('github') gives a name to a look, so `look="github"` selects the same
// view as `look={1}`. The name is registered by prototype and looked up along the
// chain, so a subclass can name the look that it adds without changing the names
// of the base class.
export function look(name: string) {
    return function (prototype: any, member: string) {
        if (!looks.test(member))
            throw new Error(`@look names a look, and ${member} is not one — a look is view, $view, $$view, and onward.`);

        let named = lookDecorators.get(prototype);
        if (!named) lookDecorators.set(prototype, named = new Map());

        for (const [held, taken] of named)
            if (taken === name && held !== member)
                throw new Error(`${held} is already the look called ${name}, so ${member} cannot be.`);

        named.set(member, name);
    };
}

// Returns the name that @look gave a member. The lookup starts from an instance
// and follows its prototype chain, as the lookup of a decoration does.
export function lookName(chemical: any, member: string): string | undefined {
    let held = chemical;

    while (held) {
        const found = lookDecorators.get(held)?.get(member);
        if (found !== undefined) return found;
        held = Object.getPrototypeOf(held);
    }

    return undefined;
}

// ===========================================================================
// $Bond: structural metadata for a property
// ===========================================================================

export class $Bond<T = any, P = any> {
    get formed() { return this._formed; }
    protected _formed = false;
    get getter() { return this._getter; }
    protected _getter?: () => any;
    get setter() { return this._setter; }
    protected _setter?: (value: any) => void;
    get chemical() { return this._chemical; }
    protected _chemical: any;
    get property() { return this._property; }
    protected _property: string;
    get descriptor() { return this._descriptor; }
    protected _descriptor: PropertyDescriptor;
    protected _id?: string;
    get id() {
        if (!this._id)
            this._id = `${this._chemical[$type$]?.name}[${this._chemical[$cid$]}].${this._property}`;
        return this._id;
    }
    get isMethod() { return this._isMethod; }
    protected _isMethod = false;
    get isField() { return !this.isProperty && !this.isMethod; }
    get isProperty() { return this.getter !== undefined || this.setter !== undefined; }
    get isReadable() { return this.isField || this.getter !== undefined; }
    get isWritable() { return this.isField || this.setter !== undefined; }

    protected constructor(chemical: any, property: string, descriptor: PropertyDescriptor) {
        this._property = property;
        this._chemical = chemical;
        this._descriptor = descriptor;
    }

    form() {
        if (this.formed) return;
        this._formed = true;
        this._getter = this._descriptor.get;
        this._setter = this._descriptor.set;
        // A declared accessor is wrapped; a plain field is activated. Either
        // way the property participates in scope tracking.
        if (this.isProperty)
            wrap(this._chemical, this._property, this._getter, this._setter);
        else
            activate(this._chemical, this._property, this._descriptor.value);
    }

    // An instance that is not the template gets the bonds of the template through
    // double(). A field is already an own property of the instance. The wrapper of an
    // accessor is installed here, so that the instance has it as it has a field.
    double(chemical: any): $Bond {
        const bond = Object.create(this) as $Bond;
        bond._chemical = chemical;
        bond._id = undefined;
        if (this.isProperty) wrap(chemical, this._property, this._getter, this._setter);
        return bond;
    }

    // A chemical component stored in a member is a value, not a method. If it were
    // bound as a reagent, a read would return a callable wrapper and not the
    // component, which has no use: no code calls a component as a method.
    static isMethod(descriptor: PropertyDescriptor) {
        return typeof descriptor.value === 'function' && !(descriptor.value as any).$chemical;
    }

    // A field is never a reagent: a function stored in a field is its value, which can be set and is reactive.
    static create(chemical: any, property: string, descriptor: PropertyDescriptor, field = false): $Bond {
        return !field && $Bond.isMethod(descriptor) ?
            new $Reagent(chemical, property, descriptor) :
            new $Bond(chemical, property, descriptor);
    }
}

function backing(chemical: any): any {
    if (!Object.prototype.hasOwnProperty.call(chemical, $backing$)) {
        const parent = Object.getPrototypeOf(chemical)?.[$backing$] ?? null;
        Object.defineProperty(chemical, $backing$, {
            value: Object.create(parent),
            writable: false,
            enumerable: false,
            configurable: false,
        });
    }
    return chemical[$backing$];
}

// A derivative gets a copy of the fields of its template. The derivative has its
// own store from the start, with the values that the template had at derive: a
// value type is copied and a reference is shared. No read therefore returns a
// value from the template, and a later write to the template does not affect the
// derivative. A field initializer is part of the class constructor and runs once,
// on the template. A value type belongs in an initializer, and a reference that
// each instance must own is assigned in the bond constructor. A reference in an
// initializer is a mistake with a visible result: every mount shares one instance,
// and the property remains reactive. (`assign` is a proxy name. Doug has not
// approved it.)
export function assign(derived: any): void {
    if (Object.prototype.hasOwnProperty.call(derived, $backing$)) return;
    const from = Object.getPrototypeOf(derived)?.[$backing$];
    const store: any = Object.create(null);
    if (from) for (const key in from) store[key] = from[key];
    Object.defineProperty(derived, $backing$, {
        value: store,
        writable: false,
        enumerable: false,
        configurable: false,
    });
}

function activate(chemical: any, property: string, initial: any) {
    const store = backing(chemical);
    store[property] = initial;
    Object.defineProperty(chemical, property, {
        get() {
            if ((this as any)._persist && (this as any)[$reinit$]) (this as any)[$reinit$] = false;
            const value = this[$backing$]?.[property];
            const scope = currentScope();
            // A chemical is not dirty while it renders: it can become dirty only after
            // the render, so the scope of another chemical does not record a read of it.
            if (scope && !this[$rendering$]) scope.recordRead(this, property, value);
            noteRead(this);
            return value;
        },
        set(value) {
            if ((this as any)._persist && (this as any)[$reinit$]) return;
            const store = backing(this);
            // The comparison is by value, not by reference. equivalent() starts with
            // ===, so a scalar has the same cost as before. A new array or plain object
            // with the same content as the old one is not a change.
            if (equivalent(store[property], value)) return;
            store[property] = value;
            // A write during the render of the chemical itself is construction, and it is still a
            // change for the chemicals that read it: a facade follows the chemical that it represents.
            if (this[$rendering$]) { wakeReaders(this); return; }
            if ((this as any)._persist) hydration.changed(this);
            const scope = currentScope();
            if (scope) {
                scope.recordWrite(this, property);
            } else {
                this[$reaction$]?.react();
                diffuse(this);
            }
        },
        enumerable: true,
        configurable: true,
    });
}

// A declared accessor is wrapped in the same way as a field is activated: a read
// records the value of the getter in the scope, a set is a change unless the
// value of the getter is unchanged, and neither is recorded as a change while the
// chemical renders. The wrapper does not depend on the object that the accessor
// reads or writes. (`wrap` is a proxy name. Doug has not approved it.)
function wrap(chemical: any, property: string, getter?: () => any, setter?: (value: any) => void) {
    // The property is non-enumerable, as a class accessor is, so that a loop over own keys does not treat it as a field.
    const get = function (this: any) {
        const value = getter?.call(this);
        const scope = currentScope();
        if (scope && !this[$rendering$]) scope.recordRead(this, property, value);
        noteRead(this);
        return value;
    };
    // The wrapper stores the declared accessor under $original$, as an augmented handler
    // stores its function, so a scan of own names can distinguish it from a field.
    (get as any)[$original$] = getter ?? setter;
    Object.defineProperty(chemical, property, {
        get,
        set: setter && function (this: any, value: any) {
            const before = getter ? snapshot(getter.call(this)) : undefined;
            setter.call(this, value);
            if (this[$rendering$]) { wakeReaders(this); return; }
            if (getter && equivalent(getter.call(this), before)) return;
            const scope = currentScope();
            if (scope) {
                scope.recordWrite(this, property);
            } else {
                this[$reaction$]?.react();
                diffuse(this);
            }
        },
        enumerable: false,
        configurable: true,
    });
}

// $Reagent is a reactive method. A reagent takes part in a reaction or starts one:
// a call runs user code in a scope, and any state change that the code makes
// causes bonds to be formed again, which is the effect of a reaction on a chemical.
export class $Reagent extends $Bond {
    get action() { return this._action; }
    protected _action?: Function;
    get isPure() { return this._isPure; }
    protected _isPure: boolean;

    constructor(chemical: any, method: string, descriptor: PropertyDescriptor) {
        super(chemical, method, descriptor);
        this._isMethod = true;
        this._isPure = $Reflection.isSpecial(method);
    }

    form() {
        if (this.formed) return;
        this._formed = true;
        this._action = this._descriptor.value;
        const action = this._action!;
        const isPure = this._isPure;
        const cache = new WeakMap<any, Function>();
        Object.defineProperty(this._chemical, this._property, {
            get() {
                let bound = cache.get(this);
                if (bound) return bound;
                const self = this;
                let lastArgs: any[] | undefined;
                let lastResult: any;
                let hasRun = false;
                bound = function (...args: any[]) {
                    if (isPure && hasRun && argsMatch(lastArgs!, args)) {
                        return lastResult;
                    }
                    if (self[$rendering$] || self[$phase$] === 'setup') {
                        const result = withAsker(self, () => action.apply(self, args));
                        if (isPure) {
                            hasRun = true;
                            lastArgs = args;
                            lastResult = result;
                            if (result instanceof Promise) {
                                result.then(
                                    () => { self[$reaction$]?.react(); },
                                    () => {}
                                );
                            }
                        }
                        return result;
                    }
                    let result: any;
                    // A method resolves as the chemical that it belongs to, so a
                    // lookup returns the same result during a paint and outside one.
                    // The method does not run as a render, so it can still configure.
                    withScope(() => { result = withAsker(self, () => action.apply(self, args)); });
                    if (isPure) {
                        hasRun = true;
                        lastArgs = args;
                        lastResult = result;
                    }
                    if (result instanceof Promise) {
                        result.then(
                            () => { withScope(() => {}); if (isPure) self[$reaction$]?.react(); },
                            () => withScope(() => {})
                        );
                    }
                    return result;
                };
                cache.set(this, bound);
                return bound;
            },
            configurable: true,
            enumerable: false,
        });
    }
}

function argsMatch(a: any[], b: any[]): boolean {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
}

