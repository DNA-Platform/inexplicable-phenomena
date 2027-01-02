import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { atOnce, heard } from '../children';
import { configuration } from '../vite.config';
import type { Answer, Suite } from './testing';

const binding = dirname(dirname(fileURLToPath(import.meta.url)));
const suites = JSON.parse(process.argv[2]) as Suite[];

const answer = async (suite: Suite, environment: NodeJS.ProcessEnv): Promise<Answer> => {
    const [program, ...args] = suite.runner.trim().split(/\s+/u);
    const { status, out } = await heard(program, [...args, suite.file], binding, environment)
        .catch((error: Error) => ({ status: null, out: `${suite.runner} could not be started: ${error.message}` }));
    return { suite, kept: status === 0, out };
};

// The unit tests run first, four files at a time, because none of them opens the library. The library is
// served only when another file of tests is left, and those files run one after another.
const answers = await atOnce(suites.filter(suite => suite.isUnit), 4, suite => answer(suite, process.env));
const served = suites.filter(suite => !suite.isUnit);

const serve = async (): Promise<void> => {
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
        for (const suite of served) answers.push(await answer(suite, { ...process.env, BINDING_ADDRESS: address }));
    } finally {
        await server.close();
    }
};

if (served.length > 0) await serve();
process.stdout.write(`${JSON.stringify(answers)}\n`);
