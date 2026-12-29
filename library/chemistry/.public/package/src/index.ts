// =============================================================================
// @dna-platform/chemistry
//
// The entry point for a component developer: the API for writing chemicals and
// components. The internal parts of the framework are at
// `@dna-platform/chemistry/symbolic`.
// =============================================================================

// Renderable classes
export { $Particle } from './abstraction/particle';
export { $Chemical } from './abstraction/chemical';
export { $Formula } from './abstraction/formula';
export { $Exception } from './abstraction/exception';
export { $exceptions } from './implementation/dev';
export { $Atom } from './abstraction/atom';

// The dollar callable
export { $ } from './abstraction/chemical';

// The block: the argument that a bond constructor receives for prose, and an
// iterator over its elements
export { $Block } from './abstraction/chemical';
export type { $Inline } from './abstraction/chemical';

// Module-discovery utilities
export { $lookup, $load } from './framework/load';

// Property and view attributes
export { inert, reactive, represented, look } from './abstraction/bond';

// Members that a chemical implements. Their keys are symbols, so they use no member name.
export { cache, children, style, theme, resolved } from './implementation/symbols';
export { formula, resolve, persist, inline, selector, styled, next, memoize } from './implementation/symbols';

// Styling: the resolved styled-components callable, so that no consumer repeats the
// resolution of the two module shapes.
export { selection, select } from './abstraction/styled';
export { $Theme } from './abstraction/theme';
export { hydration } from './implementation/hydration';

// Bond-constructor validation helpers (used inside user bond ctors)
export { $check, $is } from './abstraction/chemical';

// Serialization helpers (function form; the $Represent class is in /symbolic)
export { $symbolize, $literalize } from './implementation/representation';

// Async helpers
export { $promise, $await } from './implementation/promise';

// The catalogue that the scoped registration of the framework uses. A consumer gets
// one through $subject and never constructs one, as the framework does.
export { $subject } from './implementation/catalogue';
export type { $Catalogue } from './implementation/catalogue';

// Public types, a selected set. The internal types ($SymbolFeature, $Particular,
// $MethodComponent, $Bound, $ParameterType) are in /symbolic.
export type {
    Component, Element, $Component, $Element,
} from './abstraction/element';
export type {
    I,
    Constructor, Type, Typeof, PrimitiveType, TypeofType,
    $Phase, $Promise, $Props, $Properties,
    $Function, $Html, $HtmlTag, $Rep,
} from './implementation/types';
