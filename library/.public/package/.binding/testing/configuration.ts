export type Testing = {
    runners: Record<string, string>;
};

export const testing = {
    fields: ['runners'] as (keyof Testing & string)[],
    defaults: { runners: { '.mjs': 'node', '.ts': 'node --import tsx' } } as Testing,
    check({ runners }: Testing): string | undefined {
        if (typeof runners !== 'object' || runners === null || Array.isArray(runners)) return 'runners must say what runs each type of test, such as { ".mjs": "node" }';
        for (const [type, command] of Object.entries(runners)) {
            if (!/^\.[^.\s]+$/u.test(type)) return `runners names "${type}", which is not the type of a file, such as ".mjs"`;
            if (typeof command !== 'string' || command.trim() === '') return `runners must say what runs a ${type}, such as "node"`;
        }
        return undefined;
    },
};
