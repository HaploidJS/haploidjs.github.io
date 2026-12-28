import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { generateRedirectPage, writeRedirects } from './generate-redirects.mjs';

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
