import { spawn } from 'node:child_process';
import { join } from 'node:path';

// The places of the catalogue, passed to every child. Sprint 112, D1. The parent writes the places of
// the catalogue to this file in its catalogue phase, and every child that it starts receives the path
// of the file in its environment. The configuration therefore detects that the server is a child of a
// bind: it starts no watcher, builds no catalogue, and does not load the library again. The workbench
// and the bundle are not started by a bind and do not receive the path. `.places.json` and
// `BINDING_PLACES` are proxy names.
export const placesOf = (binding: string): string => join(binding, '.places.json');
export const handedPlaces = 'BINDING_PLACES';

// The child processes of the binder, and the number that run at the same time. Two stages start one
// process for each batch: the specification reads a batch of books in one process, and the render
// renders a batch of pages in one process. Each stage ran its children one after another until
// 2026-10-16, on a machine with fourteen cores. The configuration of each stage now has the number
// that run at the same time, which is one unless a library sets more, and this loop is the only
// code that applies it. The next child starts when one exits. Every result is stored at the index of
// its order, so that results that arrive in another order produce no diff in the next bind. After a
// child fails, no further order is started, and the failure is thrown after the running children
// exit, so that no process is still running after the error.
export const atOnce = async <Order, Answer>(orders: Order[], parallel: number, run: (order: Order) => Promise<Answer>): Promise<Answer[]> => {
    const answers = new Array<Answer>(orders.length);
    const failures: unknown[] = [];
    let next = 0;
    const worker = async (): Promise<void> => {
        while (next < orders.length && failures.length === 0) {
            const index = next;
            next += 1;
            try {
                answers[index] = await run(orders[index]);
            } catch (failure) {
                failures.push(failure);
            }
        }
    };
    await Promise.all(Array.from({ length: Math.min(Math.max(parallel, 1), orders.length) }, worker));
    if (failures.length > 0) throw failures[0];

    return answers;
};

// Runs one child to its exit: Node on an entry with its arguments, in the binding, with its stdout
// collected and its stderr passed through. It returns the exit status with everything that the child
// printed. The caller reads the last line, which is the result of the child as JSON. The result
// includes the peak resident set of the child, so the report of a stage has the memory that a child
// of its batch or budget uses, and a library sets `batch`, `budget` and `parallel` from a measured
// number and not from a guess.
export type Closed = { status: number | null; out: string };

export const opened = (binding: string, args: string[], env: NodeJS.ProcessEnv): Promise<Closed> =>
    heard(process.execPath, args, binding, { ...process.env, ...env, [handedPlaces]: placesOf(binding) });

export const heard = (program: string, args: string[], cwd: string, env: NodeJS.ProcessEnv): Promise<Closed> => new Promise((resolve, reject) => {
    const child = spawn(program, args, { cwd, stdio: ['ignore', 'pipe', 'inherit'], env });
    let out = '';
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) => { out += chunk; });
    child.on('error', reject);
    child.on('close', status => resolve({ status, out }));
});

export const lastLine = (text: string): string => text.trim().split(/\r?\n/).at(-1) ?? '';
