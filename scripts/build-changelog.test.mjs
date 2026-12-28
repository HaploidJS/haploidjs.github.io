import test from 'node:test';
import assert from 'node:assert/strict';

import { parseChangelog } from './build-changelog.mjs';

const SAMPLE = `## 2.1.0 (2025-04-03)

- feat: support entry.type ([6faed92](https://github.com/HaploidJS/haploid/commit/6faed92))

# [2.1.0-beta.2](https://github.com/HaploidJS/haploid/compare/v2.1.0-beta.1...v2.1.0-beta.2) (2024-09-23)

### Bug Fixes

- remove cypress on check-build ([6070c7c](https://github.com/HaploidJS/haploid/commit/6070c7c))
`;

test('parses versions with mixed heading levels, links and dates', () => {
    const releases = parseChangelog(SAMPLE);

    assert.deepEqual(
        releases.map(release => [release.version, release.date]),
        [
            ['2.1.0', '2025-04-03'],
            ['2.1.0-beta.2', '2024-09-23'],
        ]
    );
});

test('keeps entries with and without a subsection, stripping commit hashes', () => {
    const releases = parseChangelog(SAMPLE);

    assert.deepEqual(releases[0].entries, [
        { section: '', text: 'feat: support entry.type' },
    ]);
    assert.deepEqual(releases[1].entries, [
        { section: 'Bug Fixes', text: 'remove cypress on check-build' },
    ]);
});

test('rejects input without any version heading', () => {
    assert.throws(() => parseChangelog('# Changelog\n\nno releases here'), /no releases/i);
});
