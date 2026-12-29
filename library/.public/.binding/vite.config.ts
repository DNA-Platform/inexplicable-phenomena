import { searchForWorkspaceRoot, type ConfigEnv, type UserConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createReadStream, existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { configure } from './configuration/configuration';
import { template } from './rendering/page';
import { byAddress, contentTypes } from './inventory/filenames';
import { handed, retaking, retakes } from './inventory/retaken';
import { handedPlaces } from './children';
import { holding } from './catalogue/holds';
import { references } from './reference/transform';
import { serving } from './assembly/serving';
import { around } from './inventory/library';

const binding = dirname(fileURLToPath(import.meta.url));
const chosen = configure(binding);
const { face, library } = around(binding);

// The library and its catalogue are requested when needed and are not captured once. A request
// costs a directory walk and a parse of the covers of every book. Measured on Doug's library, that
// takes well under a tenth of a second with no book loaded, so a plugin that needs an address gets
// it at once.
//
// The inventory is taken again when the library changes. The library and the catalogue were built
// here, at config load, and passed to every plugin as objects, so a dev server that stayed open
// served the library as it was at startup. Every plugin below now reads one inventory, which the
// watcher invalidates.
//
// A child process of a bind receives the places. Sprint 112, D1. Its parent wrote the places of
// the catalogue to a file and named the file in the environment of the child, so the child reads
// that file and does not read the library again.
const places = process.env[handedPlaces];
const held = places === undefined ? retaking(binding, chosen) : handed(binding, chosen, places);
const dependencies = (JSON.parse(readFileSync(join(binding, 'package.json'), 'utf8')) as { dependencies?: Record<string, string> }).dependencies ?? {};
const installed = Object.keys(dependencies);
const packagesPointedAtByPath = Object.entries(dependencies).filter(([, where]) => where.startsWith('file:')).map(([name]) => name);

export const configuration = (env: Pick<ConfigEnv, 'isPreview'>): UserConfig => ({
    root: binding,
    base: chosen.resolution.base,
    publicDir: existsSync(resolve(binding, 'public')) ? resolve(binding, 'public') : false,
    appType: env.isPreview ? 'mpa' : 'spa',
    plugins: [
        // Fast refresh is disabled for the modules that the binder generates. The React plugin
        // self-accepts every file that it transforms, and calls `import.meta.hot.invalidate()` from
        // inside its callback when it cannot preserve the module. A book module exports a value, so the
        // plugin can never preserve it, and that call cancelled the accept of the book itself. These
        // modules have no state and are not components, so disabling fast refresh loses nothing.
        react({ exclude: [/[\\/]application[\\/](books[\\/].*|books|routes|stylesheets|opened)\.?[jt]sx?$/u], babel: { parserOpts: { plugins: ['decorators-legacy'] } } }),
        { name: 'binding:template', transformIndexHtml: html => template(html, chosen) },
        // This plugin runs first and updates the inventory, so every plugin after it reads the library
        // in its current state and not in its state at startup.
        retakes(binding, chosen, held),
        // This plugin validates the library against its specification and reports a failure as a compile
        // error. Every book has its three dot-chapters, exactly one book is its own subject and one is
        // its own author, every book reaches both, every table names its contents, and every reference
        // resolves. A library that fails one of these rules does not compile, here or in the batch. The
        // plugin does not run in a child process of a bind, because the parent validated the library in
        // its catalogue phase before the child started.
        ...(places === undefined ? [holding(held)] : []),
        // This plugin resolves the notation before any other plugin compiles the file. Its output is the
        // ordinary [copy](url) that the runtime reads, so no later step receives a sigil.
        references(held),
        // This plugin serves the generated modules and does not read them from the disk. It uses no file
        // that a previous bind wrote, so a library with no generated files still runs, and files generated
        // from an older source are never served.
        serving(binding, chosen, held),
        // The address of a book is the address of its page. GitHub Pages redirects /turing to /turing/,
        // which is the address of the page. The preview does the same, so a link that works on GitHub
        // Pages works here.
        {
            name: 'binding:addresses',
            configurePreviewServer: server => {
                server.middlewares.use((request, response, next) => {
                    const path = (request.url ?? '').split('?')[0];
                    if (path.endsWith('/') || path.includes('.') || !existsSync(join(face, path.slice(1), 'index.html'))) return next();
                    response.statusCode = 301;
                    response.setHeader('Location', `${path}/`);
                    response.end();
                });
            },
        },
        // This plugin serves a picture or a document beside a chapter at the address to which the bind
        // copies it. A literal that names such a file is written as `/<folder>/<file>`, and only the render
        // of the batch copies a file to that address. The dev server returned the page for that address,
        // so an Image was empty until a bind. Measured 2026-10-05 on Doug's design book, with fifty
        // photographs. Doug: "Yes, apply and test it." The plugin reads the library at each request, so it
        // serves a file that is added while the server runs, with the content type of its extension.
        // Documents since Sprint 125.
        {
            name: 'binding:resources',
            configureServer: server => {
                server.middlewares.use((request, response, next) => {
                    const asked = decodeURIComponent((request.url ?? '').split('?')[0]);
                    for (const book of held.library().books)
                        for (const one of [...book.resources.values()].flat())
                            if (byAddress(one.type) && asked === `${chosen.resolution.base}${book.folder}/${one.file}`) {
                                response.setHeader('Content-Type', contentTypes[one.type]);
                                return void createReadStream(join(book.path, one.file)).pipe(response);
                            }
                    next();
                });
            },
        },
    ],
    build: {
        outDir: face,
        emptyOutDir: false,
        // The bundle is one chunk, which is the correct shape for a book. Measured 2026-09-15: the
        // entry is 911.5 kB by vite's own metric and 282 kB over the wire, and katex is about 269 kB
        // of it. A split is possible: manualChunks on katex and react-dom would do it, and it would be
        // worth doing for a page within which a reader navigates. These pages are prerendered, and a
        // reader moves between them by loading another page, so a second request gains nothing, and the
        // warning assumes an application of another kind. The limit is set above the size that the
        // binder ships, so the warning appears only when the bundle grows.
        chunkSizeWarningLimit: 1000,
    },
    server: {
        fs: { allow: [searchForWorkspaceRoot(binding), library] },
        // A child process of a bind has no watcher. The option is set here because Vite reads it from this
        // file. A child that passed `watch: null` to `createServer` had no effect: Vite merges the call over
        // this file and its merge skips a null, so chokidar started in every child, and the plugin of the
        // inventory added the whole library to it. That cost 12 of the 24 s of a one-book child at 195 books,
        // and more with every file. Measured 2026-10-17, Sprint 112, U1. The workbench sets nothing and
        // still watches.
        ...(places === undefined ? {} : { watch: null }),
    },
    // A child process, which serves no browser, has no dependency optimizer. `noDiscovery` with an empty
    // `include` is the Vite setting for that, and both children passed it. The React plugin adds React to
    // `include`, and the merge of Vite joins lists, so the optimizer ran in every child. That did no harm
    // while its cache was current. The first bind after this file changed made the cache stale, two children
    // rebuilt it at the same time, and Windows refused the second rename with EPERM, 2026-10-18. `disabled`
    // is the Vite option that clears the list after the plugins have added to it. It is deprecated, Vite
    // 7.3.1 still honours it, and a promise checks that.
    ...(places === undefined ? {} : { optimizeDeps: { noDiscovery: true, include: [], disabled: true } }),
    // One copy of each package, the copy of the binding. A book outside .binding resolves a package by
    // walking up its own folders. In a repository that contains the workspace, that walk reaches a
    // checkout before the node_modules of the binding. dedupe pins these packages to the binding, so a
    // library runs with the packages that it installed.
    //
    // The list is every package that the binding installed and not a list written by hand. A book is
    // a source file outside node_modules, so it resolves no package unless the binding gives the
    // location, and a list written by hand names only the packages that its writer anticipated.
    // Measured 2026-09-15: a book that imported `chroma-js` to mix a palette failed the bundle with
    // "Rollup failed to resolve import", because the binding had installed the package and this list
    // did not name it. The books of a library may import exactly the packages that the library
    // installs, and package.json already lists them.
    resolve: {
        dedupe: installed,
        // A chapter is the module, and a resource is not. A book folder may contain a chapter and its own
        // code under one name, `4-the-movements.tsx` documenting `4-the-movements.ts`, and the assembly
        // imports a chapter without an extension. Vite resolves .ts before .tsx by default, so it loaded
        // the code in place of the chapter and ran it. Measured 2026-09-16: the build failed on
        // "Unexpected token o, nothing wri... is not valid JSON", which was an importer printing its
        // usage where the binder expected a book. In a library, .tsx has priority.
        extensions: ['.tsx', '.jsx', '.mjs', '.js', '.mts', '.ts', '.json'],
    },
    // dedupe affects only the modules that Vite resolves, and on the server Vite does not resolve our
    // own packages. Vite externalises a dependency for SSR, so Node loads `chemistry.js` from its own
    // folder and walks up from there for react. That walk reaches the checkout above and not the
    // binding, which is the case that the dedupe above prevents. Two copies of react produce a null
    // hook dispatcher. Measured 2026-09-16, that was the whole defect: every page bound under .me was
    // an 854-byte shell with the errored-boundary marker of React, and the build reported success.
    //
    // The packages that this library refers to by path are therefore bundled and not externalised.
    // They are read from package.json, like the dedupe list, because a `file:` dependency is by
    // definition a package whose folder is outside the binding, so its resolution does not use the
    // binding.
    ssr: { noExternal: packagesPointedAtByPath },
    esbuild: {
        keepNames: true,
        tsconfigRaw: { compilerOptions: { experimentalDecorators: true, useDefineForClassFields: false } },
    },
});

export default configuration;
