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

function main(argv) {
    const outDir = argv[2] && !argv[2].startsWith('--') ? argv[2] : path.resolve('public');

    writeRedirects(P1_REDIRECTS, outDir);
    console.log(`wrote ${P1_REDIRECTS.length} redirect pages to ${outDir}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main(process.argv);
}
