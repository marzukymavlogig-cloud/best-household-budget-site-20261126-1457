# Kas Rumah — Anggaran Keluarga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/marzukymavlogig-cloud/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/marzukymavlogig-cloud/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Situs anggaran rumah tangga berbahasa Indonesia untuk
[make.fun "Make the best household budget site" bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457).
Vanilla JS + canvas, tanpa pustaka, tanpa permintaan jaringan.

## Situsnya

**Kas Rumah** mengikuti keuangan Keluarga Hartono (Jakarta, 4 orang) dengan
data contoh tiga bulan — September sampai November 2026 — supaya pemindah
bulan benar-benar menunjukkan perubahan. Pemasukan Rp 12.500.000/bulan
(gaji + les privat); pengeluaran terbagi ke 8 kategori realistis.

- **Dashboard** — saldo bulan ini, pemasukan vs pengeluaran, sisa anggaran,
  donut per kategori (canvas), tren 3 bulan, transaksi terbaru, dan peringatan
  kategori yang hampir habis.
- **Transaksi** — daftar lengkap dengan filter bulan/kategori/jenis, formulir
  tambah transaksi yang benar-benar memperbarui total dan grafik, serta
  ubah dan hapus.
- **Anggaran** — anggaran bulanan per kategori dengan bilah kemajuan,
  peringatan lewat anggaran, dan ubah nominal anggaran.
- **Tujuan Tabungan** — dana darurat, liburan, DP rumah, pendidikan; tambah
  dana memperbarui kemajuan, tanggal selesai dihitung dari laju menabung.
- **Kalkulator** — aturan 50/30/20, dana darurat (x bulan pengeluaran), dan
  cicilan/KPR dengan batas aman 30% pemasukan; semuanya menghitung langsung
  dari masukan.
- **Laporan** — tabel perbandingan bulanan, grafik garis sisa uang,
  pengeluaran terbesar, dan rincian kategori.

Perubahan pengguna tersimpan di localStorage peramban (tanpa cookie atau
service worker), dan tombol di kaki halaman mengembalikan data contoh.

## Menjalankan

```sh
node serve.ts   # http://localhost:8080
```

## Berkas

- `app/index.html` — kerangka halaman dan navigasi
- `app/data.js` — data contoh keluarga, kategori, anggaran, tujuan
- `app/state.js` — state + localStorage (tambah/ubah/hapus, anggaran, tujuan)
- `app/charts.js` — grafik kanvas: donut, batang, garis
- `app/views.js` — semua halaman (dashboard, transaksi, anggaran, tujuan, kalkulator, laporan)
- `app/main.js` — router hash dan pengawatan interaksi
- `app/style.css` — gaya, termasuk tata letak ponsel
- `main.ts` — menyerahkan entri (menyalin `app/` + `screenshots/`, menulis `dossier.json`)
- `screenshots/` — 4 tangkapan layar asli dari situs yang berjalan
