import { $template$, $molecule$, $isChemicalBase$, looks } from "../implementation/symbols";
import { $Bond, $Reflection } from "./bond";

// Properties that apply to every particle, wherever they are in the prototype
// chain. $show/$hide are on $Particle, above the $isChemicalBase$ boundary at
// which collectProperties() stops, so normal discovery does not find them. This
// list ensures that they are bonded.
const universalProperties = ['$show', '$hide', '$look'];

// Members of the framework, which are never state. Each of them has a function
// that the framework calls. A member with a function value would otherwise be
// bonded as a reagent: the function would be cached when the bond is formed, and
// a read would return a bound wrapper. The framework would then get neither the
// function that was assigned nor a function that is assigned later.
const framework = new Set(['toString', '$form', '$new', '$on']);

// $Molecule is the structural description of a chemical.
//
// It walks the prototype chain of a chemical and derives the set of reactive
// bonds for it. The walk stops at a prototype that has the $isChemicalBase$
// sentinel, so this file does not import $Chemical (an import would create a
// cycle between chemical and molecule).
export class $Molecule {
    get reactive() { return this._reactive; }
    private _reactive = false;
    get destroyed() { return this._destroyed; }
    private _destroyed = false;
    get chemical() { return this._chemical; }
    private _chemical: any;
    get bonds() { return this._bonds; }
    private _bonds: Map<string, $Bond> = new Map();
    private _inert = new Set<string>();

    constructor(chemical: any) {
        this._chemical = chemical;
    }

    destroy() {
        this._bonds.clear();
        this._destroyed = true;
    }

    reactivate(): void {
        this._reactivate(true);
    }

    protected _reactivate(refresh: boolean = false): void {
        if (this._destroyed) return;
        if (this._reactive && !refresh) return;
        const chemical = this._chemical;
        const template = chemical[$template$];
        // The location of a member determines its type: an own property of the instance is a field,
        // which is a value even when it is a function. Only a function on the prototype is a method.
        if (template !== chemical) {
            template[$molecule$]._reactivate(false);
            const own = this.selectProperties(chemical);
            this.formBonds(own, new Set(own.keys()));
            this.inheritBonds(template[$molecule$].bonds);
        } else {
            const properties = new Map<string, PropertyDescriptor>();
            if (!this.reactive)
                this.collectProperties().forEach((d, p) => properties.set(p, d));
            const own = this.selectProperties(chemical);
            own.forEach((d, p) => properties.set(p, d));
            this.formBonds(properties, new Set(own.keys()));
        }
        for (const prop of universalProperties) {
            if (this._bonds.has(prop) || this._inert.has(prop)) continue;
            const bond = $Bond.create(chemical, prop, {
                value: chemical[prop], writable: true, enumerable: true, configurable: true
            });
            this._bonds.set(prop, bond);
            bond.form();
        }
        this._reactive = true;
    }

    private formBonds(properties: Map<string, PropertyDescriptor>, fields: Set<string>): void {
        const chemical = this._chemical;
        properties.forEach((descriptor, property) => {
            if (this._bonds.has(property)) return;
            if (this._inert.has(property)) return;
            if (looks.test(property) || framework.has(property)) return;
            const reflect = new $Reflection(chemical, property);
            if (!reflect.reactive) return this._inert.add(property);
            const bond = $Bond.create(chemical, property, descriptor, fields.has(property));
            this._bonds.set(property, bond);
            bond.form();
        });
    }

    private inheritBonds(templateBonds: Map<string, $Bond>): void {
        const chemical = this._chemical;
        for (const bond of templateBonds.values()) {
            if (this._bonds.has(bond.property)) continue;
            this._bonds.set(bond.property, bond.double(chemical));
        }
    }

    private collectProperties(): Map<string, PropertyDescriptor> {
        const properties = new Map<string, PropertyDescriptor>();
        const prototypes: any[] = [];
        let prototype = Object.getPrototypeOf(this._chemical);
        while (prototype && !Object.hasOwn(prototype, $isChemicalBase$)) {
            prototypes.unshift(prototype);
            prototype = Object.getPrototypeOf(prototype);
        }
        for (const proto of prototypes)
            this.selectProperties(proto).forEach((d, p) => properties.set(p, d));
        return properties;
    }

    private selectProperties(obj: any): Map<string, PropertyDescriptor> {
        const properties = new Map<string, PropertyDescriptor>();
        const descriptors = Object.getOwnPropertyDescriptors(obj);
        for (const property in descriptors)
            properties.set(property, descriptors[property]);
        return properties;
    }
}
