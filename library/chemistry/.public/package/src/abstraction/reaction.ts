import { $cid$, $destroyed$, $phase$, $update$, $reaction$, $rendering$ } from "../implementation/symbols";
import type { $Particle } from "./particle";

// ===========================================================================
// $Reaction: chemical identity registry
// ===========================================================================

/**
 * $Reaction is the single semantic unit of reactivity for a chemical.
 *
 * Each chemical has exactly one $Reaction, created at construction, destroyed
 * when the chemical is destroyed. The reaction is the sole entry point for
 * requesting a re-render: `reaction.react()`.
 *
 * Every caller that needs a re-render calls `react()`:
 *   - View-augmented event handlers (wrapped by the framework).
 *   - The post-lifecycle view diff (when output changed).
 *   - Programmatic callers (tests, lifecycle continuations).
 *
 * react() is idempotent within one React batch: the automatic batching of React
 * combines several calls into a single commit. No explicit deduplication is
 * needed.
 */
export class $Reaction {
    private _reactions = new Map<number, $Reaction>();
    get chemical() { return this._chemical; }
    private _chemical: $Particle;
    get system() { return this._system; }
    private _system: $Reaction;

    constructor(chemical: $Particle, system?: $Reaction) {
        this._chemical = chemical;
        this._system = system || this;
        this._system._reactions.set(chemical[$cid$], this);
        $Reaction._chemicals.set(chemical[$cid$], chemical);
    }

    /**
     * Requests a re-render of the bound chemical. It does nothing during the unmount
     * phase, if the chemical is destroyed, or while the chemical renders: a render
     * ends with its view, and the settle pass detects any change made during it.
     */
    react(): void {
        const chemical = this._chemical;
        if (!chemical) return;
        if (chemical[$destroyed$]) return;
        if (chemical[$phase$] === 'unmount') return;
        if (chemical[$rendering$]) return;
        const update = chemical[$update$];
        if (!update) return;
        if (chemical[$phase$] === 'effect') chemical[$phase$] = 'render';
        update();
    }

    add(chemical: $Particle) {
        chemical[$reaction$] = new $Reaction(chemical, this._system);
        this.system._reactions.set(chemical[$cid$], this);
    }

    destroy() {
        this._reactions?.clear();
        $Reaction._chemicals.delete(this._chemical?.[$cid$]);
        this._chemical = undefined as any;
    }

    private static _chemicals = new Map<number, $Particle>();

    static find(cid: number): $Particle | undefined {
        return this._chemicals.get(cid);
    }

    // Requests a re-render of every chemical in the registry that matches. The request
    // does nothing for a chemical that is not mounted. A registration on the root
    // scope of a class applies by type, and a registration on a tag applies to every
    // chemical. Only this registry has the chemicals for both cases.
    static redraw(match: (chemical: $Particle) => boolean): void {
        for (const chemical of this._chemicals.values())
            if (match(chemical)) chemical[$reaction$]?.react();
    }
}
