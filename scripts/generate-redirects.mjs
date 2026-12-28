import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Complete legacy (VuePress) -> current URL map.
 *
 * The list is frozen so the guarantee survives the removal of the old
 * `docs/` tree. Every entry is either emitted as a redirect page or pruned
 * because its clean target already has a real page (see isShadowedLegacyUrl).
 */
export const LEGACY_REDIRECTS = [
    // Advanced guides.
    { from: '/advanced/cdn-escape.html', to: '/advanced/cdn-escape' },
    { from: '/advanced/css-process.html', to: '/advanced/css-process' },
    { from: '/advanced/custom-container.html', to: '/advanced/custom-container' },
    { from: '/advanced/destroy.html', to: '/advanced/destroy' },
    { from: '/advanced/faq.html', to: '/advanced/faq' },
    { from: '/advanced/nest.html', to: '/advanced/nest' },
    { from: '/advanced/plug-in.html', to: '/advanced/plug-in' },
    { from: '/advanced/resource-fetch.html', to: '/advanced/resource-fetch' },
    { from: '/advanced/restorability.html', to: '/advanced/restorability' },
    { from: '/advanced/timeouts.html', to: '/advanced/timeouts' },
    // Guide index pages moved to the first guide page.
    { from: '/guide/', to: '/guide/getting-started' },
    { from: '/zh/guide/', to: '/zh/guide/getting-started' },
    // Guides.
    { from: '/guide/async-navigation-cancelation.html', to: '/guide/async-navigation-cancelation' },
    { from: '/guide/getting-started.html', to: '/guide/getting-started' },
    { from: '/guide/keep-alive.html', to: '/guide/keep-alive' },
    { from: '/guide/migration-from-single-spa.html', to: '/guide/migration-from-single-spa' },
    { from: '/guide/preload.html', to: '/guide/preload' },
    {
        from: '/guide/principle/concurrent-scheduling.html',
        to: '/guide/principle/concurrent-scheduling',
    },
    { from: '/guide/register-app.html', to: '/guide/register-app' },
    { from: '/guide/router-dead-loop-detect.html', to: '/guide/router-dead-loop-detect' },
    { from: '/zh/guide/async-navigation-cancelation.html', to: '/zh/guide/async-navigation-cancelation' },
    { from: '/zh/guide/getting-started.html', to: '/zh/guide/getting-started' },
    { from: '/zh/guide/keep-alive.html', to: '/zh/guide/keep-alive' },
    { from: '/zh/guide/migration-from-single-spa.html', to: '/zh/guide/migration-from-single-spa' },
    { from: '/zh/guide/preload.html', to: '/zh/guide/preload' },
    {
        from: '/zh/guide/principle/concurrent-scheduling.html',
        to: '/zh/guide/principle/concurrent-scheduling',
    },
    { from: '/zh/guide/register-app.html', to: '/zh/guide/register-app' },
    { from: '/zh/guide/router-dead-loop-detect.html', to: '/zh/guide/router-dead-loop-detect' },
    { from: '/zh/advanced/cdn-escape.html', to: '/zh/advanced/cdn-escape' },
    { from: '/zh/advanced/css-process.html', to: '/zh/advanced/css-process' },
    { from: '/zh/advanced/custom-container.html', to: '/zh/advanced/custom-container' },
    { from: '/zh/advanced/destroy.html', to: '/zh/advanced/destroy' },
    { from: '/zh/advanced/faq.html', to: '/zh/advanced/faq' },
    { from: '/zh/advanced/nest.html', to: '/zh/advanced/nest' },
    { from: '/zh/advanced/plug-in.html', to: '/zh/advanced/plug-in' },
    { from: '/zh/advanced/resource-fetch.html', to: '/zh/advanced/resource-fetch' },
    { from: '/zh/advanced/restorability.html', to: '/zh/advanced/restorability' },
    { from: '/zh/advanced/safe-mode.html', to: '/zh/advanced/safe-mode' },
    { from: '/zh/advanced/timeouts.html', to: '/zh/advanced/timeouts' },
    // Legacy sandbox pages merged into one page; the anchors point at sections.
    { from: '/guide/sandbox/', to: '/guide/sandbox' },
    { from: '/guide/sandbox/dom-visit.html', to: '/guide/sandbox#dom-access' },
    { from: '/guide/sandbox/env-proxy.html', to: '/guide/sandbox#environment-proxy' },
    { from: '/guide/sandbox/events.html', to: '/guide/sandbox#local-events' },
    { from: '/guide/sandbox/js-evalation.html', to: '/guide/sandbox#js-execution' },
    { from: '/zh/guide/sandbox/', to: '/zh/guide/sandbox' },
    { from: '/zh/guide/sandbox/dom-visit.html', to: '/zh/guide/sandbox#dom-%E8%AE%BF%E9%97%AE' },
    {
        from: '/zh/guide/sandbox/env-proxy.html',
        to: '/zh/guide/sandbox#%E7%8E%AF%E5%A2%83%E4%BB%A3%E7%90%86',
    },
    { from: '/zh/guide/sandbox/events.html', to: '/zh/guide/sandbox#%E6%9C%AC%E5%9C%B0%E4%BA%8B%E4%BB%B6' },
    {
        from: '/zh/guide/sandbox/js-evalation.html',
        to: '/zh/guide/sandbox#js-%E6%89%A7%E8%A1%8C',
    },
];

function listMarkdownFiles(dir) {
    const files = [];

    if (!fs.existsSync(dir)) {
        return files;
    }

    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const absolute = path.join(dir, entry.name);

        if (entry.isDirectory()) {
            files.push(...listMarkdownFiles(absolute));
        } else if (/\.mdx?$/.test(entry.name)) {
            files.push(absolute);
        }
    }

    return files;
}

/**
 * Derive the legacy VuePress URLs from an old docs tree (English at the root,
 * Chinese under /zh). `README.md` becomes the directory index, every other
 * page keeps its `.html` suffix. Locale landings (`/`, `/zh/`) are skipped
 * because the new landings share their paths.
 */
export function deriveLegacyRoutes(docsDir) {
    const routes = [];

    for (const file of listMarkdownFiles(docsDir)) {
        const relative = path
            .relative(docsDir, file)
            .replace(/\\/g, '/')
            .replace(/\.mdx?$/, '');
        const zh = relative === 'zh' || relative.startsWith('zh/');
        const base = zh ? relative.replace(/^zh\/?/, '') : relative;

        if (base === '' || base === 'README') {
            continue;
        }

        const isIndex = base.endsWith('/README');
        const cleanBase = isIndex ? base.slice(0, -'/README'.length) : base;

        routes.push({
            from: `${zh ? '/zh' : ''}/${cleanBase}${isIndex ? '/' : '.html'}`,
            to: `${zh ? '/zh' : ''}/${cleanBase}`,
        });
    }

    return routes;
}

export function generateRedirectPage(target) {
    return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <link rel="canonical" href="https://haploidjs.github.io${target}" />
    <title>Redirecting…</title>
  </head>
  <body>
    <p>
      This page moved to <a href="${target}">${target}</a>.
    </p>
  </body>
</html>
`;
}

/**
 * A legacy `<name>.html` (or `/<name>/`) URL is the shadow twin of the clean
 * `/<name>` page: GitHub Pages would serve the redirect instead of the
 * directory index, trapping the clean URL in a self-redirect loop. Such
 * entries are skipped; the clean page itself carries the traffic.
 */
export function isShadowedLegacyUrl(from, to, distDir) {
    const cleanFrom = from.replace(/^\/+/, '').replace(/\.html$/, '').replace(/\/$/, '');
    const cleanTarget = to.split('#')[0].replace(/^\/+/, '');

    if (cleanFrom !== cleanTarget) {
        return false;
    }

    return fs.existsSync(path.join(distDir, `${cleanTarget}/index.html`));
}

export function writeRedirects(mappings, outDir) {
    for (const { from, to } of mappings) {
        let relative = from.replace(/^\/+/, '');

        if (relative.endsWith('/')) {
            relative += 'index.html';
        }

        const file = path.join(outDir, relative);

        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, generateRedirectPage(to));
    }
}

/** Drop entries whose legacy URL would shadow an already-built clean page. */
export function resolveRedirects(routes, distDir) {
    return routes.filter(({ from, to }) => !isShadowedLegacyUrl(from, to, distDir));
}

/**
 * Every legacy URL must end up usable: either it has an emitted redirect page,
 * or its clean target is a real page in the build.
 */
export function findMissingRedirectPages(routes, publicDir, distDir) {
    const missing = [];

    for (const { from, to } of routes) {
        let relative = from.replace(/^\/+/, '');

        if (relative.endsWith('/')) {
            relative += 'index.html';
        }

        const hasRedirectPage = fs.existsSync(path.join(publicDir, relative));
        const target = to.split('#')[0];
        const hasCleanPage = fs.existsSync(
            path.join(distDir, `${target.replace(/^\/+/, '')}/index.html`)
        );

        if (!hasRedirectPage && !hasCleanPage) {
            missing.push(from);
        }
    }

    return missing;
}

function main(argv) {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const outDir = argv[2] && !argv[2].startsWith('--') ? argv[2] : path.resolve('public');
    const distDir = argv.includes('--dist')
        ? path.resolve(argv[argv.indexOf('--dist') + 1])
        : path.resolve('dist');

    const resolved = resolveRedirects(LEGACY_REDIRECTS, distDir);

    writeRedirects(resolved, outDir);
    console.log(
        `redirects written to ${outDir}: ${resolved.length} page(s), ${
            LEGACY_REDIRECTS.length - resolved.length
        } shadowed by clean pages`
    );
}

const isMain =
    process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
    main(process.argv);
}
