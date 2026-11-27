// Data contoh Keluarga Hartono — rumah tangga 4 orang di Jakarta.
// Semua angka dalam Rupiah. Tiga bulan data (Sep–Nov 2026) supaya
// pemindah bulan menunjukkan perubahan nyata. Data ini hanya contoh awal;
// transaksi yang ditambah pengguna disimpan di localStorage (state.js).

export const HOUSEHOLD = {
  name: 'Keluarga Hartono',
  city: 'Jakarta',
  members: 4,
  note: 'Ayah (karyawan), Ibu (guru les), 2 anak sekolah',
};

// Kategori pengeluaran dengan warna dan anggaran bulanan (Rp).
export const CATEGORIES = [
  { id: 'dapur',     name: 'Belanja Dapur',   color: '#2e7d5b', budget: 2800000 },
  { id: 'listrik',   name: 'Listrik & Air',   color: '#c98a1b', budget: 650000 },
  { id: 'transport', name: 'Transport',       color: '#3a6ea5', budget: 1200000 },
  { id: 'sekolah',   name: 'Sekolah Anak',    color: '#7a4fa3', budget: 1800000 },
  { id: 'cicilan',   name: 'Cicilan & Sewa',  color: '#a34a4a', budget: 2500000 },
  { id: 'hiburan',   name: 'Hiburan',         color: '#c25e8e', budget: 500000 },
  { id: 'kesehatan', name: 'Kesehatan',       color: '#4a9a8f', budget: 400000 },
  { id: 'lainnya',   name: 'Lainnya',         color: '#8a8f98', budget: 400000 },
];

// Pemasukan tetap tiap bulan.
export const INCOME = [
  { id: 'gaji',     name: 'Gaji Ayah',        amount: 10000000 },
  { id: 'les',      name: 'Les Privat Ibu',   amount: 2500000 },
];

// [tanggal, kategori, jumlah, catatan] — pengeluaran per bulan.
const SEP = [
  ['2026-09-02', 'dapur', 425000, 'Belanja mingguan Pasar Minggu'],
  ['2026-09-03', 'transport', 150000, 'Bensin motor'],
  ['2026-09-05', 'listrik', 512000, 'Token listrik + PAM'],
  ['2026-09-07', 'sekolah', 900000, 'SPP anak pertama'],
  ['2026-09-07', 'sekolah', 750000, 'SPP anak kedua'],
  ['2026-09-09', 'dapur', 380000, 'Belanja mingguan'],
  ['2026-09-10', 'cicilan', 2500000, 'Cicilan KPR'],
  ['2026-09-12', 'hiburan', 185000, 'Nonton bioskop keluarga'],
  ['2026-09-14', 'transport', 120000, 'Tol + parkir'],
  ['2026-09-16', 'dapur', 410000, 'Belanja mingguan'],
  ['2026-09-18', 'kesehatan', 230000, 'Periksa gigi anak'],
  ['2026-09-21', 'transport', 150000, 'Bensin motor'],
  ['2026-09-23', 'dapur', 395000, 'Belanja mingguan'],
  ['2026-09-25', 'lainnya', 175000, 'Pulsa & internet'],
  ['2026-09-28', 'hiburan', 120000, 'Makan di luar'],
  ['2026-09-30', 'dapur', 340000, 'Belanja akhir bulan'],
];

const OCT = [
  ['2026-10-01', 'dapur', 430000, 'Belanja mingguan'],
  ['2026-10-02', 'transport', 150000, 'Bensin motor'],
  ['2026-10-05', 'listrik', 585000, 'Token listrik + PAM'],
  ['2026-10-07', 'sekolah', 900000, 'SPP anak pertama'],
  ['2026-10-07', 'sekolah', 750000, 'SPP anak kedua'],
  ['2026-10-08', 'dapur', 395000, 'Belanja mingguan'],
  ['2026-10-10', 'cicilan', 2500000, 'Cicilan KPR'],
  ['2026-10-11', 'kesehatan', 145000, 'Obat & vitamin'],
  ['2026-10-13', 'hiburan', 210000, 'Berenang akhir pekan'],
  ['2026-10-15', 'dapur', 445000, 'Belanja mingguan + beras'],
  ['2026-10-17', 'transport', 135000, 'Tol + parkir'],
  ['2026-10-20', 'sekolah', 320000, 'Buku & alat tulis'],
  ['2026-10-22', 'dapur', 390000, 'Belanja mingguan'],
  ['2026-10-24', 'transport', 150000, 'Bensin motor'],
  ['2026-10-26', 'lainnya', 190000, 'Pulsa & internet'],
  ['2026-10-29', 'dapur', 415000, 'Belanja mingguan'],
  ['2026-10-31', 'hiburan', 95000, 'Jajan anak'],
];

const NOV = [
  ['2026-11-01', 'dapur', 440000, 'Belanja mingguan'],
  ['2026-11-02', 'transport', 150000, 'Bensin motor'],
  ['2026-11-03', 'listrik', 610000, 'Token listrik + PAM'],
  ['2026-11-05', 'sekolah', 900000, 'SPP anak pertama'],
  ['2026-11-05', 'sekolah', 750000, 'SPP anak kedua'],
  ['2026-11-06', 'dapur', 420000, 'Belanja mingguan'],
  ['2026-11-08', 'hiburan', 260000, 'Piknik keluarga'],
  ['2026-11-10', 'cicilan', 2500000, 'Cicilan KPR'],
  ['2026-11-11', 'transport', 140000, 'Tol + parkir'],
  ['2026-11-13', 'dapur', 455000, 'Belanja mingguan + minyak'],
  ['2026-11-15', 'kesehatan', 180000, 'Periksa ke dokter'],
  ['2026-11-17', 'sekolah', 275000, 'Les tambahan anak'],
  ['2026-11-18', 'dapur', 405000, 'Belanja mingguan'],
  ['2026-11-20', 'transport', 150000, 'Bensin motor'],
  ['2026-11-22', 'lainnya', 185000, 'Pulsa & internet'],
  ['2026-11-24', 'dapur', 430000, 'Belanja mingguan'],
  ['2026-11-25', 'hiburan', 150000, 'Makan di luar'],
];

function build(rows, month) {
  return rows.map(([date, category, amount, note], i) => ({
    id: `${month}-${i + 1}`,
    date, category, amount, note, type: 'expense',
  }));
}

export const SEED_TRANSACTIONS = [
  ...build(SEP, 'sep'),
  ...build(OCT, 'oct'),
  ...build(NOV, 'nov'),
];

// Pemasukan per bulan (tanggal 1 dan 5).
export const SEED_INCOME_TX = ['2026-09', '2026-10', '2026-11'].flatMap((m) => [
  { id: `inc-${m}-1`, date: `${m}-01`, category: 'gaji', amount: 10000000, note: 'Gaji Ayah', type: 'income' },
  { id: `inc-${m}-2`, date: `${m}-05`, category: 'les', amount: 2500000, note: 'Les Privat Ibu', type: 'income' },
]);

export const MONTHS = [
  { key: '2026-09', label: 'September 2026' },
  { key: '2026-10', label: 'Oktober 2026' },
  { key: '2026-11', label: 'November 2026' },
];

export const DEFAULT_MONTH = '2026-11';

// Tujuan tabungan: target, terkumpul, dan tabungan bulanan yang dialokasikan.
export const SEED_GOALS = [
  { id: 'darurat',   name: 'Dana Darurat',   target: 30000000, saved: 12500000, monthly: 750000,  note: '6 bulan pengeluaran pokok' },
  { id: 'liburan',   name: 'Liburan Keluarga', target: 8000000, saved: 3200000, monthly: 400000,  note: 'Liburan ke Yogyakarta, Juni 2027' },
  { id: 'rumah',     name: 'DP Rumah Kedua', target: 100000000, saved: 18200000, monthly: 500000, note: 'Rumah dekat sekolah anak' },
  { id: 'pendidikan', name: 'Pendidikan Anak', target: 25000000, saved: 6100000, monthly: 350000, note: 'Biaya masuk SMP anak pertama' },
];

export function formatRupiah(n) {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export function formatShort(n) {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return formatRupiah(n);
}

export function monthLabel(key) {
  const found = MONTHS.find((m) => m.key === key);
  return found ? found.label : key;
}
