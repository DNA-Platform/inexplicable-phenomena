import { createServer } from 'vite';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const binding = dirname(dirname(fileURLToPath(import.meta.url)));

// A prerender has no hot module replacement. A server that renders its pages and exits has no client
// to update, and it would open a websocket port that a watching server may already use. Measured
// 2026-09-19, when one child rendered each page: "Port 24678 is already in use", once for each child
// after the first.
const server = await createServer({
    configFile: join(binding, 'vite.config.ts'),
    logLevel: 'error',
    // A prerender also has no watcher, although this call does not set it. Vite merges this call over the
    // configuration file and skips a null, so `watch: null` written here had no effect, and every child
    // watched the whole library until 2026-10-17. The configuration file sets it, for every server whose
    // parent passed it the places. Sprint 112, U1.
    server: { middlewareMode: true, hmr: false, ws: false },
    // A prerender has no dependency optimizer either, and the configuration file sets that too. A child
    // serves no browser, and two children that started at the same time wrote and cleared one cache
    // together: EPERM, 2026-10-17 and 2026-10-18. A setting here was not enough, because the React
    // plugin adds to the list that the setting empties.
    appType: 'custom',
    ssr: { external: true },
});

// The orders are in a file: the pages to render and the pages to write again from stored markup, because
// a thousand reused pages do not fit in an argument list (Sprint 109). Every order is in the one file,
// and this child receives the index of its own order, because the children run at the same time, and a
// file that each child rewrote would be read by the wrong child.
const order = JSON.parse(readFileSync(process.argv[2], 'utf8'))[Number(process.argv[3])];

try {
    await server.ssrLoadModule(join(binding, 'rendering', 'dom.ts'));
    const { draw } = await server.ssrLoadModule(join(binding, 'rendering', 'draw.ts'));
    const done = await draw(server, order);
    // The cost, in the last line of the output: the peak resident set, in megabytes.
    process.stdout.write(JSON.stringify({ ...done, peak: Math.round(process.resourceUsage().maxRSS / 1024) }) + '\n');
} finally {
    await server.close();
}
