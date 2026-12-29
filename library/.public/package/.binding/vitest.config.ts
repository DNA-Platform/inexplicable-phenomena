import { defineConfig } from 'vitest/config';

// The test suite of the binder, run WITHOUT the plugins of the binder.
//
// Doug, 2026-09-18: ".binder should ship with a test suite of its components."
//
// This file does not load `vite.config.ts`, and that is the reason for this file. Those plugins
// validate the LIBRARY against its specification at `buildStart`. That is correct for a build and
// wrong for a unit suite: the promises of the parser do not depend on whether Doug's library is
// well-formed, and a compiler that does not start for an invalid library would hide every broken
// component behind a broken library. Measured on the day this file was written: a suite for the
// notation could not run because a table of contents three folders away had a missing chapter.
//
// There are three projects, because there are three kinds of test. Doug, 2026-09-19: "don't confuse
// unit / regression / performance." A unit test is a promise about a component and runs in
// milliseconds. A regression test binds the test library from start to end and reads the pages. A
// performance test duplicates that library and reports the cost of the compiler for it. `npm test`
// runs the first. The other two have their own scripts, because people stop running a suite that
// takes a minute.
export default defineConfig({
    test: {
        // No project includes a galley. A regression or performance test copies the test library as a galley
        // under `.test/.galleys/`, with a copy of this binder beside it, including its suites. A project
        // that included a galley would run every promise twice, the second time against a copy.
        projects: [
            { test: { name: 'unit', include: ['**/*.test.ts', '**/*.test.tsx'], exclude: ['node_modules/**', 'application/**', '.test/.galleys/**'] } },
            { test: { name: 'regression', include: ['.test/*.regression.ts'], testTimeout: 600000, hookTimeout: 60000 } },
            { test: { name: 'performance', include: ['.test/*.performance.ts'], testTimeout: 600000, hookTimeout: 60000 } },
        ],
    },
});
