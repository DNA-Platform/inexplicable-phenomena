import { $backing$, $reaction$, $rendering$, $$parent$$, $dirty$, $readers$, $reads$ } from "./symbols";
import { equivalent, snapshot } from "./reconcile";

/**
 * Scope: the reactivity tracking context.
 *
 * A Scope is active during a reactive entry into chemical code: a call of an
 * event handler (through view augmentation) or a call of a reactive method. While
 * a Scope is active, every read of a reactive property records a snapshot and
 * every write records its chemical. A chemical that is rendering is the
 * exception: it can become dirty only after its render.
 *
 * When the Scope finalizes (at the end of the entry), it fires
 * `chemical[$reaction$].react()` on every chemical that was written directly
 * OR whose recorded read-snapshot differs from its current value.
 * This catches in-place mutations of collections and nested objects, as well
 * as cross-chemical state changes that happened during the scope.
 *
 * Outside any scope, property setters fire react() immediately. This covers
 * external callbacks (setTimeout, fetch.then, websocket) that do direct
 * writes.
 */
export class $Scope {
    private reads = new Map<any, Map<string, any>>();
    private writes = new Map<any, Set<string>>();

    recordRead(chemical: any, prop: string, value: any): void {
        let per = this.reads.get(chemical);
        if (!per) {
            per = new Map();
            this.reads.set(chemical, per);
        }
        if (!per.has(prop)) per.set(prop, snapshot(value));
    }

    recordWrite(chemical: any, prop: string): void {
        let per = this.writes.get(chemical);
        if (!per) {
            per = new Set();
            this.writes.set(chemical, per);
        }
        per.add(prop);
    }

    finalize(): void {
        const changed = new Set<any>();
        for (const chem of this.writes.keys()) changed.add(chem);
        for (const [chem, perReads] of this.reads) {
            if (changed.has(chem)) continue;
            for (const [prop, snap] of perReads) {
                const backing = chem[$backing$];
                const current = backing && prop in backing ? backing[prop] : chem[prop];
                if (!equivalent(current, snap)) {
                    changed.add(chem);
                    break;
                }
            }
        }
        // Propagate up the composition tree: if a child chemical was written,
        // its parent may read that child's state in its view. Walk up through
        // $$parent$$ so the parent re-evaluates its view.
        const dirty = new Set<any>(changed);
        for (const chem of changed) {
            let current = chem;
            let parent = current[$$parent$$];
            while (parent && parent !== current) {
                dirty.add(parent);
                current = parent;
                parent = current[$$parent$$];
            }
        }
        // A write wakes the readers of the chemical that changed, never the readers of
        // an ancestor. An ancestor renders again because it may read its child. The
        // readers of the ancestor read the ancestor, which did not change, so they are
        // not woken, as in diffuse().
        for (const chem of dirty) {
            chem[$reaction$]?.react();
            if (changed.has(chem)) wakeReaders(chem);
        }
    }
}

// Readers. A chemical that reads another chemical during its render is subscribed
// to it, and a write to the other chemical wakes the reader: the reader is marked
// dirty, so its next render runs, and its reaction reacts. The reaction is
// immediate when no render is running and on a microtask when one is, because a
// reader below the rendering chemical is visited in the same pass and a reader
// elsewhere is not. A reader that is itself rendering is not woken: it can become
// dirty only after its render, and its settle pass detects the change.
// The reader is the chemical whose render is running. A reagent of another
// chemical that is called from inside that render is not the reader, and its
// reads belong to that render.
// A read is recorded for the chemical that was read, never for its template. A
// derivative reads the values of its template through its prototype, and a write
// to a template does not wake any derivative, whether the derivative shadows the
// value or not. That is an existing promise.
// The sets are own properties and are never read through the prototype. A
// derivative used to get the readers of its template that way, and a write to
// one derivative woke all of them.
export function noteRead(read: any): void {
    const drawer = $drawer;
    if (!drawer || drawer === read) return;
    own(read, $readers$).add(drawer);
    own(drawer, $reads$).add(read);
}

function own(chemical: any, key: symbol): Set<any> {
    if (!Object.prototype.hasOwnProperty.call(chemical, key)) chemical[key] = new Set();
    return chemical[key];
}

function held(chemical: any, key: symbol): Set<any> | undefined {
    return Object.prototype.hasOwnProperty.call(chemical, key) ? chemical[key] : undefined;
}

export function forgetReads(drawer: any): void {
    const reads = held(drawer, $reads$);
    if (!reads) return;
    for (const read of reads) held(read, $readers$)?.delete(drawer);
    reads.clear();
}

export function wakeReaders(chemical: any): void {
    const readers = held(chemical, $readers$);
    if (!readers) return;
    const later = $drawing || chemical[$rendering$];
    for (const reader of readers) {
        if (reader[$rendering$]) continue;
        reader[$dirty$] = true;
        if (later) queueMicrotask(() => { if (reader[$dirty$]) reader[$reaction$]?.react(); });
        else reader[$reaction$]?.react();
    }
}

// diffuse propagates a write upward through the composition tree of a chemical.
// Each parent chemical renders again, so that reads across chemicals are evaluated again.
export function diffuse(chemical: any): void {
    wakeReaders(chemical);
    let current = chemical;
    let parent = current[$$parent$$];
    while (parent && parent !== current) {
        parent[$reaction$]?.react();
        current = parent;
        parent = current[$$parent$$];
    }
}

let $currentScope: $Scope | null = null;

export function currentScope(): $Scope | null {
    return $currentScope;
}

/**
 * withScope runs fn in a reactivity scope.
 *
 * If a scope is already active, this is a no-op (nested scopes propagate to
 * the outer scope). Only the outermost scope finalizes.
 */
export function withScope<T>(fn: () => T): T {
    if ($currentScope) return fn();
    const scope = new $Scope();
    $currentScope = scope;
    try {
        return fn();
    } finally {
        $currentScope = null;
        scope.finalize();
    }
}

// The asker is the chemical whose code is running. It is unrelated to the
// reactivity scope above. `$(Component)` uses it to resolve against the graph
// that contains the asker. The framework sets it around the three calls that it
// makes into user code: the bond constructor, the view and an augmented handler.
// Outside those calls there is no asker, and `$` returns its argument.
let $currentAsker: any = null;
let $drawing = false;
let $drawer: any = null;

export function currentAsker(): any {
    return $currentAsker;
}

// Whether user code is running as part of a render, which means inside a bond
// constructor or a view. Configuration is invalid there and only there: a handler
// has an asker so that it can resolve, but it runs after the paint, so it can also configure.
export function drawing(): boolean {
    return $drawing;
}

export function withAsker<T>(asker: any, fn: () => T, draws = false): T {
    const wasAsker = $currentAsker;
    const wasDrawing = $drawing;
    const wasDrawer = $drawer;
    $currentAsker = asker;
    if (draws) { $drawing = true; $drawer = asker; }
    try {
        return fn();
    } finally {
        $currentAsker = wasAsker;
        $drawing = wasDrawing;
        $drawer = wasDrawer;
    }
}
