// Build minimal: salin src/ ke dist/ dan verifikasi hasil build bisa di-require.
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.copyFileSync(path.join(root, 'src', 'index.js'), path.join(dist, 'index.js'));
const built = require(path.join(dist, 'index.js'));
if (built.bumpVersion('v0.1.0', 'patch') !== 'v0.1.1') {
  throw new Error('Smoke test build gagal: bumpVersion v0.1.0 patch != v0.1.1');
}
console.log('build OK: dist/index.js, smoke test bumpVersion v0.1.0 -> v0.1.1 lolos');
