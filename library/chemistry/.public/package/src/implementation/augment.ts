import type { ReactNode, ReactElement } from 'react';
import { withScope, withAsker } from './scope';
import { $original$, $assigned$, $formula$, $facades$, $isTemplate$ } from './symbols';
import { pathOf } from './reflection';

// The resolver is set later by `asking`, so this module imports no class from the abstraction layer.
let $ask: (component: any) => any = (component) => component;
export function asking(ask: (component: any) => any): void { $ask = ask; }

// `counting` is false for the second walk of one render. The framework runs the
// view again to check whether its output changed, and a walk that is a comparison
// and not a render must not be counted as another pass.
// The pass is not allocated until an assignment occurs. This walk runs on every
// render of every chemical, so an unconditional allocation would cost every page,
// including the pages that use no assignment. The scratch object is reused
// because the walk is not re-entrant: no function that it calls renders. When
// `order` exists, it is given to the stored pass and not shared.
const scratch: $Pass = { total: 0, order: undefined };

// The stack of chemicals that enclose the current element in this walk. The walk
// pushes and pops it and does not build it again, so it costs no allocation for
// each element. It exists to answer one question, which no other code can answer:
// is this chemical already inside the facade that it declares?
const standing: any[] = [];


// `counting` is false for the second walk of one render. The framework runs the
// view again to check whether its output changed, and a walk that is a comparison
// and not a render must not be counted as another pass.
export function augment(node: ReactNode, react: () => void, asker?: any, counting = true): ReactNode {
    let pass: $Pass | undefined;
    if (asker) { scratch.total = 0; scratch.order = undefined; pass = scratch; }
    standing.length = 0;
    const drawn = augmentNode(node, react, asker, pass);
    if (asker && pass && counting) settled(asker, pass);
    return drawn;
}

function augmentNode(node: ReactNode, react: () => void, asker?: any, pass?: $Pass): ReactNode {
    if (node == null) return node;
    if (typeof node !== 'object') return node;
    if (Array.isArray(node)) {
        let modified = false;
        const result: ReactNode[] = new Array(node.length);
        for (let i = 0; i < node.length; i++) {
            const augmented = augmentNode(node[i], react, asker, pass);
            result[i] = augmented;
            if (augmented !== node[i]) modified = true;
        }
        return modified ? result : node;
    }
    const element = node as ReactElement<any>;
    const props = element.props;
    if (!props) return element;

    // One lookup. Three of the four decisions of this walk about an element need the
    // chemical of the element. Reading it once also shows that they are one decision
    // and not three separate passes.
    const chemical = (element.type as any)?.$chemical;
    const top = !!chemical && standing.length === 0;

    // The children are walked while this element is on the stack, because a facade
    // needs the chemicals that enclose them.
    if (chemical) standing.push(chemical);
    const newChildren = props.children !== undefined
        ? augmentNode(props.children, react, asker, pass)
        : undefined;
    if (chemical) standing.pop();

    // No closure is created for an element. This code runs on every element of every
    // render, so a helper that copies props would be allocated for every element,
    // although few elements need the copy. The casts below are needed because
    // TypeScript does not keep the narrowed type of a `let` across the loop body.
    let newProps: Record<string, any> | undefined;

    for (const key in props) {
        if (key === 'children') continue;
        const value = props[key];
        if (key === assignment) {
            if (!newProps) newProps = { ...props };
            (newProps as Record<string, any>)[key] = resolve(value, asker, element, pass);
            continue;
        }
        if (typeof value !== 'function' || !isEventHandlerProp(key)) continue;
        if (!newProps) newProps = { ...props };
        (newProps as Record<string, any>)[key] = wrapHandler(value as Function, react, asker);
    }

    // A topmost chemical element of a view gets the chemical whose view wrote it as
    // its parent. The synthesis sets the parent of the children of a bond. A chemical
    // written in a view had no parent until an assignment set one. A topmost chemical
    // element (one that no other chemical element of this render encloses) with no
    // `on` prop gets a default assignment: its receiver is the writer, and on mount
    // the assignment sets the parent as a written assignment does. It sets the
    // parent and assigns no member.
    if (top && asker && !(assignment in props) && chemical[$isTemplate$]) {
        if (!newProps) newProps = { ...props };
        (newProps as Record<string, any>)[assignment] = belonging(asker);
    }

    // A facade is resolved at the place where the element was written, not where the
    // instance renders. When frame() runs, the asker is the instance, so a
    // registration on the chemical that wrote the element could not be found. The
    // walk has the writer, so the walk resolves the facade. The result is passed
    // down as the `facade` prop, which sets `$facade`: `facade` is the declaration
    // of the class, and `$facade` is the component that this scope resolved.
    // The outermost walk that rendered the element decides once. An inner walk that
    // emits the same element again does not resolve again.
    if (chemical && asker && !('facade' in props)) {
        const dressed = facing(chemical, asker);
        if (dressed !== undefined) {
            if (!newProps) newProps = { ...props };
            (newProps as Record<string, any>).facade = dressed;
        }
    }

    // A formula element represents another component, and this code replaces the
    // type of the element with that component. Only the type changes, so the text
    // and the props are unchanged. An assignment resolved above therefore applies to
    // the component that the formula represents, which is the instance that renders.
    const stands = chemical ? substitute(chemical, element, asker) : undefined;

    if (stands || newProps || newChildren !== props.children) {
        let finalProps: any = props;
        if (newProps || newChildren !== props.children) {
            finalProps = newProps || { ...props };
            if (newChildren !== props.children) finalProps.children = newChildren;
        }
        if (finalProps === props) return stands ? { ...element, type: stands } : element;
        return stands ? { ...element, type: stands, props: finalProps } : { ...element, props: finalProps };
    }
    return element;
}

// Returns the facade that this chemical declares, resolved in the scope of the
// chemical that rendered it. It returns `undefined` when the chemical declares no
// facade or when the scope has no registration for it, and `null` when the
// chemical is already inside its facade. A chemical without a facade costs one
// call and one WeakMap lookup.
function facing(chemical: any, asker: any): any {
    const declared = chemical[$facades$]?.();
    if (!declared || declared.length !== 1) return undefined;

    // The test uses the declared facade, never the replacement. A scope can register
    // a replacement for the declared facade, and the replacement is a subclass of the
    // declared class. A chemical that is already inside the replacement therefore
    // satisfies the declaration, and wrapping it again would render the same wrapper twice.
    const kind = declared[0].$chemical?.constructor;
    if (kind) for (const enclosing of standing) if (enclosing instanceof kind) return null;

    const answered = withAsker(asker, () => $ask(declared[0]));
    return answered && answered !== declared[0] ? answered : undefined;
}

function substitute(chemical: any, element: ReactElement<any>, asker?: any): any {
    const stands = chemical[$formula$];
    if (typeof stands !== 'function') return undefined;
    const replacement = stands.call(chemical, element, asker);
    return replacement && replacement !== element.type ? replacement : undefined;
}

function isEventHandlerProp(key: string): boolean {
    return key.length > 2
        && key[0] === 'o' && key[1] === 'n'
        && key[2] === key[2].toUpperCase()
        && key[2] !== key[2].toLowerCase();
}

function wrapHandler(handler: Function, _react: () => void, asker?: any): Function {
    const wrapper = function (this: any, ...args: any[]) {
        let result: any;
        // The handler runs with an asker, so `$(X)` resolves in the graph that the
        // handler belongs to. It does not run during a render, so it can also configure.
        withScope(() => { result = withAsker(asker, () => handler.apply(this, args)); });
        if (result instanceof Promise) {
            result.then(
                () => withScope(() => {}),
                () => withScope(() => {})
            );
        }
        return result;
    };
    (wrapper as any)[$original$] = handler;
    return wrapper;
}

// ===========================================================================
// Assignment: a chemical declares the member that a chemical in its view is assigned to.
//
//     <Type on={() => this.type}>Letter</Type>
//
// The arrow function has two uses in one expression. Its type checks that the
// member can store the assigned chemical, and its source identifies the member.
// The compiler reads the type and `pathOf` reads the source. Both are needed: a
// typed callback identifies no member, and a string path checks no type.
//
// The assignment is resolved here because only this walk has the chemical whose
// view wrote the element: `asker` is that chemical, and it is the `this` that
// the arrow function closed over. The instance does not exist yet, so the
// resolved assignment is passed on as a prop and the child completes it on mount.
// ===========================================================================

const assignment = 'on';

// One chemical can be assigned to more than one member, so an assignment is one
// arrow function or a list of them: `on={[() => this.form.fields, () => this.audit.watched]}`.
// Each arrow function is read and checked as a single one is, and the same
// instance is assigned to every member. The members then all refer to one
// instance and not to copies.
// An assignment is resolved once for each asker and each source text. A view
// creates a new arrow function on every render, so without this cache the walk
// would read again a source that cannot have changed: a toString and two regexes
// for each element in each pass, which the benchmark measured at thirteen times
// the cost of an element with no work. The source text is the key because the
// resolution depends on exactly that: the same source in the same scope resolves
// in the same way.
const resolutions = new WeakMap<object, Map<string, Function>>();

function resolve(written: unknown, asker: any, element: ReactElement<any>, pass?: $Pass): unknown {
    if (written == null) return written;
    if ((written as any)[$assigned$]) return written;
    const reads = (Array.isArray(written) ? written : [written]).filter(one => typeof one === 'function') as Function[];
    if (!reads.length) return written;
    if (!asker) return written;

    const source = reads.length === 1 ? reads[0].toString() : reads.map(one => one.toString()).join(' ');
    let known = resolutions.get(asker);
    if (!known) resolutions.set(asker, known = new Map());
    const already = known.get(source);
    if (already) {
        if (pass) {
            const places = (already as any)[$assigned$] as { path: string[] }[];
            for (const place of places) {
                pass.total++;
                if (!pass.order) pass.order = new Map();
                const at = place.path.join('.');
                const order = pass.order.get(at) ?? [];
                order.push(String(element.key ?? ''));
                pass.order.set(at, order);
            }
        }
        return already;
    }

    // Only a chemical can be assigned. A tag renders and has no instance that a
    // member could store, and an error is better than a member that is silently empty.
    const type = element.type as any;
    if (typeof type !== 'function' || !type.$chemical)
        throw new Error(
            `Only a chemical can be told where it belongs — ${drawn(type)} has no instance for a member to hold.`
        );

    const places: { receiver: any; path: string[] }[] = [];
    for (const read of reads) {
        const path = pathOf(read);
        if (!path) throw new Error(
            `An assignment names one member of the chemical that draws it — on={() => this.member}. ` +
            `This one reads ${read.toString()}, which names none.`
        );
        places.push({ receiver: asker, path });

        if (pass) {
            pass.total++;
            if (!pass.order) pass.order = new Map();
            const at = path.join('.');
            const order = pass.order.get(at) ?? [];
            order.push(String(element.key ?? ''));
            pass.order.set(at, order);
        }
    }

    const assign = (held: any) => {
        for (const place of places) into(place.receiver, place.path, held);
        fedBy(asker);
    };
    (assign as any)[$original$] = written;
    (assign as any)[$assigned$] = places;
    known.set(source, assign);
    return assign;
}

// ===========================================================================
// The two mistakes that a walk can detect. It throws for both and never ignores
// one. Both are found by comparing the output of a view with the last output of
// the same view, and no state is stored on a chemical.
// ===========================================================================

type $Pass = { total: number; order?: Map<string, string[]> };

const passes = new WeakMap<object, $Pass & { run: number; fed: boolean }>();

// Only a render that followed an assignment can be a runaway. A render that
// changed because of an event from a person was not caused by its own
// assignments, and it must not be counted in the run.
// `implied` has one default assignment for each writer, resolved once. Its
// receiver is the writer and it has no member path: it only sets the parent. A
// parent is a property of the tree and not a write that makes a view render.
const implied = new WeakMap<any, any>();

function belonging(asker: any): any {
    let assign = implied.get(asker);
    if (assign) return assign;
    assign = () => {};
    assign[$assigned$] = [{ receiver: asker, path: [] }];
    implied.set(asker, assign);
    return assign;
}

function fedBy(receiver: any): void {
    const held = passes.get(receiver);
    if (held) held.fed = true;
}

// A view whose output depends on the values assigned into it never settles. There
// are two forms. In the first the view grows: every assignment renders the view
// again, the view renders one more chemical, and that chemical also assigns
// itself. In the second the view alternates: the view renders a chemical only
// while the member is empty, so the assignment stops the render of the chemical,
// which unmounts it, which empties the member, which renders the chemical again.
//
// Neither form is a nested render, because each step is its own commit, so
// neither React nor any other part of this framework detects it. Both forms have
// one sign: the number of assignments of a view changed, and an assignment
// caused the change.
const runaway = 20;

function settled(asker: any, pass: $Pass): void {
    const last = passes.get(asker);
    // With no assignment and no stored pass, the function does nothing. This is the
    // case of every chemical on a page that uses no assignment, so it has no
    // allocation at all.
    if (!last) {
        if (pass.total === 0) return;
        passes.set(asker, { total: pass.total, order: pass.order, run: 0, fed: false });
        return;
    }

    const run = pass.total !== last.total && last.fed ? last.run + 1 : 0;
    if (run > runaway)
        throw new Error(
            `A view keeps changing what it assigns because of what was assigned, and will not settle. ` +
            `A member cannot be both what a view reads and what that reading changes.`
        );

    // The order of a list member is the order in which its elements were
    // rendered. A list is filled as its elements mount, and a reorder of keyed
    // children does not mount them again, so the page changes and the member
    // does not. The same set of keys in a new order is that case. It gives a
    // wrong value, so the function throws.
    for (const [at, written] of pass.order ?? []) {
        const before = last.order?.get(at);
        if (!before || before.length !== written.length) continue;
        if (written.some(key => key === '')) continue;
        if (written.join(' ') === before.join(' ')) continue;
        if ([...written].sort().join(' ') !== [...before].sort().join(' ')) continue;
        throw new Error(
            `The same drawn things were reordered, so this.${at} no longer stands in the order they are drawn. ` +
            `A member is filled as its parts mount, and reordering does not mount them again.`
        );
    }

    passes.set(asker, { total: pass.total, order: pass.order, run, fed: false });
}

function drawn(type: any): string {
    if (typeof type === 'string') return `<${type}>`;
    return type?.name ? `${type.name}` : 'it';
}

// The current value of the member decides. A member declared as a list collects
// the chemicals in the order in which the children were written, and a member
// declared as a single value is assigned. The compiler checked the arrow function
// against the declared type, so the two always agree and no flag is needed.
function into(receiver: any, path: string[], held: any): void {
    const target = holder(receiver, path);
    const member = path[path.length - 1];
    const standing = target[member];

    if (Array.isArray(standing)) {
        if (standing.includes(held)) return;
        target[member] = [...standing, held];
        return;
    }

    // A member with a single value cannot store two chemicals. The first chemical
    // assigned to it claims it. A second chemical means that the author intended a
    // list, so this code throws and does not overwrite the first one silently.
    const claimed = claimsOf(target);
    const by = claimed.get(member);
    if (by !== undefined && by !== held)
        throw new Error(
            `Two are assigned to the same member. It holds one, and both ${named(by)} and ${named(held)} ` +
            `were told they belong there — declare it as a list to hold them both.`
        );

    claimed.set(member, held);
    if (standing === held) return;
    target[member] = held;
}

// A chemical that unmounts removes itself from the members that it was assigned
// to, so a member never refers to a chemical that is no longer rendered. It never
// removes a value that it did not assign.
export function unassign(assign: any, held: any): void {
    const places = assign?.[$assigned$] as { receiver: any; path: string[] }[] | undefined;
    if (!places) return;
    if (implied.get(places[0]?.receiver) === assign) return;
    for (const place of places) {
        fedBy(place.receiver);
        let target: any;
        try { target = holder(place.receiver, place.path); } catch { continue; }
        const member = place.path[place.path.length - 1];
        const standing = target[member];

        if (Array.isArray(standing)) {
            if (!standing.includes(held)) continue;
            target[member] = standing.filter((one: any) => one !== held);
            continue;
        }

        const claimed = claimsOf(target);
        if (claimed.get(member) === held) claimed.delete(member);
        if (standing === held) target[member] = undefined;
    }
}

// An `on` written outside the view of a chemical was never resolved, and a call
// of it would read a member and not assign one. The caller throws in that case
// and does not ignore it.
export function assigned(assign: any): boolean {
    return !!assign?.[$assigned$];
}

export function isAssignment(value: unknown): boolean {
    return typeof value === 'function' || Array.isArray(value);
}

// Returns the object that has the member: the receiver for `this.one`, and the
// object at the end of the path for `this.model.fields`. A path through a missing
// object is an error of the author, so the function throws with the name of the
// missing part and does not skip it.
function holder(receiver: any, path: string[]): any {
    let at = receiver;
    for (let step = 0; step < path.length - 1; step++) {
        at = at?.[path[step]];
        if (at === null || typeof at !== 'object')
            throw new Error(
                `An assignment reads this.${path.join('.')}, and nothing stands at ` +
                `this.${path.slice(0, step + 1).join('.')} to hold it.`
            );
    }
    return at;
}

// The chemical that claimed each single-value member, stored for each target
// object. It costs nothing until a single-value member is assigned.
const claimed = new WeakMap<object, Map<string, any>>();

function claimsOf(target: object): Map<string, any> {
    let held = claimed.get(target);
    if (!held) claimed.set(target, held = new Map());
    return held;
}

function named(one: any): string {
    return one?.constructor?.name ?? String(one);
}
