// Semua halaman situs: dashboard, transaksi, anggaran, tujuan tabungan,
// kalkulator, dan laporan. Setiap halaman dirender dari state (state.js)
// dan data contoh (data.js); semua tombol dan formulir benar-benar bekerja.

import { CATEGORIES, MONTHS, HOUSEHOLD, formatRupiah, formatShort, monthLabel } from './data.js';
import { state, monthTransactions, monthIncome, monthExpense, expenseByCategory } from './state.js';
import { drawDonut, drawBars, drawLine } from './charts.js';

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function monthPicker() {
  return `<label class="month-picker">Bulan
    <select id="month-select" aria-label="Pilih bulan">${MONTHS.map((m) =>
      `<option value="${m.key}"${m.key === state.month ? ' selected' : ''}>${m.label}</option>`).join('')}</select>
  </label>`;
}

function categoryName(id) {
  if (id === 'gaji') return 'Gaji';
  if (id === 'les') return 'Les Privat';
  return (CATEGORIES.find((c) => c.id === id) || { name: id }).name;
}

function categoryColor(id) {
  return (CATEGORIES.find((c) => c.id === id) || { color: '#8a8f98' }).color;
}

function txRow(t) {
  const sign = t.type === 'income' ? '+' : '−';
  const cls = t.type === 'income' ? 'in' : 'out';
  return `<tr>
    <td>${esc(t.date)}</td>
    <td><span class="dot" style="background:${categoryColor(t.category)}"></span>${esc(categoryName(t.category))}</td>
    <td>${esc(t.note)}</td>
    <td class="num ${cls}">${sign} ${formatRupiah(t.amount)}</td>
    <td class="actions"><a class="mini-btn" href="#/transaksi?edit=${t.id}">Ubah</a>
    <button class="mini-btn danger" data-del="${t.id}" type="button">Hapus</button></td>
  </tr>`;
}

// ---------- Dashboard ----------
export function dashboard() {
  const income = monthIncome();
  const expense = monthExpense();
  const balance = income - expense;
  const byCat = expenseByCategory();
  const totalBudget = CATEGORIES.reduce((s, c) => s + state.budgets[c.id], 0);
  const remaining = totalBudget - expense;
  const warnings = CATEGORIES
    .filter((c) => byCat[c.id] > 0 && byCat[c.id] / state.budgets[c.id] >= 0.85)
    .map((c) => ({ ...c, spent: byCat[c.id], pct: Math.round((byCat[c.id] / state.budgets[c.id]) * 100) }));
  const recent = [...monthTransactions()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const monthIdx = MONTHS.findIndex((m) => m.key === state.month);
  const prevMonth = monthIdx > 0 ? MONTHS[monthIdx - 1] : null;
  const prevExpense = prevMonth ? monthExpense(prevMonth.key) : null;
  const trendHint = prevMonth
    ? `Pengeluaran ${esc(monthLabel(state.month))} ${expense >= prevExpense ? 'naik' : 'turun'} ${formatRupiah(Math.abs(expense - prevExpense))} dibanding ${esc(prevMonth.label.split(' ')[0])}.`
    : 'Bulan pertama data contoh — belum ada bulan sebelumnya untuk dibandingkan.';
  return `
  <section class="page-head">
    <div><h1>Dashboard ${esc(monthLabel(state.month))}</h1>
    <p>${esc(HOUSEHOLD.name)} · ${esc(HOUSEHOLD.city)} · ${HOUSEHOLD.members} anggota keluarga</p></div>
    ${monthPicker()}
  </section>

  <section class="cards">
    <article class="card highlight"><span>Saldo bulan ini</span><strong class="${balance < 0 ? 'neg' : ''}">${formatRupiah(balance)}</strong><small>pemasukan − pengeluaran</small></article>
    <article class="card"><span>Pemasukan</span><strong class="in">+ ${formatRupiah(income)}</strong><small>gaji + les privat</small></article>
    <article class="card"><span>Pengeluaran</span><strong class="out">− ${formatRupiah(expense)}</strong><small>dari anggaran ${formatRupiah(totalBudget)}</small></article>
    <article class="card"><span>Sisa anggaran</span><strong>${formatRupiah(remaining)}</strong><small>${remaining < 0 ? 'anggaran terlampaui' : 'masih dalam anggaran'}</small></article>
  </section>

  ${warnings.length ? `<section class="alert"><strong>⚠ Perhatian:</strong> ${warnings.map((w) => `${esc(w.name)} sudah ${w.pct}% dari anggaran (${formatRupiah(w.spent)} dari ${formatRupiah(state.budgets[w.id])})`).join('; ')}.</section>` : ''}

  <section class="grid-2">
    <article class="card chart-card">
      <h2>Pengeluaran per kategori</h2>
      <canvas id="donut" width="360" height="260" aria-label="Diagram lingkaran pengeluaran per kategori"></canvas>
      <ul class="legend">${CATEGORIES.filter((c) => byCat[c.id] > 0).map((c) => `<li><span class="dot" style="background:${c.color}"></span>${esc(c.name)}<b>${formatRupiah(byCat[c.id])}</b></li>`).join('')}</ul>
    </article>
    <article class="card chart-card">
      <h2>Tren pengeluaran 3 bulan</h2>
      <canvas id="trend" width="360" height="260" aria-label="Grafik batang tren pengeluaran"></canvas>
      <p class="hint">${trendHint}</p>
    </article>
  </section>

  <section class="card">
    <h2>Transaksi terbaru</h2>
    <table class="tx"><thead><tr><th>Tanggal</th><th>Kategori</th><th>Catatan</th><th class="num">Jumlah</th><th></th></tr></thead>
    <tbody>${recent.map(txRow).join('')}</tbody></table>
    <p class="more"><a href="#/transaksi">Lihat semua transaksi →</a></p>
  </section>`;
}

export function mountDashboard() {
  const byCat = expenseByCategory();
  const donut = document.getElementById('donut');
  if (donut) {
    drawDonut(donut, CATEGORIES.map((c) => ({ value: byCat[c.id], color: c.color })), 'Total keluar', formatShort(monthExpense()));
  }
  const trend = document.getElementById('trend');
  if (trend) {
    drawBars(trend, MONTHS.map((m) => ({
      label: m.label.split(' ')[0],
      short: formatShort(monthExpense(m.key)),
      value: monthExpense(m.key),
      color: m.key === state.month ? '#2e7d5b' : '#9db8a8',
    })));
  }
}

// ---------- Transaksi ----------
export function transaksi(query) {
  const editId = query.get('edit');
  const editTx = editId ? state.transactions.find((t) => t.id === editId) : null;
  const fCat = query.get('cat') || '';
  const fType = query.get('type') || '';
  const fMonth = query.get('month') || state.month;
  let list = state.transactions.filter((t) => t.date.startsWith(fMonth));
  if (fCat) list = list.filter((t) => t.category === fCat);
  if (fType) list = list.filter((t) => t.type === fType);
  list = [...list].sort((a, b) => b.date.localeCompare(a.date));

  const catOptions = `<option value="">Semua kategori</option>` +
    CATEGORIES.map((c) => `<option value="${c.id}"${fCat === c.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('') +
    `<option value="gaji"${fCat === 'gaji' ? ' selected' : ''}>Gaji</option><option value="les"${fCat === 'les' ? ' selected' : ''}>Les Privat</option>`;

  return `
  <section class="page-head"><div><h1>Transaksi</h1><p>Semua pemasukan dan pengeluaran keluarga.</p></div></section>

  <section class="card">
    <h2>${editTx ? 'Ubah transaksi' : 'Tambah transaksi'}</h2>
    <form id="tx-form" class="form-grid">
      <input type="hidden" name="id" value="${editTx ? esc(editTx.id) : ''}">
      <label>Tanggal<input type="date" name="date" required value="${editTx ? esc(editTx.date) : state.month + '-27'}"></label>
      <label>Jenis<select name="type"><option value="expense"${editTx && editTx.type === 'expense' ? ' selected' : ''}>Pengeluaran</option><option value="income"${editTx && editTx.type === 'income' ? ' selected' : ''}>Pemasukan</option></select></label>
      <label>Kategori<select name="category">${CATEGORIES.map((c) => `<option value="${c.id}"${editTx && editTx.category === c.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}${editTx && editTx.type === 'income' ? `<option value="gaji"${editTx.category === 'gaji' ? ' selected' : ''}>Gaji</option><option value="les"${editTx.category === 'les' ? ' selected' : ''}>Les Privat</option>` : ''}</select></label>
      <label>Jumlah (Rp)<input type="number" name="amount" min="1000" step="1000" required value="${editTx ? editTx.amount : ''}" placeholder="mis. 250000"></label>
      <label class="wide">Catatan<input type="text" name="note" maxlength="80" required value="${editTx ? esc(editTx.note) : ''}" placeholder="mis. Belanja mingguan"></label>
      <div class="wide form-actions"><button class="btn" type="submit">${editTx ? 'Simpan perubahan' : 'Tambah transaksi'}</button>
      ${editTx ? '<a class="btn ghost" href="#/transaksi">Batal</a>' : ''}</div>
    </form>
    <p id="tx-msg" class="msg" role="status"></p>
  </section>

  <section class="card">
    <h2>Daftar transaksi</h2>
    <form id="tx-filter" class="filters">
      <label>Bulan<select name="month">${MONTHS.map((m) => `<option value="${m.key}"${fMonth === m.key ? ' selected' : ''}>${m.label}</option>`).join('')}</select></label>
      <label>Kategori<select name="cat">${catOptions}</select></label>
      <label>Jenis<select name="type"><option value="">Semua</option><option value="expense"${fType === 'expense' ? ' selected' : ''}>Pengeluaran</option><option value="income"${fType === 'income' ? ' selected' : ''}>Pemasukan</option></select></label>
      <button class="btn ghost" type="submit">Terapkan filter</button>
    </form>
    <p class="hint">${list.length} transaksi · pemasukan ${formatRupiah(list.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0))} · pengeluaran ${formatRupiah(list.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0))}</p>
    ${list.length ? `<table class="tx"><thead><tr><th>Tanggal</th><th>Kategori</th><th>Catatan</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>${list.map(txRow).join('')}</tbody></table>` : '<p class="empty">Tidak ada transaksi yang cocok dengan filter ini.</p>'}
  </section>`;
}

// ---------- Anggaran ----------
export function anggaran() {
  const byCat = expenseByCategory();
  const totalBudget = CATEGORIES.reduce((s, c) => s + state.budgets[c.id], 0);
  const totalSpent = monthExpense();
  return `
  <section class="page-head"><div><h1>Anggaran ${esc(monthLabel(state.month))}</h1><p>Anggaran bulanan per kategori — ubah angkanya, pantau realisasinya.</p></div>${monthPicker()}</section>
  <section class="cards">
    <article class="card"><span>Total anggaran</span><strong>${formatRupiah(totalBudget)}</strong><small>untuk ${CATEGORIES.length} kategori</small></article>
    <article class="card"><span>Sudah terpakai</span><strong class="out">${formatRupiah(totalSpent)}</strong><small>${Math.round((totalSpent / totalBudget) * 100)}% dari anggaran</small></article>
    <article class="card"><span>Sisa</span><strong>${formatRupiah(totalBudget - totalSpent)}</strong><small>${totalBudget - totalSpent < 0 ? 'melebihi anggaran' : 'masih aman'}</small></article>
  </section>
  <section class="card">
    <h2>Per kategori</h2>
    ${CATEGORIES.map((c) => {
      const spent = byCat[c.id];
      const budget = state.budgets[c.id];
      const pct = Math.round((spent / budget) * 100);
      const over = pct > 100;
      return `<div class="budget-row">
        <div class="budget-head"><span class="dot" style="background:${c.color}"></span><b>${esc(c.name)}</b>
        <span class="num">${formatRupiah(spent)} / ${formatRupiah(budget)}</span></div>
        <div class="bar"><div class="bar-fill ${over ? 'over' : pct >= 85 ? 'warn' : ''}" style="width:${Math.min(pct, 100)}%;background:${c.color}"></div></div>
        <div class="budget-foot"><span>${pct}% terpakai</span>
        ${over ? `<span class="tag over">⚠ Lewat ${formatRupiah(spent - budget)}</span>` : pct >= 85 ? '<span class="tag warn">Hampir habis</span>' : '<span class="tag ok">Aman</span>'}
        <form class="budget-edit" data-cat="${c.id}"><label>Ubah anggaran <input type="number" name="amount" min="0" step="50000" value="${budget}" aria-label="Anggaran ${esc(c.name)}"></label><button class="mini-btn" type="submit">Simpan</button></form></div>
      </div>`;
    }).join('')}
    <p class="hint">Tips: total anggaran idealnya tidak melebihi pemasukan ${formatRupiah(monthIncome())} per bulan.</p>
  </section>`;
}

// ---------- Tujuan tabungan ----------
export function tujuan() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const monthlySaving = state.goals.reduce((s, g) => s + g.monthly, 0);
  return `
  <section class="page-head"><div><h1>Tujuan Tabungan</h1><p>Menabung sedikit demi sedikit, dengan target dan tanggal selesai yang jelas.</p></div></section>
  <section class="cards">
    <article class="card"><span>Total terkumpul</span><strong>${formatRupiah(totalSaved)}</strong><small>dari target ${formatRupiah(totalTarget)}</small></article>
    <article class="card"><span>Tabungan per bulan</span><strong>${formatRupiah(monthlySaving)}</strong><small>dialokasikan ke semua tujuan</small></article>
    <article class="card"><span>Kemajuan keseluruhan</span><strong>${Math.round((totalSaved / totalTarget) * 100)}%</strong><small>${state.goals.filter((g) => g.saved >= g.target).length} dari ${state.goals.length} tujuan tercapai</small></article>
  </section>
  <section class="goals">
    ${state.goals.map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      const remaining = g.target - g.saved;
      const monthsLeft = g.saved >= g.target ? 0 : Math.ceil(remaining / Math.max(g.monthly, 1));
      const finish = new Date(2026, 10 + monthsLeft, 1);
      const finishLabel = g.saved >= g.target
        ? 'Tercapai 🎉'
        : `diperkirakan selesai ${finish.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })} (${monthsLeft} bulan lagi)`;
      return `<article class="card goal">
        <div class="goal-head"><h2>${esc(g.name)}</h2><span class="pct">${pct}%</span></div>
        <p class="hint">${esc(g.note)}</p>
        <div class="bar"><div class="bar-fill" style="width:${Math.min(pct, 100)}%"></div></div>
        <p><b>${formatRupiah(g.saved)}</b> dari ${formatRupiah(g.target)} · sisa ${formatRupiah(remaining)}</p>
        <p class="hint">${finishLabel} · menabung ${formatRupiah(g.monthly)}/bulan</p>
        <form class="goal-add" data-goal="${g.id}">
          <label>Tambah dana (Rp)<input type="number" name="amount" min="10000" step="10000" required placeholder="mis. 200000"></label>
          <button class="btn" type="submit">Tambah dana</button>
        </form>
      </article>`;
    }).join('')}
  </section>`;
}

// ---------- Kalkulator ----------
export function kalkulator() {
  const income = monthIncome();
  const expense = monthExpense();
  return `
  <section class="page-head"><div><h1>Kalkulator Keuangan</h1><p>Tiga alat hitung cepat untuk keputusan sehari-hari keluarga.</p></div></section>
  <section class="grid-2">
    <article class="card">
      <h2>Aturan 50 / 30 / 20</h2>
      <p class="hint">Bagi pemasukan: 50% kebutuhan, 30% keinginan, 20% tabungan.</p>
      <form id="calc-503020" class="form-grid">
        <label class="wide">Pemasukan bulanan (Rp)<input type="number" id="c5030-income" min="0" step="100000" value="${income}"></label>
      </form>
      <div class="calc-out" id="c5030-out"></div>
    </article>
    <article class="card">
      <h2>Kalkulator Dana Darurat</h2>
      <p class="hint">Idealnya 3–6 bulan pengeluaran pokok, untuk jaga-jaga.</p>
      <form id="calc-darurat" class="form-grid">
        <label>Pengeluaran pokok / bulan (Rp)<input type="number" id="cd-expense" min="0" step="100000" value="${expense}"></label>
        <label>Jumlah bulan<select id="cd-months"><option value="3">3 bulan</option><option value="6" selected>6 bulan</option><option value="12">12 bulan</option></select></label>
        <label>Tabungan darurat sekarang (Rp)<input type="number" id="cd-have" min="0" step="100000" value="12500000"></label>
      </form>
      <div class="calc-out" id="cd-out"></div>
    </article>
    <article class="card">
      <h2>Kalkulator Cicilan / KPR</h2>
      <p class="hint">Cicilan aman maksimal 30% dari pemasukan bulanan.</p>
      <form id="calc-kpr" class="form-grid">
        <label>Pemasukan bulanan (Rp)<input type="number" id="ck-income" min="0" step="100000" value="${income}"></label>
        <label>Harga rumah (Rp)<input type="number" id="ck-price" min="0" step="1000000" value="650000000"></label>
        <label>Uang muka (Rp)<input type="number" id="ck-dp" min="0" step="1000000" value="130000000"></label>
        <label>Tenor (tahun)<select id="ck-years"><option value="10">10</option><option value="15">15</option><option value="20" selected>20</option><option value="25">25</option><option value="30">30</option></select></label>
        <label>Bunga per tahun (%)<input type="number" id="ck-rate" min="0" max="30" step="0.1" value="7.5"></label>
      </form>
      <div class="calc-out" id="ck-out"></div>
    </article>
    <article class="card tip-card">
      <h2>Catatan keluarga Hartono</h2>
      <p>Pemasukan bulan ini <b>${formatRupiah(income)}</b>. Setelah pengeluaran ${formatRupiah(expense)}, sisa <b>${formatRupiah(income - expense)}</b> bisa dialokasikan ke tujuan tabungan di halaman <a href="#/tujuan">Tujuan Tabungan</a>.</p>
      <p>Aturan praktis yang dipakai keluarga ini: cicilan tidak lebih dari 30% pemasukan, dana darurat 6 bulan, dan belanja dapur dicek tiap minggu di halaman <a href="#/anggaran">Anggaran</a>.</p>
    </article>
  </section>`;
}

export function mountKalkulator() {
  const $ = (id) => document.getElementById(id);
  const fmt = formatRupiah;

  function calc503020() {
    const inc = Number($('c5030-income').value) || 0;
    $('c5030-out').innerHTML = `
      <div class="calc-row"><span>Kebutuhan (50%)</span><b>${fmt(inc * 0.5)}</b></div>
      <div class="calc-row"><span>Keinginan (30%)</span><b>${fmt(inc * 0.3)}</b></div>
      <div class="calc-row"><span>Tabungan (20%)</span><b>${fmt(inc * 0.2)}</b></div>
      <div class="bar"><div class="bar-fill" style="width:50%;background:#2e7d5b"></div></div>
      <p class="hint">Dari ${fmt(inc)} per bulan.</p>`;
  }
  function calcDarurat() {
    const exp = Number($('cd-expense').value) || 0;
    const months = Number($('cd-months').value) || 6;
    const have = Number($('cd-have').value) || 0;
    const need = exp * months;
    const gap = Math.max(0, need - have);
    $('cd-out').innerHTML = `
      <div class="calc-row"><span>Target dana darurat</span><b>${fmt(need)}</b></div>
      <div class="calc-row"><span>Sudah terkumpul</span><b>${fmt(have)}</b></div>
      <div class="calc-row"><span>${have >= need ? 'Sudah tercukupi ✓' : 'Masih kurang'}</span><b>${have >= need ? 'Rp 0' : fmt(gap)}</b></div>
      <div class="bar"><div class="bar-fill" style="width:${Math.min(100, (have / Math.max(need, 1)) * 100)}%"></div></div>
      <p class="hint">${Math.round(Math.min(100, (have / Math.max(need, 1)) * 100))}% dari target ${months} bulan.</p>`;
  }
  function calcKpr() {
    const inc = Number($('ck-income').value) || 0;
    const price = Number($('ck-price').value) || 0;
    const dp = Number($('ck-dp').value) || 0;
    const years = Number($('ck-years').value) || 20;
    const rate = Number($('ck-rate').value) || 0;
    const loan = Math.max(0, price - dp);
    const r = rate / 100 / 12;
    const n = years * 12;
    const monthly = r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
    const maxSafe = inc * 0.3;
    const ok = monthly <= maxSafe;
    $('ck-out').innerHTML = `
      <div class="calc-row"><span>Pinjaman (harga − DP)</span><b>${fmt(loan)}</b></div>
      <div class="calc-row"><span>Cicilan per bulan</span><b>${fmt(monthly)}</b></div>
      <div class="calc-row"><span>Batas aman (30% pemasukan)</span><b>${fmt(maxSafe)}</b></div>
      <div class="calc-row"><span>Total dibayar ${years} tahun</span><b>${fmt(monthly * n)}</b></div>
      <p class="hint ${ok ? 'ok-text' : 'warn-text'}">${ok ? '✓ Cicilan masih dalam batas aman.' : '⚠ Cicilan melebihi 30% pemasukan — pertimbangkan DP lebih besar atau tenor lebih panjang.'}</p>`;
  }
  for (const [formId, fn] of [['calc-503020', calc503020], ['calc-darurat', calcDarurat], ['calc-kpr', calcKpr]]) {
    const form = $(formId);
    if (form) form.addEventListener('input', fn);
  }
  calc503020();
  calcDarurat();
  calcKpr();
}

// ---------- Laporan ----------
export function laporan() {
  const rows = MONTHS.map((m) => ({
    label: m.label,
    income: monthIncome(m.key),
    expense: monthExpense(m.key),
    balance: monthIncome(m.key) - monthExpense(m.key),
  }));
  const allTx = [...state.transactions].filter((t) => t.type === 'expense');
  const biggest = [...allTx].sort((a, b) => b.amount - a.amount).slice(0, 5);
  const byCat = expenseByCategory();
  const topCat = [...CATEGORIES].sort((a, b) => byCat[b.id] - byCat[a.id])[0];
  return `
  <section class="page-head"><div><h1>Laporan Bulanan</h1><p>Perbandingan tiga bulan terakhir keluarga Hartono.</p></div></section>
  <section class="card">
    <h2>Perbandingan bulanan</h2>
    <table class="tx"><thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Pengeluaran</th><th class="num">Sisa</th></tr></thead>
    <tbody>${rows.map((r) => `<tr><td>${esc(r.label)}</td><td class="num in">+ ${formatRupiah(r.income)}</td><td class="num out">− ${formatRupiah(r.expense)}</td><td class="num"><b>${formatRupiah(r.balance)}</b></td></tr>`).join('')}</tbody></table>
  </section>
  <section class="grid-2">
    <article class="card chart-card">
      <h2>Sisa uang per bulan</h2>
      <canvas id="report-line" width="360" height="240" aria-label="Grafik garis sisa uang per bulan"></canvas>
    </article>
    <article class="card">
      <h2>Pengeluaran terbesar</h2>
      <ol class="big-list">${biggest.map((t) => `<li><span>${esc(t.note)} <small>(${esc(t.date)} · ${esc(categoryName(t.category))})</small></span><b>${formatRupiah(t.amount)}</b></li>`).join('')}</ol>
      <p class="hint">Kategori terbesar bulan ini: <b>${esc(topCat.name)}</b> — ${formatRupiah(byCat[topCat.id])}.</p>
    </article>
  </section>
  <section class="card">
    <h2>Rincian kategori ${esc(monthLabel(state.month))}</h2>
    <table class="tx"><thead><tr><th>Kategori</th><th class="num">Anggaran</th><th class="num">Realisasi</th><th class="num">Sisa</th></tr></thead>
    <tbody>${CATEGORIES.map((c) => `<tr><td><span class="dot" style="background:${c.color}"></span>${esc(c.name)}</td><td class="num">${formatRupiah(state.budgets[c.id])}</td><td class="num">${formatRupiah(byCat[c.id])}</td><td class="num">${formatRupiah(state.budgets[c.id] - byCat[c.id])}</td></tr>`).join('')}</tbody></table>
  </section>`;
}

export function mountLaporan() {
  const canvas = document.getElementById('report-line');
  if (!canvas) return;
  drawLine(canvas, MONTHS.map((m) => ({
    label: m.label.split(' ')[0],
    short: formatShort(monthIncome(m.key) - monthExpense(m.key)),
    value: monthIncome(m.key) - monthExpense(m.key),
  })));
}
