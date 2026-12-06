# ci-cd-latihan-119

Latihan Lesson 119 Coder Academy — "Bangun Pipeline CI/CD Lengkap untuk Proyek Open Source".

Proyek Node.js kecil: utilitas semver (`parseSemver`, `bumpVersion`, `isReleaseTag`,
`formatReleaseNote`) untuk alur rilis bertag `vX.Y.Z`.

## Scripts

- `npm run lint` — `node --check` semua file JS
- `npm test` — 8 test `node:test`
- `npm run build` — salin `src/` ke `dist/` + smoke test

## Pipeline

`.github/workflows/ci.yml` disalin dari contoh pelajaran, job `publish` dihapus
(tanpa `NPM_TOKEN`, sesuai instruksi latihan). Job `ci` jalan di push ke `main`
dan pull request: `npm ci` → lint → test → build.

## Status

BELUM DONE — terblokir scope token GitHub, sama seperti Lesson 76/87/95/103/111.
Push `.github/workflows/ci.yml` ditolak GitHub karena token `gh` Toni hanya
scope `public_repo` (butuh `workflow`). Lihat CATATAN.md.
