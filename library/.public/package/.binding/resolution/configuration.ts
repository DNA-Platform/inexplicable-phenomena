export type Resolution = {
    base: string;
};

// The base address of this library, written from the domain. Doug, 2026-09-18: "can you express
// urls from domain forward". `/` is the base of a library published at the top of its domain, and
// `/inexplicable-phenomena/` is the base of a library published under a path.
//
// The base ends with a slash because the address of a book follows it.
export const resolution = {
    fields: ['base'] as (keyof Resolution & string)[],
    defaults: { base: '/' } as Resolution,
    check(value: Resolution): string | undefined {
        return /^\/(?:[^\s]*\/)?$/u.test(value.base) ? undefined : `base is this library's address from the domain forward, beginning and ending with a slash — ${JSON.stringify(value.base)} is not`;
    },
};
