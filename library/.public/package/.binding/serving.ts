import { createServer } from 'vite';
import { configuration } from './vite.config';

// The binder as a server for its own library, which is the second entry beside binding.ts. `bind` is
// a batch that runs every phase and exits. This entry keeps the binder running, so that an author
// sees a page while they are still writing it.
//
// Before this file, `dev` was plain `vite`, and that was the bootstrap problem: the dev server
// served application/books.ts, application/routes.ts and one module for each book, which are
// artifacts that a PREVIOUS bind wrote to the disk. The dev server therefore depended on the batch
// and could not produce the files that it served, and a library whose generated files were stale or
// missing served a stale or broken page with no report. This file does not change the files that are
// served. It changes the process that serves them, and the phases are to move into this entry next.
//
// The configuration is passed in and not loaded again, as binding.ts passes it to build(): the two
// entries are of the same kind and get the configuration in the same way. specification/specify.mjs
// uses createServer({ configFile }) instead, because it runs in a spawned process that has no
// configuration yet. Here the configuration already exists, and loading it twice would read
// .pubconfig twice, with two results that could differ.
//
// No port is named. Doug, 2026-09-17: "Keep that as build and you have your dev". `preview` is
// fixed at 4242 because Doug keeps a tab open at that port on the built site, so the dev server
// takes another port and does not compete for 4242.
export const serving = async (): Promise<void> => {
    const server = await createServer({ ...configuration({ isPreview: false }), configFile: false });
    await server.listen();
    server.printUrls();
};

await serving();
