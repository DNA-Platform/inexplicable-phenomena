export type Bundling = {
    batch: number;
};

export const bundling = {
    fields: ['batch'] as (keyof Bundling & string)[],
    // The stale books are built one batch at a time, with `batch` books in one Vite build. One build of the
    // chunk of every book exhausted the heap of the binder at 1,019 books on 2026-10-19, although the build
    // of the whole library on the previous day had fit: a thousand entries whose signatures are preserved
    // need more memory than one entry. A batch is bounded. Code that a book shares with the other books of
    // its batch is one chunk, and code that it shares with a book of another batch is built twice, which
    // for the code of a manual is a few kilobytes more.
    defaults: { batch: 64 } as Bundling,
    check(value: Bundling): string | undefined {
        if (!Number.isInteger(value.batch) || value.batch < 1) return 'batch must be how many books one build bundles, at least one';
        return undefined;
    },
};
