import {
    $type$, $molecule$, $component$, $resolveComponent$, $template$, $isTemplate$,
    $formed$, $reinit$, $direct$,
    $$template$$
} from "../implementation/symbols";
import { hydration } from "../implementation/hydration";
import { templating } from "../implementation/template";
import { $Chemical } from "./chemical";

// $Atom is the singleton chemical: every construction returns the one template of
// the class. An atom persists without a key, and the name of its class is its
// pid, so an atom has the values of the hydration cache from its first use. The
// field initializers of a derived class run again on the template at every
// construction (the return override makes the template `this` in derived
// constructors), so the constructor applies the stored values again one
// microtask later.
export class $Atom extends $Chemical {
    constructor() {
        super();
        const cls = (this as any)[$type$];
        // The singleton is the template of the class, and the framework creates it. A
        // construction by an author returns it, and creates it under the templating
        // flag when none exists yet. The template mounts itself, as the one instance,
        // and never a derivative, because a singleton has no state for one mount.
        if (this[$isTemplate$]) {
            (this as any)[$direct$] = true;
            this[$molecule$].reactivate();
            if (!this[$component$])
                this[$component$] = this[$resolveComponent$]();
        }
        let made = false;
        if (!this[$isTemplate$] && (!Object.prototype.hasOwnProperty.call(cls, $$template$$) || !(cls[$$template$$] instanceof cls))) {
            templating(cls, () => new cls());
            made = true;
        }
        const target = (cls[$$template$$] ?? this) as this;
        // A construction that created the template is the first construction, not a
        // repeated one. The re-init guard is for the derived initializers of a later
        // construction, which must not overwrite the recalled values.
        if (!made && (target as any)[$formed$]) {
            (target as any)[$molecule$].reactivate();
            (target as any)[$reinit$] = true;
        }
        if (!(target as any)[$formed$]) {
            (target as any)[$formed$] = true;
            target.$pid ??= (target as any)[$type$].name;
            (target as any)._persist = true;
            hydration.overwrite(target);
            queueMicrotask(() => {
                (target as any)[$molecule$].reactivate();
                hydration.overwrite(target);
                hydration.changed(target);
            });
        }
        return target;
    }
}
