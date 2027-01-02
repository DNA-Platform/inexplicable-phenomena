// The sandbox: the runner on a copy of the library, so that a save in the library changes nothing in a run.
//
//     node library/.public/.binding/scripts/sandbox.mjs
//     node library/.public/.binding/scripts/sandbox.mjs on-wireframes promises
//
// It copies the library as it is at that moment to a temporary folder and serves the copy on a free port, with the
// configuration of the binder and no watcher. Then it starts the runner of the copy with the words that it was
// given, so the files of tests come from the same moment as the chapters. The site of the workbench is not
// used and the workbench does not have to be open. When it is open, the tests use its browser. At the end the sandbox stops its server and removes its folder. It exits as the runner does.
//
// The copy has no packages of its own. A link leads to the node_modules of the repository, so a change to the
// built package or to chemistry during a run does reach the run. The sandbox removes the link before it removes
// the folder, and when the link stays it leaves the folder. A run that is killed leaves it too, and Ctrl+C does not.
// The first line of the output is the path of the folder. To remove it by hand, remove node_modules in it first: that
// is the link.
//
// To approve a view, run its file in the library and not here, because its record is saved beside it.

import { spawn } from 'node:child_process';
import { cpSync, existsSync, lstatSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer, loadConfigFromFile } from 'vite';
import { openWorkbench } from './open.mjs';

const binding = dirname(dirname(fileURLToPath(import.meta.url)));
const library = dirname(dirname(binding));
const repository = dirname(library);
const packages = join(repository, 'node_modules');
const left = new Set(['node_modules', '.lib', '.git']);
const seconds = since => `${((Date.now() - since) / 1000).toFixed(1)} s`;

const began = Date.now();
const folder = mkdtempSync(join(realpathSync.native(tmpdir()), 'sandbox-'));
const copy = join(folder, basename(library));
const copied = join(copy, relative(library, binding));
const link = join(folder, 'node_modules');
let server;
process.on('SIGINT', () => undefined);
console.log(`The copy is in ${folder}`);

const remove = async () => {
    await server?.close();
    if (existsSync(link)) unlinkSync(link);
    if (lstatSync(link, { throwIfNoEntry: false }) !== undefined) return console.log(`The link to node_modules is still there, so the folder stays: ${folder}`);
    rmSync(folder, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
};

try {
    cpSync(library, copy, { recursive: true, filter: from => !left.has(basename(from)) });
    cpSync(join(repository, 'package.json'), join(folder, 'package.json'));
    symlinkSync(packages, link, 'junction');
    const taken = seconds(began);

    const prepared = join(binding, 'node_modules', '.vite', 'deps', '_metadata.json');
    const include = existsSync(prepared) ? Object.keys(JSON.parse(readFileSync(prepared, 'utf8')).optimized) : [];
    const { config: given } = await loadConfigFromFile({ command: 'serve', mode: 'development', isPreview: false }, join(copied, 'vite.config.ts'));
    server = await createServer({
        ...given,
        configFile: false,
        logLevel: 'error',
        optimizeDeps: { ...given.optimizeDeps, include },
        server: { ...given.server, port: 5400, watch: null, fs: { allow: [...given.server.fs.allow, repository] } },
    });
    await server.listen();
    const address = `http://localhost:${server.httpServer.address().port}${given.base}`;
    console.log(`The copy took ${taken}, and the server was ready after ${seconds(began)}: ${address}`);

    const browser = (await openWorkbench(library))?.browser;
    const runner = spawn(process.execPath, [join(copied, 'scripts', 'runner.mjs'), ...process.argv.slice(2)], { stdio: 'inherit', env: { ...process.env, BINDING_ADDRESS: address, ...browser === undefined ? {} : { BINDING_BROWSER: browser } } });
    process.exitCode = await new Promise(resolve => runner.on('close', resolve));
} finally {
    await remove();
    console.log(`The sandbox ended after ${seconds(began)}.`);
}
