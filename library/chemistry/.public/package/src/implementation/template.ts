// The framework creates the template. The template of a class is the one instance
// that the framework constructs for it, while this flag is set for exactly that
// class. An instance that an author constructs is never the template, even if it is
// constructed first. Doug: "No first instance for the template! That means using
// the template isn't idempotent." An author does not construct a chemical with
// `new`: the bond constructor constructs it, and `$(Constructor)` is the idiom.
let $templating: any = null;

export function templatingFor(): any {
    return $templating;
}

export function templating<T>(cls: any, make: () => T): T {
    const was = $templating;
    $templating = cls;
    try { return make(); } finally { $templating = was; }
}
