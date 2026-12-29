import type { JSX, ReactNode } from "react";
import type { $Particle } from "../abstraction/particle";
import type { $Function$, $Html$, $Block, $Inline, $Chemical } from "../abstraction/chemical";
import type { $draw$ } from "./symbols";

// I<T> is the interface of T: every member declared on T and its prototype
// chain. TypeScript already includes the chain in the instance type, so I<T>
// is T. It has its own name so that an intersection such as
// `I<$Error> & I<Error>` reads as the combination of the two interfaces.
export type I<T> = T;

export type Constructor<Result = any, Parameters extends any[] = any[]> = new (...args: Parameters) => Result;
export type Type<T = any> = Constructor<T> & { name: string };
export type Typeof = "string" | "number" | "bigint" | "boolean" | "symbol" | "undefined" | "object" | "function";
export type PrimitiveType = typeof String | typeof Number | typeof BigInt | typeof Boolean | typeof Symbol;
export const primitives = new Map<Typeof, PrimitiveType>([['string', String], ['number', Number], ['boolean', Boolean], ['bigint', BigInt], ['symbol', Symbol]] as any);
export const primitiveTypes = new Set<PrimitiveType>([String, Number, Boolean, BigInt, Symbol]);
export type TypeofType = PrimitiveType | typeof Object | typeof Function | null | undefined;
export const typeofTypes = new Set<TypeofType>([String, Number, Boolean, BigInt, Symbol, Object, Function, null, undefined]);


export type $SymbolFeature = 'fast' | 'slow' | 'self-contained' | 'referential';
export type $Phase = 'setup' | 'construction' | 'formation' | 'mount' | 'render' | 'layout' | 'effect' | 'unmount';
export type $Promise<T = any> = {
    result: T,
    complete: boolean,
    then: <U>(action: (value: T) => U) => $Promise<U>,
    cancel: (action?: () => any) => any
} & Promise<T>

export interface $Rep<T = any> {
    $ref: string;
}

export type $Props = {
    [key: string]: any;
    children?: ReactNode;
}

// The attributes that every particle accepts, whatever its class declares. They are
// fields of $Particle, which the mapped types below exclude, so they are listed
// here and not derived. `look` selects the view of a chemical that renders: a
// position, or a name declared with `@look`.
export type $Attributes = {
    look?: number | string;
};

export type $Properties<T> = {
    [K in keyof T as K extends `$${infer First}${infer Rest}` ?
    (K extends '$parent' | '$view' ? never :
        First extends Lowercase<First> ?
        (First extends '_' | '$' ? never :
            (K extends keyof $Chemical ? never :
                (T[K] extends Function ? never : `${First}${Rest}`))) : never) : never]?:
    T[K]
} & {
    [K in keyof T as K extends `$${infer First}${infer Rest}` ?
    (K extends '$parent' | '$view' ? never :
        First extends Lowercase<First> ?
        (First extends '_' | '$' ? never :
            (K extends keyof $Chemical ? never :
                (T[K] extends Function ? `${First}${Rest}` : never))) : never) : never]?:
    T[K]
} & $Attributes & {
    // The member that this chemical is assigned to, written as an arrow function that
    // reads the member. The compiler checks the arrow function here: a member that
    // cannot store a T does not compile. The runtime reads the source of the arrow
    // function to identify the member, so one expression both checks the assignment
    // and identifies its target. A member with a list collects the chemicals in
    // source order, and a member with a single value is assigned.
    // One chemical can be assigned to more than one member, so this is one arrow
    // function or a list of them. Every member then refers to the same instance and
    // not to a copy.
    on?: (() => T | T[] | undefined) | (() => T | T[] | undefined)[];
    children?: React.ReactNode;
};

export type $MethodComponent<T, M extends (...args: any[]) => any> =
    (props: $Properties<T> & { call: Parameters<M> }) => ReturnType<M>;

// Element<T>, $Element<T>, Component<T>, $Component<T> moved to
// `../abstraction/element.ts`. (Re-exported for convenience.)
export type { Element, $Element, Component, $Component } from "../abstraction/element";

// $Bound<T> declares the members that the framework attaches to a generated
// Component. (Placeholder name; final name TBD.)
export interface $Bound<T> {
    get $bound(): boolean;
    get $chemical(): T;
    // The chemical of the component. `$(Theme).$` is read from left to right:
    // resolve in this scope, then get the chemical of the resolved component. It is
    // declared here and attached by $lift, so every component has it.
    get $(): T;
    $new(parent: $Chemical): import("../abstraction/element").$Component<T>;
    $bind(parent: $Chemical): import("../abstraction/element").Component<T>;
}

export type $Function<T> = T extends React.FC<infer P>
    ? $Function$<P> & {
        [K in keyof P as K extends 'children' ? never : `$${string & K}`]: P[K];
    }
    : never;

// The content tags: the additions of $Chemistry to the set of intrinsic tags. They are
// declared here, in the computed type, so that every consumer gets them. A
// `declare module 'react'` augmentation (below) is not included in the build of a consumer,
// which is why $Html<'block'> and $check(x, 'block') used to fail outside this package.
// $Html<T>, $Parameter and $check all read this interface.
// `block` is the only content tag. It contains the inline content that an author
// writes: raw strings, raw numbers and chemicals, in source order.
//
// There used to be two more, a 'string' tag and a 'number' tag, which wrapped raw
// text so that it was lifted through the same path. The wrapping made prose and
// written elements indistinguishable to later code. The block stores them
// unchanged.
export interface $Content {
    block: { elements?: $Inline[] };
}
export type $HtmlTag = keyof JSX.IntrinsicElements | keyof $Content;
type $HtmlProps<T extends $HtmlTag> =
    T extends keyof $Content ? $Content[T]
    : T extends keyof JSX.IntrinsicElements ? JSX.IntrinsicElements[T]
    : {};

// The tag resolves to the class. `block` is the only content tag with its own
// behavior, so $Html<'block'> resolves to $Block and not to a computed type. The
// computed form is therefore removed without a change at any call site, and every
// existing `$Html<'block'>` has the operations of $Block.
export type $Html<T extends $HtmlTag = any> =
    T extends 'block' ? $Block :
    $Html$<T> & {
        [K in keyof $HtmlProps<T>as K extends 'children' ? never : `$${string & K}`]?: $HtmlProps<T>[K];
    }

// `block` is also declared as a React intrinsic element, so that `<block>` type-checks as JSX in
// the source and tests of this package. Consumers use the computed type above, not this declaration.
declare module 'react' {
    namespace JSX {
        interface IntrinsicElements {
            block: { elements?: $Inline[] };
        }
    }
}

// A particle renders through one of a series of views, wrapped by frame(), and
// `look` selects the view. The series is open: `view` is 0 and each additional `$`
// prefix is the next position, for as many views as a class declares. No type
// lists them, because the dictionary is built from the members on the prototype
// chain. This interface therefore declares the fixed members and deliberately
// omits the others.
export interface $Particular {
    view(): ReactNode;
    [$draw$](): ReactNode;
    frame(drawn: ReactNode): ReactNode;
    $look?: number | string;
}

export type $ParameterType =
    | Constructor<$Particle>
    | React.FC
    | Function
    | StringConstructor
    | NumberConstructor
    | BooleanConstructor
    | FunctionConstructor
    | ObjectConstructor
    | null
    | undefined
    | $HtmlTag
    | 'any'
    | [$ParameterType]
    | [[$ParameterType]]
    | [[[$ParameterType]]];

export type $Parameter<T = $ParameterType> =
    T extends readonly (infer U)[] ? $Parameter<U>[] :
    T extends Constructor<infer C> ? (C extends $Chemical ? C : never) :
    T extends React.FC<any> ? $Function<T> :
    T extends StringConstructor ? string :
    T extends NumberConstructor ? number :
    T extends BooleanConstructor ? boolean :
    T extends FunctionConstructor ? Function :
    T extends ObjectConstructor ? object :
    T extends $HtmlTag ? $Html<T> :
    T extends 'any' ? any :
    T;
