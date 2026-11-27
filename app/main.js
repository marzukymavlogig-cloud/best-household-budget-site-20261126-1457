// Router hash + pengawatan semua interaksi: pemindah bulan, formulir transaksi,
// filter, edit anggaran, tambah dana tujuan, dan tombol hapus.
// Rute: #/ (dashboard), #/transaksi, #/anggaran, #/tujuan, #/kalkulator, #/laporan.

import { state, setMonth, addTransaction, updateTransaction, deleteTransaction, setBudget, addToGoal } from './state.js';
import { dashboard, mountDashboard, transaksi, anggaran, tujuan, kalkulator, mountKalkulator, laporan, mountLaporan } from './views.js';

const app = document.getElementById('app');
const NAV = [
  ['#/', 'Dashboard'],
  ['#/transaksi', 'Transaksi'],
  ['#/anggaran', 'Anggaran'],
  ['#/tujuan', 'Tujuan Tabungan'],
  ['#/kalkulator', 'Kalkulator'],
  ['#/laporan', 'Laporan'],
];

function navHtml(active) {
  return NAV.map(([href, label]) =>
    `<a href="${href}"${href === active ? ' class="active" aria-current="page"' : ''}>${label}</a>`).join('');
}

function parseHash() {
  const raw = location.hash || '#/';
  const [path, qs] = raw.slice(2).split('?');
  return { path: '/' + (path || ''), query: new URLSearchParams(qs || '') };
}

function render() {
  window.__shotReady = false;
  const { path, query } = parseHash();
  let html = '';
  let mount = null;
  let title = 'Kas Rumah';
  let active = '#/';

  if (path === '/' || path === '') {
    html = dashboard(); mount = mountDashboard; title = 'Dashboard | Kas Rumah';
  } else if (path === '/transaksi') {
    html = transaksi(query); title = 'Transaksi | Kas Rumah'; active = '#/transaksi';
  } else if (path === '/anggaran') {
    html = anggaran(); title = 'Anggaran | Kas Rumah'; active = '#/anggaran';
  } else if (path === '/tujuan') {
    html = tujuan(); title = 'Tujuan Tabungan | Kas Rumah'; active = '#/tujuan';
  } else if (path === '/kalkulator') {
    html = kalkulator(); mount = mountKalkulator; title = 'Kalkulator | Kas Rumah'; active = '#/kalkulator';
  } else if (path === '/laporan') {
    html = laporan(); mount = mountLaporan; title = 'Laporan | Kas Rumah'; active = '#/laporan';
  } else {
    html = `<section class="card"><h1>Halaman tidak ditemukan</h1><p>Periksa tautan, atau kembali ke <a href="#/">Dashboard</a>.</p></section>`;
    title = 'Tidak ditemukan | Kas Rumah';
  }

  document.title = title;
  document.getElementById('nav').innerHTML = navHtml(active);
  app.innerHTML = html;
  if (mount) mount();
  wirePage(path);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wirePage(path) {
  // Pemindah bulan (dashboard + anggaran).
  const monthSelect = document.getElementById('month-select');
  if (monthSelect) {
    monthSelect.addEventListener('change', () => {
      setMonth(monthSelect.value);
      render();
    });
  }

  // Hapus transaksi (dashboard + transaksi).
  app.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (deleteTransaction(btn.dataset.del)) render();
    });
  });

  if (path !== '/transaksi') {
    wireBudgetForms();
    wireGoalForms();
    return;
  }

  // Formulir tambah/ubah transaksi.
  const form = document.getElementById('tx-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const id = data.get('id');
      const patch = {
        date: data.get('date'),
        type: data.get('type'),
        category: data.get('category'),
        amount: Math.max(0, Math.round(Number(data.get('amount')) || 0)),
        note: String(data.get('note') || '').trim(),
      };
      const msg = document.getElementById('tx-msg');
      if (!patch.amount || !patch.note) {
        msg.textContent = 'Isi jumlah dan catatan terlebih dahulu.';
        return;
      }
      if (id) {
        updateTransaction(id, patch);
        msg.textContent = 'Transaksi berhasil diubah.';
      } else {
        addTransaction(patch);
        msg.textContent = 'Transaksi berhasil ditambahkan.';
      }
      setMonth(patch.date.slice(0, 7));
      render();
      const after = document.getElementById('tx-msg');
      if (after) after.textContent = id ? 'Transaksi berhasil diubah.' : 'Transaksi berhasil ditambahkan.';
    });
  }

  // Filter daftar transaksi.
  const filter = document.getElementById('tx-filter');
  if (filter) {
    filter.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(filter);
      const qs = new URLSearchParams();
      if (data.get('month')) qs.set('month', data.get('month'));
      if (data.get('cat')) qs.set('cat', data.get('cat'));
      if (data.get('type')) qs.set('type', data.get('type'));
      location.hash = '#/transaksi' + (qs.toString() ? '?' + qs.toString() : '');
    });
  }

  wireBudgetForms();
  wireGoalForms();
}

function wireBudgetForms() {
  app.querySelectorAll('.budget-edit').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = Number(new FormData(form).get('amount')) || 0;
      setBudget(form.dataset.cat, amount);
      render();
    });
  });
}

function wireGoalForms() {
  app.querySelectorAll('.goal-add').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = Number(new FormData(form).get('amount')) || 0;
      if (amount <= 0) return;
      addToGoal(form.dataset.goal, amount);
      render();
    });
  });
}

window.addEventListener('hashchange', render);
render();
