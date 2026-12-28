import fs from 'node:fs';
import path from 'node:path';

/**
 * Convert VuePress container syntax to Starlight Asides.
 *
 *   ::: tip | warning | danger | note [title]
 *   body
 *   :::
 *
 * becomes
 *
 *   <Aside type="note|caution|danger" title="title"> body </Aside>
 */

const TYPE_MAP = new Map([
    ['tip', 'note'],
    ['warning', 'caution'],
    ['danger', 'danger'],
    ['note', 'note'],
]);

const PATTERN = /^:::[ \t]*(tip|warning|danger|note)(?:[ \t]+([^\n]*))?\n([\s\S]*?)^:::[ \t]*$/gm;

export function convertAsides(source) {
    return source.replace(PATTERN, (_match, kind, title, body) => {
        const type = TYPE_MAP.get(kind);
        const attributes = title ? ` type="${type}" title="${title.trim()}"` : ` type="${type}"`;

        return `<Aside${attributes}>\n${body.replace(/\n$/, '')}\n</Aside>`;
    });
}

function main(argv) {
    const dryRun = argv.includes('--dry-run');
    const files = argv.slice(2).filter(arg => !arg.startsWith('--'));

    if (!files.length) {
        console.error('usage: node scripts/convert-asides.mjs [--dry-run] <file...>');
        process.exitCode = 2;

        return;
    }

    for (const file of files) {
        const absolute = path.resolve(file);
        const before = fs.readFileSync(absolute, 'utf8');
        const after = convertAsides(before);
        const replaced = before !== after;

        if (!replaced) {
            console.log(`skip ${file}`);
            continue;
        }

        if (!dryRun) {
            fs.writeFileSync(absolute, after);
        }

        console.log(`${dryRun ? 'would convert' : 'converted'} ${file}`);
    }
}

if (process.argv[1] && import.meta.url === `file://${pathToFileUrl(process.argv[1])}`) {
    main(process.argv);
}

function pathToFileUrl(file) {
    return `file://${path.resolve(file)}`;
}
