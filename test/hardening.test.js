'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { assertHttpUrl } = require('../src/engine/httpurl');
const { validate } = require('../src/engine/sources');

test('assertHttpUrl accepts http(s) and filled placeholders', () => {
  assert.equal(assertHttpUrl('https://example.com/search?q={qe}', { allowPlaceholders: true }), 'https://example.com/search?q={qe}');
  assert.equal(assertHttpUrl('  http://127.0.0.1:11434/v1 '), 'http://127.0.0.1:11434/v1');
});

test('assertHttpUrl rejects file, ftp, javascript even with {q}', () => {
  for (const bad of ['file:///etc/passwd', 'file://{q}', 'ftp://example.com/{q}', 'javascript:{q}', 'data:text/plain,hi', '', 'example.com/q']) {
    assert.throws(() => assertHttpUrl(bad, { allowPlaceholders: true }), /http|格式|不能为空/i, bad);
  }
});

test('validate rejects non-http source urls even in non-strict mode', () => {
  assert.throws(() => validate({ id: 'evil', name: 'X', url: 'file://{q}', parse: { list: 'a' } }), /http/i);
  assert.throws(() => validate({ id: 'evil2', name: 'X', request: { url: 'javascript:alert(1)' }, parse: { list: 'a' } }), /http|格式/i);
  const ok = validate({ id: 'ok-src', name: 'X', type: 'html', url: 'https://x.com?q={qe}', parse: { list: 'a', fields: { title: 'a', url: 'a@href' } } }, { strict: true });
  assert.equal(ok.url, 'https://x.com?q={qe}');
});
