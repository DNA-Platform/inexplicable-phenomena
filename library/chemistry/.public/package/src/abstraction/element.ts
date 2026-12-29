import type React from "react";
import type { ReactNode } from "react";
import type { $Properties, $Bound } from "../implementation/types";

// ===========================================================================
// The four React FC types: the interface between $Chemistry and React.
//
// Public, JSX-mountable forms (unprefixed):
//   Element<T>     particle leaf. Self-closing JSX. No children prop.
//   Component<T>   chemical container. Has an optional children prop.
//
// Framework-decorated, all-optional-props forms (returned by `$(x)`):
//   $Element<T>     the type that `$(particle)` returns.
//   $Component<T>   the type that `$(chemical)` returns.
//
// `Component<T>` is `Element<T> & { children?: ReactNode }`.
// (This file is in abstraction/ on purpose.)
// ===========================================================================

export type Element<T = any> = React.FC<Omit<$Properties<T>, 'children'>> & $Bound<T>;
export type $Element<T = any> = React.FC<Omit<$Properties<T>, 'children'>> & $Bound<T>;

export type Component<T = any> = React.FC<$Properties<T>> & $Bound<T>;
export type $Component<T = any> = React.FC<$Properties<T>> & $Bound<T>;
