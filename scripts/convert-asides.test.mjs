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
