import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { P1_REDIRECTS } from './generate-redirects.mjs';

/**
 * P1 acceptance checks for the Starlight site:
 *
 * 1. Every legacy redirect declared by generate-redirects has its page.
 * 2. English and Chinese content pages stay in lockstep: any non-landing page
 *    present in one locale must exist in the other (landings are exempt).
 * 3. The Pagefind search index was produced by the build.
 *
 * Usage: node scripts/check-docs.mjs [distDir]
 */

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = path.join(root, 'src/content/docs');
const publicDir = path.join(root, 'public');

function listPages(dir) {
    const pages = [];

    if (!fs.existsSync(dir)) {
        return pages;
    }

    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const absolute = path.join(dir, entry.name);

        if (entry.isDirectory()) {
            pages.push(...listPages(absolute));
        } else if (/\.(md|mdx)$/.test(entry.name)) {
            pages.push(
                '/' +
                    path
                        .relative(dir, absolute)
                        .replace(/\\/g, '/')
                        .replace(/\.mdx?$/, '')
            );
        }
    }

    return pages;
}

/** Locale landing pages ("" after normalisation) are exempt from parity. */
function parityKeys(pages) {
    return new Set(
        pages
            .map(page => page.replace(/\/index$/, '').replace(/\/$/, ''))
            .filter(page => page.length > 0)
    );
}

/**
 * Generated, language-neutral pages (English-only by design, ADR-0004 decision).
 */
const LANGUAGE_NEUTRAL_PAGES = new Set(['/changelog', '/api']);

export function findProblems(distDir) {
    const problems = [];

    for (const { from, to } of P1_REDIRECTS) {
        let relative = from.replace(/^\/+/, '');

        if (relative.endsWith('/')) {
            relative += 'index.html';
        }

        if (fs.existsSync(path.join(publicDir, relative))) {
            continue;
        }

        // Legal skip: the clean URL already has a real page, so emitting the
        // legacy .html file would shadow it on GitHub Pages.
        if (fs.existsSync(path.join(distDir, `${to.replace(/^\/+/, '')}/index.html`))) {
            continue;
        }

        problems.push(`missing redirect page for ${from}`);
    }

    const english = listPages(docsDir).filter(page => !page.startsWith('/zh/'));
    // Chinese locale landings live at /zh/index and are exempt from parity.
    const chinese = listPages(path.join(docsDir, 'zh')).filter(page => page !== '/index');

    const englishKeys = new Set(Array.from(parityKeys(english)).filter(page => !LANGUAGE_NEUTRAL_PAGES.has(page)));
    const chineseKeys = new Set(
        Array.from(parityKeys(chinese.map(page => `/zh${page}`))).filter(
            page => !LANGUAGE_NEUTRAL_PAGES.has(page.replace(/^\/zh/, ''))
        )
    );

    for (const page of [...englishKeys].sort()) {
        if (!chineseKeys.has(`/zh${page}`)) {
            problems.push(`missing Chinese page for ${page}`);
        }
    }

    for (const page of [...chineseKeys].sort()) {
        if (!englishKeys.has(page.replace(/^\/zh/, ''))) {
            problems.push(`missing English page for ${page}`);
        }
    }

    if (!fs.existsSync(path.join(distDir, 'pagefind/pagefind.js'))) {
        problems.push('pagefind index missing from the build output');
    }

    // Redirect targets must really exist in the built site.
    for (const { to } of P1_REDIRECTS) {
        const pathname = to.split('#')[0];
        const target = path.join(distDir, `${pathname.replace(/^\/+/, '')}/index.html`);

        if (!fs.existsSync(target)) {
            problems.push(`redirect target does not exist in the build: ${to}`);
        }
    }

    // Both locale landings are required.
    for (const landing of ['src/pages/index.astro', 'src/content/docs/zh/index.mdx']) {
        if (!fs.existsSync(path.join(root, landing))) {
            problems.push(`missing locale landing: ${landing}`);
        }
    }

    return problems;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
    const distDir = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, 'dist');
    const problems = findProblems(distDir);

    if (problems.length) {
        console.error('docs checks failed:');
        for (const problem of problems) console.error(` - ${problem}`);
        process.exit(1);
    }

    console.log('docs checks passed');
}
