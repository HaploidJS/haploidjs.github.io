import test from 'node:test';
import assert from 'node:assert/strict';

import { convertAsides } from './convert-asides.mjs';

test('maps tip to a note aside', () => {
    const input = '::: tip\nHello\n:::\n';
    const output = convertAsides(input);

    assert.equal(output, '<Aside type="note">\nHello\n</Aside>\n');
});

test('maps warning to caution and keeps the custom title', () => {
    const input = '::: warning 注意\nBody text\n:::\n';

    assert.equal(
        convertAsides(input),
        '<Aside type="caution" title="注意">\nBody text\n</Aside>\n'
    );
});

test('maps danger and leaves unknown kinds untouched', () => {
    assert.match(convertAsides('::: danger\nx\n:::\n'), /type="danger"/);
    assert.equal(convertAsides('::: custom\nx\n:::\n'), '::: custom\nx\n:::\n');
});

test('keeps nested markdown and multiple asides intact', () => {
    const input = [
        '# Title',
        '',
        '::: tip One',
        '- a',
        '- b',
        ':::',
        '',
        '::: note Two',
        '> quote',
        ':::',
        '',
    ].join('\n');

    const output = convertAsides(input);

    assert.match(output, /<Aside type="note" title="One">\n- a\n- b\n<\/Aside>/);
    assert.match(output, /<Aside type="note" title="Two">\n> quote\n<\/Aside>/);
});

test('escapes double quotes inside titles', () => {
    const output = convertAsides('::: tip Say "hi"\nbody\n:::\n');

    assert.match(output, /title="Say &quot;hi&quot;"/);
});

test('keeps nested blocks and multiple asides in order', () => {
    const input = [
        '::: note One',
        '```ts',
        'const a = 1;',
        '```',
        ':::',
        '',
        '::: danger Two',
        'second',
        ':::',
        '',
    ].join('\n');

    const output = convertAsides(input);

    assert.match(output, /<Aside type="note" title="One">\n```ts\nconst a = 1;\n```\n<\/Aside>/);
    assert.match(output, /<Aside type="danger" title="Two">\nsecond\n<\/Aside>/);
});
