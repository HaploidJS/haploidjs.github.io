import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

/**
 * Framework sources are vendored so CI can build the docs site without a
 * sibling `haploid` checkout. Refresh the snapshots from a local checkout:
 *
 *   npm run update:sources                  # uses ../haploid
 *   npm run update:sources -- --root <path> # explicit framework checkout
 *   npm run update:sources -- --check       # verify snapshots are current
 */
const FILES = [
    ['CHANGELOG.md', 'scripts/vendor/haploid-CHANGELOG.md'],
    ['types/src/index.d.ts', 'scripts/vendor/haploid-index.d.ts'],
];

function resolveRoot(argv) {
    const flag = argv.indexOf('--root');

    if (flag !== -1 && argv[flag + 1]) {
        return path.resolve(argv[flag + 1]);
    }

    if (process.env.HAPLOID_REPO) {
        return path.resolve(process.env.HAPLOID_REPO);
    }

    return path.resolve(REPO_ROOT, '../haploid');
}

function main(argv) {
    const root = resolveRoot(argv);
    const check = argv.includes('--check');
    let failed = false;

    for (const [fromRelative, toRelative] of FILES) {
        const from = path.join(root, fromRelative);
        const to = path.join(REPO_ROOT, toRelative);

        if (!fs.existsSync(from)) {
            console.error(`missing ${from} (pass --root <haploid checkout>)`);
            failed = true;
            continue;
        }

        const content = fs.readFileSync(from);

        if (check) {
            const same = fs.existsSync(to) && fs.readFileSync(to).equals(content);

            console.log(`${same ? 'ok  ' : 'stale'} ${toRelative}`);
            failed ||= !same;
            continue;
        }

        fs.mkdirSync(path.dirname(to), { recursive: true });
        fs.writeFileSync(to, content);
        console.log(`updated ${toRelative} from ${from}`);
    }

    if (failed) {
        process.exitCode = 1;
    }
}

const isMain =
    process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
    main(process.argv);
}
