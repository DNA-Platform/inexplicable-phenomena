// Particle
export const $cid$ = Symbol("$Particle.cid");
export const $symbol$ = Symbol("$Particle.symbol");
export const $type$ = Symbol("$Particle.type");
export const $prototype$ = Symbol("$Particle.prototype");
export const $template$ = Symbol("$Particle.template");
export const $isTemplate$ = Symbol("$Particle.isTemplate");
export const $children$ = Symbol("$Particle.children");
export const $apply$ = Symbol("$Particle.apply");
export const $bond$ = Symbol("$Particle.bond");
export const $derived$ = Symbol("$Particle.derived");
export const $phase$ = Symbol("$Particle.phase");
export const $phases$ = Symbol("$Particle.phases");
export const $resolve$ = Symbol("$Particle.resolve");
export const $update$ = Symbol("$Particle.update");
export const $viewCache$ = Symbol("$Particle.viewCache");
export const $rendering$ = Symbol("$Particle.rendering");
export const $$template$$ = Symbol("$Particle.static.template");
export const $$getNextCid$$ = Symbol("$Particle.static.getNextCid");
export const $$createSymbol$$ = Symbol("$Particle.static.createSymbol");
export const $$isSymbol$$ = Symbol("$Particle.static.isSymbol");
export const $$parseCid$$ = Symbol("$Particle.static.parseCid");

// $Chemical
// Members that a user writes. Their keys are symbols, so they use no member name
// of the user's classes. Only a member that every chemical has gets a plain name.
export const cache = Symbol("$Chemical.cache");

// The component that a styled particle renders through, compiled once for each
// class from the CSS fields that the class declares. Read it to get the compiled
// component, and declare [selector] to set the element that it is built from.
export const style = Symbol("$Particle.style");

// The children that a chemical received. The key is a symbol and not a plain name, so that
// a view uses its block and does not use the raw children by accident.
export const children = $children$;

// Whether a formula was replaced by another component. The walk sets it on the
// component that it substituted, so code that inspects a written tag can read the
// result directly. `resolve` cannot show the result, because it states the
// intended behavior and not the outcome.
export const resolved = Symbol("$Formula.resolved");

// The basic members of every chemical. Their keys are symbols, so they use no member
// name of a class built on $Chemistry: `this[next]('mount')`, `[selector] =
// selection.main`. `view`, `frame` and `parent` remain plain names.
export const formula = Symbol("$Chemical.formula");
export const resolve = Symbol("$Chemical.resolve");
export const persist = Symbol("$Chemical.persist");
export const inline = Symbol("$Particle.inline");
export const selector = Symbol("$Particle.selector");
export const styled = Symbol("$Particle.styled");
export const next = Symbol("$Particle.next");
// The switch that turns the memo off. With `[memoize] = false` the chemical renders
// whenever its parent renders, so a plain component below it that reads through a
// closure gets current values. Its chemical children still memoize. The value is read
// from the template, so a base class can turn the memo off for every subclass of an application.
export const memoize = Symbol("$Particle.memoize");

export const $remove$ = Symbol("$Chemical.remove");
export const $molecule$ = Symbol("$Chemical.molecule");
export const $reaction$ = Symbol("$Chemical.reaction");
export const $isBound$ = Symbol("$Chemical.bound");
export const $$parent$$ = Symbol("$Chemical.parent");
export const $parent$ = Symbol("$Chemical.$parent");
export const $synthesis$ = Symbol("$Chemical.synthesis");
export const $component$ = Symbol("$Chemical.component");
export const $props$ = Symbol("$Chemical.props");
export const $lastProps$ = Symbol("$Chemical.lastProps");
export const $resolveComponent$ = Symbol("$Particle.resolveComponent");
export const $destroy$ = Symbol("$Chemical.destroy");
export const $destroyed$ = Symbol("$Chemical.destroyed");
export const $backing$ = Symbol("$Chemical.backing");
export const $watched$ = Symbol("$Chemical.watched");

// The facade of a chemical. It is stored on the instance and not created again at
// each render, because a facade that exists only inside an element cannot be passed
// to other code, and a facade exists so that callers refer to the facade and not to
// the chemical that it represents.
export const $facade$ = Symbol("$Chemical.facade");

// The facades that a class declares. The walk reads them through this member and not
// through an import, so the render walk does not depend on the abstraction layer.
export const $facades$ = Symbol("$Chemical.facades");

export const $catalyst$ = Symbol("$Chemical.catalyst");
export const $isCatalyst$ = Symbol("$Chemical.isCatalyst");
export const $isChemicalBase$ = Symbol("$Chemical.isChemicalBase");

// $renderView$ is the internal render entry. $lift calls it and not view(), so the
// output goes through frame() and user overrides of view() are unaffected.
export const $renderView$ = Symbol("$Particle.renderView");

// The last render, and whether its output is still valid. A chemical renders when its own
// state, its props, its theme, or a chemical that it read during its last render changed.
// Otherwise its component returns its last output and React bails out of the subtree.
export const $dirty$ = Symbol("$Particle.dirty");
export const $drawn$ = Symbol("$Particle.drawn");
export const $skipped$ = Symbol("$Particle.skipped");
export const $settled$ = Symbol("$Particle.settled");
export const $readers$ = Symbol("$Particle.readers");
export const $reads$ = Symbol("$Particle.reads");

// A template that is lifted directly: an atom mounts itself, which is the singleton,
// and never a derivative of itself.
export const $direct$ = Symbol("$Particle.direct");

// A view that calls React hooks runs only in a render: the settle pass, which is an
// effect, skips it. A plain function lifted with $ is such a view.
// (`$hooks$` is a proxy name. Doug has not approved it.)
export const $hooks$ = Symbol("$Particle.hooks");
export const $draw$ = Symbol("$Particle.draw");

// $views$ is the view dictionary of an instance, keyed by position and by name.
export const $views$ = Symbol("$Particle.views");

// A look is `view` with zero or more `$` before it: `view` is 0, `$view` is 1 and
// `$$view` is 2. The molecule also uses this pattern, so it never bonds a member
// of the series.
export const looks = /^\$*view$/;

// The $ props of the framework. They configure a particle and never belong to the
// author, so code that converts a $ member into a prop must not forward one. The
// set is declared once here because two places do that conversion (the props of a
// styled component and the props of a chemical), and a closed set declared in two
// places cannot be checked in either.
export const framework = new Set(['$look', '$show', '$hide', '$on', '$pid', '$facade']);

// $Formula: a formula represents another component, and the framework replaces it
// with that component.
// $cache$   is the catalogue of the chemicals that a formula branch represents. It
//             is stored for each class and read from any instance, so no instance
//             allocates one and every instance of a class uses the same cache.
// $formula$ is both the marker and the resolver. The render walk reads it from the
//             chemical of a component: for a chemical that is not a formula the read
//             is one property lookup, and for a formula it is the substitution.
//             It is a member and not an import, so the walk imports no module for it.
export const $cache$ = Symbol("$Formula.cache");
export const $formula$ = Symbol("$Formula.formula");
export const $keyOf$ = Symbol("$Formula.keyOf");
export const $isFormulaBase$ = Symbol("$Formula.base");
export const $lifted$ = Symbol("$Particle.lifted");
export const $construction$ = Symbol("$Particle.construction");
export const $formRan$ = Symbol("$Particle.formRan");
export const $formPromise$ = Symbol("$Particle.formPromise");
export const $renderFilters$ = Symbol("$Particle.renderFilters");
export const $deriveInit$ = Symbol("$Particle.deriveInit");
export const $particleMarker$ = Symbol("$Particle.marker");
export const $devError$ = Symbol("$Particle.devError");
export const $devException$ = Symbol("$Particle.devException");

// The representative: `$` as an argument, and the scoping that it selects.
// $registry$  is the catalogue that a chemical has as a scope. It is read through the
//               prototype chain, so the derivative of one mount reads the catalogue of its template.
// $reference$ is the key of a component, unique for each component, so two components
//               of one class are distinct entries in a catalogue.
export const $registry$ = Symbol("$Chemical.registry");
export const $reference$ = Symbol("$Component.reference");

// $Atom symbols
export const $formed$ = Symbol("$Atom.formed");
export const $formation$ = Symbol("$Atom.formation");
export const $remembered$ = Symbol("$Atom.remembered");
export const $reinit$ = Symbol("$Atom.reinit");

// $promise symbols
export const $cancelled$ = Symbol("$promise.cancelled");

// The function of the user behind a wrapper that augment.ts installed: an event
// handler or an assignment. reconcile.ts reads it, so that two wrappers of one
// original function compare equal across renders. They would never compare equal
// by identity, because a view creates new closures at every render.
export const $original$ = Symbol("$augment.original");

// A class that declares @represented() has this key on its prototype: the class has
// value semantics, and its toString is its expression. A snapshot of an instance
// stores the expression under the same key.
export const $represented$ = Symbol("$Bond.represented");

// The resolution of an assignment: the chemical whose view wrote it, and the member
// path read from the source of the arrow function. It is stored on the wrapper, so the
// child can distinguish a resolved assignment from an arrow function that was not resolved.
export const $assigned$ = Symbol("$augment.assigned");

// $Reference
export const $ref$ = Symbol("$Referent.ref");
export const $roles$ = Symbol("$Referent.roles");
export const $role$ = Symbol("$Referent.role");

// $SubjectiveRep symbols
export const $of$ = Symbol("$ObjectiveRep.of");
export const $key$ = Symbol("$ObjectiveRep.key");
export const $name$ = Symbol("$ObjectiveRep.name");
export const $type$$ = Symbol("$ObjectiveRep.type");
export const $prototype$$ = Symbol("$ObjectiveRep.prototype");
export const $canonical$ = Symbol("$ObjectiveRep.canonical");
export const $members$ = Symbol("$ObjectiveRep.members");
export const $membersOwn$ = Symbol("$ObjectiveRep.propertiesOwn");
export const $membersMap$ = Symbol("$ObjectiveRep.propertiesMap");
export const $parameters$ = Symbol("$ObjectiveRep.parameters");
export const $constructor$ = Symbol("$ObjectiveRep.constructor");
export const $value$ = Symbol("$ObjectiveRep.value");
export const $method$ = Symbol("$ObjectiveRep.method");
export const $getter$ = Symbol("$ObjectiveRep.getter");
export const $setter$ = Symbol("$ObjectiveRep.setter");

// $ObjectiveRep symbols
export const $literal$ = Symbol("$ObjectiveRep.literal")
export const $typeof$ = Symbol("$ObjectiveRep.typeof");
export const $functionInfo$ = Symbol("$ObjectiveRep.functionInfo");

// The theme that a render received, the value that a provider last provided, and the key of the theme member.
export const $handed$ = Symbol("$Particle.handed");
export const $provided$ = Symbol("$Particle.provided");
export const theme = Symbol("$Particle.theme");

// For a persistent chemical that hydrates a prerendered page: the recall waits for the mount, and
// the defaults that it rendered before its first recall are the values that the server rendered.
export const $recall$ = Symbol("$Particle.recall");
export const $defaults$ = Symbol("$Particle.defaults");
