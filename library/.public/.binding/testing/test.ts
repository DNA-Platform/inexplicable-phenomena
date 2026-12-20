import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { heard } from '../children';
import { configuration } from '../vite.config';
import type { Answer, Suite } from './testing';

const binding = dirname(dirname(fileURLToPath(import.meta.url)));
const suites = JSON.parse(process.argv[2]) as Suite[];
const config = configuration({ isPreview: false });
const server = await createServer({
    ...config,
    configFile: false,
    logLevel: 'error',
    cacheDir: join(binding, 'node_modules', '.vite', 'testing'),
    server: { ...config.server, port: 0, watch: null },
});

try {
    await server.listen();
    const address = server.resolvedUrls?.local[0];
    const answers: Answer[] = [];
    for (const suite of suites) {
        const [program, ...args] = suite.runner.trim().split(/\s+/u);
        const { status, out } = await heard(program, [...args, suite.file], binding, { ...process.env, BINDING_ADDRESS: address })
            .catch((error: Error) => ({ status: null, out: `${suite.runner} could not be started: ${error.message}` }));
        answers.push({ suite, kept: status === 0, out });
    }
    process.stdout.write(`${JSON.stringify(answers)}\n`);
} finally {
    await server.close();
}
