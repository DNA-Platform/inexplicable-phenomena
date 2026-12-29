import { createServer } from 'vite';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const binding = dirname(dirname(fileURLToPath(import.meta.url)));

const server = await createServer({
    configFile: join(binding, 'vite.config.ts'),
    logLevel: 'error',
    // A child that specifies its books once and exits has no hot reload. It has no watcher either: the
    // configuration file sets that, because a null written here has no effect; see render.mjs.
    server: { middlewareMode: true, hmr: false, ws: false },
    // It has no dependency optimizer, which the configuration file also sets, for the reason in render.mjs.
    appType: 'custom',
    ssr: { external: true },
});

try {
    await server.ssrLoadModule(join(binding, 'rendering', 'dom.ts'));
    const { specify } = await server.ssrLoadModule(join(binding, 'specification', 'specify.ts'));
    const answers = await specify(server, process.argv.slice(2));
    // The answers and the cost, in the last line of the output: the peak resident set, in megabytes.
    process.stdout.write(JSON.stringify({ answers, peak: Math.round(process.resourceUsage().maxRSS / 1024) }) + '\n');
    process.exitCode = answers.some(one => one.failures.length > 0) ? 1 : 0;
} finally {
    await server.close();
}
