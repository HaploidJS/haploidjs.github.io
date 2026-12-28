import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Legacy (VuePress) -> current redirects.
 *
 * P1 only ships redirects whose target page already exists; the remaining
 * legacy routes are added in P2 together with their migrated pages. Targets
 * that are unchanged keep a single canonical page, so no redirect is emitted.
 */
export const P1_REDIRECTS = [
    // Guide index pages moved to the first guide page.
    { from: '/guide/', to: '/guide/getting-started' },
    { from: '/zh/guide/', to: '/zh/guide/getting-started' },
    // Migrated pages.
    { from: '/guide/getting-started.html', to: '/guide/getting-started' },
    { from: '/zh/guide/getting-started.html', to: '/zh/guide/getting-started' },
    { from: '/guide/migration-from-single-spa.html', to: '/guide/migration-from-single-spa' },
    { from: '/zh/guide/migration-from-single-spa.html', to: '/zh/guide/migration-from-single-spa' },
    { from: '/guide/register-app.html', to: '/guide/register-app' },
    { from: '/zh/guide/register-app.html', to: '/zh/guide/register-app' },
    { from: '/advanced/timeouts.html', to: '/advanced/timeouts' },
    { from: '/zh/advanced/timeouts.html', to: '/zh/advanced/timeouts' },
    // Legacy sandbox pages merged into one page; the anchors point at sections.
    { from: '/guide/sandbox.html', to: '/guide/sandbox' },
    { from: '/guide/sandbox/js-evalation.html', to: '/guide/sandbox#js-execution' },
    { from: '/guide/sandbox/dom-visit.html', to: '/guide/sandbox#dom-access' },
    { from: '/guide/sandbox/env-proxy.html', to: '/guide/sandbox#environment-proxy' },
    { from: '/guide/sandbox/events.html', to: '/guide/sandbox#local-events' },
    { from: '/zh/guide/sandbox.html', to: '/zh/guide/sandbox' },
    { from: '/zh/guide/sandbox/js-evalation.html', to: '/zh/guide/sandbox#js-%E6%89%A7%E8%A1%8C' },
    { from: '/zh/guide/sandbox/dom-visit.html', to: '/zh/guide/sandbox#dom-%E8%AE%BF%E9%97%AE' },
    { from: '/zh/guide/sandbox/env-proxy.html', to: '/zh/guide/sandbox#%E7%8E%AF%E5%A2%83%E4%BB%A3%E7%90%86' },
    { from: '/zh/guide/sandbox/events.html', to: '/zh/guide/sandbox#%E6%9C%AC%E5%9C%B0%E4%BA%8B%E4%BB%B6' },
];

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

export function writeRedirects(mappings, outDir, { existingTargets = new Set() } = {}) {
    for (const { from, to } of mappings) {
        // A legacy `<page>.html` file would be served instead of the clean URL's
        // directory index by GitHub Pages, trapping it in a self-redirect loop.
        if (existingTargets.has(to)) {
            console.log(`skip ${from} -> ${to} (clean URL already has a real page)`);
            continue;
        }

        let relative = from.replace(/^\/+/, '');

        if (relative.endsWith('/')) {
            relative += 'index.html';
        }

        const file = path.join(outDir, relative);

        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, generateRedirectPage(to));
    }
}

function collectExistingTargets(distDir) {
    const existing = new Set();

    for (const { to } of P1_REDIRECTS) {
        const indexFile = path.join(distDir, `${to.replace(/^\/+/, '')}/index.html`);

        if (fs.existsSync(indexFile)) {
            existing.add(to);
        }
    }

    return existing;
}

function main(argv) {
    const outDir = argv[2] && !argv[2].startsWith('--') ? argv[2] : path.resolve('public');
    const distDir = argv.includes('--dist') ? path.resolve(argv[argv.indexOf('--dist') + 1]) : path.resolve('dist');

    writeRedirects(P1_REDIRECTS, outDir, { existingTargets: collectExistingTargets(distDir) });
    console.log(`redirects written to ${outDir} (conflicting pages skipped)`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main(process.argv);
}
