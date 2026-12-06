// Utilitas kecil untuk pipeline rilis: parsing & bump semantic version + validasi tag.
// Dipakai untuk membuktikan pagar CI/CD Lesson 119: versi hanya naik dari tag yang valid.
'use strict';

function parseSemver(version) {
  const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(version).trim());
  if (!m) return null;
  return { major: Number(m[1]), minor: Number(m[2]), patch: Number(m[3]) };
}

function bumpVersion(version, kind) {
  const v = parseSemver(version);
  if (!v) throw new Error(`Versi tidak valid: ${version}`);
  if (kind === 'major') return `v${v.major + 1}.0.0`;
  if (kind === 'minor') return `v${v.major}.${v.minor + 1}.0`;
  if (kind === 'patch') return `v${v.major}.${v.minor}.${v.patch + 1}`;
  throw new Error(`Jenis bump tidak dikenal: ${kind}`);
}

function isReleaseTag(tag) {
  return /^v\d+\.\d+\.\d+$/.test(String(tag).trim());
}

function formatReleaseNote(version, changes) {
  const v = parseSemver(version);
  if (!v) throw new Error(`Versi tidak valid: ${version}`);
  const list = (changes || []).map((c) => `- ${c}`).join('\n');
  return `Release v${v.major}.${v.minor}.${v.patch}\n${list}`;
}

module.exports = { parseSemver, bumpVersion, isReleaseTag, formatReleaseNote };
