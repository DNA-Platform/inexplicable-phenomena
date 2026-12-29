export type Rendering = {
    title: string;
    stylesheets: string[];
    fonts: string[];
    icon?: string;
    arrival?: string;
    budget: number;
    parallel: number;
};

export const rendering = {
    fields: ['title', 'stylesheets', 'fonts', 'icon', 'arrival', 'budget', 'parallel'] as (keyof Rendering & string)[],
    // A child renders a batch of pages and retains every chemical that it creates, as a child that
    // specifies does. Measured 2026-10-14 on one project of twenty conversations: the heap after each
    // page, after a garbage collection, rose from 224 MB to 6.3 GB and never fell, with half a gigabyte
    // retained for every megabyte of chapter source. A child therefore renders pages whose books have
    // together at most `budget` megabytes of source, and a book larger than that is rendered alone. A
    // smaller value bounds the memory of one process. A larger value spreads the startup seconds of a
    // process over more pages.
    //
    // `parallel` is the number of children that render at the same time. It is one unless the library
    // sets more, because the budget bounds the memory of a child, and the binder cannot determine the free
    // memory of a machine. The line that the render prints has the peak memory of a child, which is the
    // number to set this from. 2026-10-16, when nine children rendered Doug's library one after another
    // on fourteen cores.
    defaults: { title: 'A Library', stylesheets: [], fonts: [], budget: 8, parallel: 1 } as Rendering,
    check(value: Rendering): string | undefined {
        if (typeof value.title !== 'string' || value.title.trim() === '') return 'title must be a non-empty string';
        if (!Array.isArray(value.stylesheets) || value.stylesheets.some(one => typeof one !== 'string')) return 'stylesheets must be a list of specifiers';
        if (!Array.isArray(value.fonts) || value.fonts.some(one => typeof one !== 'string')) return 'fonts must be a list of stylesheet URLs';
        if (value.icon !== undefined && typeof value.icon !== 'string') return 'icon must be a URL';
        if (value.arrival !== undefined && (typeof value.arrival !== 'string' || value.arrival.trim() === '')) return 'arrival must be the path of a file of the library, from the binding, holding one function of the document and the address';
        if (typeof value.budget !== 'number' || !(value.budget > 0)) return 'budget must be how many megabytes of source one process draws, above zero';
        if (!Number.isInteger(value.parallel) || value.parallel < 1) return 'parallel must be how many children draw at once, at least one';
        return undefined;
    },
};
