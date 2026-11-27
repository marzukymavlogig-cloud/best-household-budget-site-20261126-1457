// State: data contoh (data.js) + perubahan pengguna yang bertahan di localStorage.
// Tidak memakai cookie atau service worker — hosting memblokir keduanya.

import { SEED_TRANSACTIONS, SEED_INCOME_TX, SEED_GOALS, CATEGORIES, DEFAULT_MONTH } from './data.js';

const STORE_KEY = 'kas-rumah-v1';

function loadStored() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

const stored = loadStored();

export const state = {
  month: DEFAULT_MONTH,
  // Transaksi: contoh + tambahan pengguna (dan edit/hapus yang pengguna lakukan).
  transactions: stored?.transactions ?? [...SEED_TRANSACTIONS, ...SEED_INCOME_TX],
  goals: stored?.goals ?? SEED_GOALS.map((g) => ({ ...g })),
  budgets: stored?.budgets ?? Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
};

let saveTimer = null;
export function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        transactions: state.transactions,
        goals: state.goals,
        budgets: state.budgets,
      }));
    } catch {
      // Penyimpanan penuh atau diblokir: situs tetap jalan di memori.
    }
  }, 150);
}

export function setMonth(key) {
  state.month = key;
}

export function monthTransactions(month = state.month) {
  return state.transactions.filter((t) => t.date.startsWith(month));
}

export function monthIncome(month = state.month) {
  return monthTransactions(month)
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);
}

export function monthExpense(month = state.month) {
  return monthTransactions(month)
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);
}

export function expenseByCategory(month = state.month) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of monthTransactions(month)) {
    if (t.type === 'expense' && out[t.category] !== undefined) out[t.category] += t.amount;
  }
  return out;
}

export function addTransaction(tx) {
  const id = `user-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  state.transactions.push({ id, ...tx });
  save();
  return id;
}

export function updateTransaction(id, patch) {
  const tx = state.transactions.find((t) => t.id === id);
  if (!tx) return false;
  Object.assign(tx, patch);
  save();
  return true;
}

export function deleteTransaction(id) {
  const i = state.transactions.findIndex((t) => t.id === id);
  if (i === -1) return false;
  state.transactions.splice(i, 1);
  save();
  return true;
}

export function setBudget(categoryId, amount) {
  state.budgets[categoryId] = Math.max(0, Math.round(amount));
  save();
}

export function addToGoal(goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal) return false;
  goal.saved = Math.min(goal.target, goal.saved + Math.max(0, Math.round(amount)));
  save();
  return true;
}

export function resetAll() {
  state.transactions = [...SEED_TRANSACTIONS, ...SEED_INCOME_TX];
  state.goals = SEED_GOALS.map((g) => ({ ...g }));
  state.budgets = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget]));
  try { localStorage.removeItem(STORE_KEY); } catch { /* abaikan */ }
}
