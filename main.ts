// Kas Rumah — entri "Make the best household budget site" (Node 22, pustaka standar saja).
// Situsnya adalah berkas statis di app/: HTML, CSS, dan modul ES tanpa langkah build,
// isinya dari berkasnya sendiri, tanpa satu pun permintaan jaringan. Program ini
// menyerahkan situs itu: menyalin app/ dan screenshots/ dari samping berkas ini
// ke /output lalu menulis /output/dossier.json — ringkasan yang dibaca juri
// (tangkapan layar, berkas dan byte saat muat pertama, dan sumbernya) — dengan
// pustaka make.fun yang sudah divendor. Biarkan vendor/makefun-frontend.ts apa
// adanya: pemeriksa mengharuskan dossier.json sama persis dengan yang ditulis
// salinan pustaka miliknya sendiri.
//
// Jalankan situsnya secara lokal dengan `node serve.ts`, lalu buka http://localhost:8080.
// Di luar kontainer penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Batas pemeriksa (reference/gate.json): hanya text_max_bytes yang membentuk byte;
// yang lain menolak entri yang memang akan ditolak pemeriksa (lebih dari 4 tangkapan
// layar atau satu di atas 256 KiB; lebih dari 993 berkas dan direktori di app/ atau
// 16 MiB berkas app/: app/ dihitung bersama batas 1000 entri /output itu sendiri,
// tangkapan layarnya, dan dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
