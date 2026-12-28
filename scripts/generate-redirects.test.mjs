import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { generateRedirectPage, writeRedirects } from './generate-redirects.mjs';

/**
 * The `existingTargets` set contains clean URLs that already have a real page
 * in the build output. A legacy `<page>.html` file with the same name would be
 * served instead of that directory index by GitHub Pages, trapping the clean
 * URL in a self-redirect loop — such redirects must be skipped.
 */

test('redirect page refreshes to the target and declares the canonical url', () => {
    const html = generateRedirectPage('/guide/register-app');

    assert.match(html, /http-equiv="refresh" content="0; url=\/guide\/register-app"/);
    assert.match(html, /rel="canonical" href="https:\/\/haploidjs\.github\.io\/guide\/register-app"/);
});

test('writeRedirects emits one file per mapping and is idempotent', () => {
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'redirects-'));
    const mappings = [
        { from: '/guide/getting-started.html', to: '/guide/getting-started' },
        { from: '/zh/guide/getting-started.html', to: '/zh/guide/getting-started' },
        { from: '/guide/', to: '/guide/getting-started' },
    ];

    writeRedirects(mappings, outDir);
    writeRedirects(mappings, outDir);

    const first = fs.readFileSync(path.join(outDir, 'guide/getting-started.html'), 'utf8');
    const second = fs.readFileSync(path.join(outDir, 'guide/getting-started.html'), 'utf8');

    assert.equal(first, second);
    assert.ok(fs.existsSync(path.join(outDir, 'zh/guide/getting-started.html')));
    assert.ok(fs.existsSync(path.join(outDir, 'guide/index.html')));

    fs.rmSync(outDir, { recursive: true, force: true });
});

test('skips redirects whose target page already exists at the same path', () => {
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'redirects-pruned-'));
    const mappings = [{ from: '/guide/getting-started.html', to: '/guide/getting-started' }];

    writeRedirects(mappings, outDir, { existingTargets: new Set(['/guide/getting-started']) });

    assert.equal(fs.existsSync(path.join(outDir, 'guide/getting-started.html')), false);

    fs.rmSync(outDir, { recursive: true, force: true });
});

test('keeps redirects whose target is not a live page yet', () => {
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'redirects-kept-'));

    writeRedirects([{ from: '/guide/preload.html', to: '/guide/preload' }], outDir, {
        existingTargets: new Set(),
    });

    assert.ok(fs.existsSync(path.join(outDir, 'guide/preload.html')));

    fs.rmSync(outDir, { recursive: true, force: true });
});
