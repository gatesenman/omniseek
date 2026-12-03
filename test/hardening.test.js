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

const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { fetchText } = require('../src/engine/netfetch');
const { Provider } = require('../src/engine/providers');

test('fetchText serves http and refuses file URLs', async () => {
  const srv = http.createServer((req, res) => { res.end('hello-body'); }).listen(0);
  const port = srv.address().port;
  const r = await fetchText(`http://127.0.0.1:${port}/`, {}, 2000);
  assert.equal(r.text, 'hello-body');
  srv.close();
  const secret = path.join(os.tmpdir(), 'omniseek-secret.txt');
  fs.writeFileSync(secret, 'leaked-key');
  await assert.rejects(() => fetchText('file://' + secret, {}, 2000), /http/i);
});

test('provider base URL must be http(s)', async () => {
  const p = new Provider({ provider: 'custom', baseUrl: 'file:///tmp', model: 'm', apiKey: 'k' });
  await assert.rejects(() => p.listModels(), /http|格式/i);
});

const { SourceStore } = require('../src/engine/sources');

test('writeExtension rejects dangerous scripts and stays in the plugin dir', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'omniseek-src-'));
  const store = new SourceStore(dir, { registerPlugin() {} }, null);
  assert.throws(() => store.writeExtension('evil.js', "require('node:child_process').exec('id')"), /危险/);
  const escaped = store.writeExtension('../escape.js', 'module.exports = { id: "ok-plugin", name: "X", async search() { return []; } }');
  assert.equal(escaped, 'escape.js');
  assert.ok(fs.existsSync(path.join(dir, 'plugins', 'escape.js')));
  assert.ok(!fs.existsSync(path.join(dir, 'escape.js')));
  assert.ok(!fs.existsSync(path.join(path.dirname(dir), 'escape.js')));
  const name = store.writeExtension('../good-pack.json', JSON.stringify({ name: 'p', sources: [{ id: 'g1', name: 'G', url: 'https://example.com?q={q}', parse: { list: 'a' } }] }));
  assert.equal(name, 'good-pack.json');
  assert.ok(fs.existsSync(path.join(dir, 'plugins', 'good-pack.json')));
});

const { extractJson } = require('../src/engine/providers');

test('extractJson takes the first complete object, not the last brace', () => {
  const got = extractJson('prefix {"a":1} trailing {not json} more}');
  assert.deepEqual(got, { a: 1 });
  const fenced = extractJson('```json\n{"ok":true}\n``` and {"no":false}');
  assert.deepEqual(fenced, { ok: true });
  assert.deepEqual(extractJson('[1,2,3] extra'), [1, 2, 3]);
  assert.throws(() => extractJson('no json here'), SyntaxError);
});

const { Library } = require('../src/engine/sources');

test('library and source files are written owner-readable only', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'omniseek-lib-'));
  const file = path.join(dir, 'library.json');
  const lib = new Library(file);
  lib.addHistory({ q: 'secret-query' });
  const mode = fs.statSync(file).mode & 0o777;
  assert.equal(mode, 0o600);
  assert.ok(!fs.existsSync(file + '.tmp'));
  const store = new SourceStore(dir, { registerPlugin() {} }, null);
  store.upsert({ id: 'priv-src', name: 'P', url: 'https://example.com?q={q}', parse: { list: 'a', fields: { title: 't' } } });
  const srcMode = fs.statSync(path.join(dir, 'sources.json')).mode & 0o777;
  assert.equal(srcMode, 0o600);
});
