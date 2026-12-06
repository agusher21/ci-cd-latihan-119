'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseSemver, bumpVersion, isReleaseTag, formatReleaseNote } = require('../src/index.js');

test('parseSemver menerima v0.1.0 dan 1.2.3', () => {
  assert.deepEqual(parseSemver('v0.1.0'), { major: 0, minor: 1, patch: 0 });
  assert.deepEqual(parseSemver('1.2.3'), { major: 1, minor: 2, patch: 3 });
});

test('parseSemver menolak format salah', () => {
  assert.equal(parseSemver('v1.2'), null);
  assert.equal(parseSemver('rilis-1'), null);
  assert.equal(parseSemver(''), null);
});

test('bumpVersion patch/minor/major', () => {
  assert.equal(bumpVersion('v0.1.0', 'patch'), 'v0.1.1');
  assert.equal(bumpVersion('v0.1.0', 'minor'), 'v0.2.0');
  assert.equal(bumpVersion('v0.1.0', 'major'), 'v1.0.0');
});

test('bumpVersion menolak versi dan jenis tidak valid', () => {
  assert.throws(() => bumpVersion('x', 'patch'), /Versi tidak valid/);
  assert.throws(() => bumpVersion('v1.0.0', 'besar'), /Jenis bump tidak dikenal/);
});

test('isReleaseTag hanya menerima vX.Y.Z', () => {
  assert.equal(isReleaseTag('v0.1.0'), true);
  assert.equal(isReleaseTag('0.1.0'), false);
  assert.equal(isReleaseTag('v0.1'), false);
  assert.equal(isReleaseTag('main'), false);
});

test('formatReleaseNote merangkai judul + daftar perubahan', () => {
  const note = formatReleaseNote('v0.1.0', ['Pagar CI aktif', 'Test 8/8 hijau']);
  assert.ok(note.startsWith('Release v0.1.0\n'));
  assert.ok(note.includes('- Pagar CI aktif'));
  assert.ok(note.includes('- Test 8/8 hijau'));
});

test('formatReleaseNote menolak versi tidak valid', () => {
  assert.throws(() => formatReleaseNote('nonsense', []), /Versi tidak valid/);
});

test('alur rilis v0.1.0 end-to-end: tag valid -> bump patch -> v0.1.1', () => {
  assert.equal(isReleaseTag('v0.1.0'), true);
  assert.equal(bumpVersion('v0.1.0', 'patch'), 'v0.1.1');
  assert.equal(isReleaseTag(bumpVersion('v0.1.0', 'patch')), true);
});
