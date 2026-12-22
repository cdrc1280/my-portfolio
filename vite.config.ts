import inertia from '@inertiajs/vite';
import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig, lazyPlugins } from 'vite-plus';

type ModuleGraph = { getModuleInfo(id: string): { importers: readonly string[] } | null };

/** Entry points a visitor can load without logging in. */
const PUBLIC_ROOT = /resources\/js\/(app\.tsx|pages\/(public|auth)\/|pages\/error\.tsx)/;
const SHARED_CODE = /resources\/js\/(components|hooks|lib|layouts|routes|actions|wayfinder|types)\//;
const publicModules = new Set<string>();

/** Whether a public entry reaches the module through static imports (lazy imports don't count). */
function isPublic(id: string, graph: ModuleGraph, visiting = new Set<string>()): boolean {
    if (publicModules.has(id) || PUBLIC_ROOT.test(id)) {
        publicModules.add(id);

        return true;
    }

    if (visiting.has(id)) {
        return false;
    }

    visiting.add(id);
    const found = (graph.getModuleInfo(id)?.importers ?? []).some((importer) => isPublic(importer, graph, visiting));

    if (found) {
        publicModules.add(id);
    }

    return found;
}

/** Chunk for a module: null keeps it in its page's own chunk. */
function chunkFor(id: string, graph: ModuleGraph): string | null {
    const npm = id.includes('node_modules');

    if (!npm && !SHARED_CODE.test(id)) {
        return null;
    }

    if (!isPublic(id, graph)) {
        return 'admin';
    }

    return npm ? 'vendor' : 'shared';
}

export default defineConfig({
    plugins: lazyPlugins(() => [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.tsx'],
            refresh: true,
        }),
        inertia(),
        react(),
        babel({
            presets: [reactCompilerPreset()],
        }),
        tailwindcss(),
        wayfinder({
            formVariants: true,
        }),
    ]),
    // On Vercel each file request can start its own container, so a visit should need few files:
    // npm packages in `vendor`, shared app code in `shared`, and everything only the CMS uses in `admin`,
    // so public visitors never download admin code. Pages keep their own chunks because app.blade.php
    // loads the current page's chunk through the Vite manifest.
    build: {
        rolldownOptions: {
            output: {
                codeSplitting: {
                    // A group also captures its dependencies, so the public chunks must claim theirs first.
                    groups: (['vendor', 'shared', 'admin'] as const).map((chunk, index) => ({
                        name: (id: string, graph: ModuleGraph) => (chunkFor(id, graph) === chunk ? chunk : null),
                        priority: 30 - index * 10,
                    })),
                },
            },
        },
    },
    // The SSR bundle includes its dependencies, so production only needs Node + bootstrap/ssr
    // (no node_modules in the Vercel image).
    ssr: {
        noExternal: true,
    },
    server: {
        // Inside Docker the dev server listens on all interfaces, while the
        // browser on the host reaches it (and its HMR socket) via localhost.
        host: process.env.VITE_HOST ?? 'localhost',
        port: Number(process.env.VITE_PORT ?? 5173),
        strictPort: true,
        hmr: { host: process.env.VITE_HMR_HOST ?? 'localhost' },
        watch: {
            ignored: [
                '**/.agents/**',
                '**/.claude/**',
                '**/.cursor/**',
                '**/.junie/**',
                '**/vendor/**',
                '**/graphify-out/**',
            ],
        },
    },
});
