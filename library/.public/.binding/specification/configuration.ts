export type Specification = {
    mode: 'development' | 'production';
    batch: number;
    parallel: number;
};

export const specification = {
    fields: ['mode', 'batch', 'parallel'] as (keyof Specification & string)[],
    // A process reads a batch of books and retains every chemical that it creates: chemistry stores each
    // chemical in a map that only a destroy clears, and no code destroys a chemical here. A large library
    // is therefore read one batch at a time and not all at once. A larger `batch` spreads the three
    // startup seconds of a process over more books. A smaller `batch` bounds the memory of one process.
    //
    // `parallel` is the number of processes that read at the same time. It is one unless the library
    // sets more. The line that the task `specify` prints has the peak memory of a process, which is the
    // number to set this from. 2026-10-16.
    defaults: { mode: 'development', batch: 16, parallel: 1 } as Specification,
    check(value: Specification): string | undefined {
        if (value.mode !== 'development' && value.mode !== 'production') return 'mode must be "development" or "production"';
        if (!Number.isInteger(value.batch) || value.batch < 1) return 'batch must be how many books one process reads, at least one';
        if (!Number.isInteger(value.parallel) || value.parallel < 1) return 'parallel must be how many processes read at once, at least one';
        return undefined;
    },
};
