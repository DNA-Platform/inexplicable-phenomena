// `index` is true in a library whose tables of contents have an index, which lists every file beside a
// chapter. The catalogue then refuses a file that the index leaves out. It is false unless the library sets
// it, because a library may have no index. An entry for a file that does not exist is refused in every
// library, with this setting or without it.
export type Catalogue = {
    index: boolean;
};

export const catalogue = {
    fields: ['index'] as (keyof Catalogue & string)[],
    defaults: { index: false } as Catalogue,
    check(value: Catalogue): string | undefined {
        if (typeof value.index !== 'boolean') return 'index must be true or false: true when the tables of contents list every file beside a chapter';
        return undefined;
    },
};
