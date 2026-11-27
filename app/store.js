// Hearth & Ledger — state: load, save, and change the household's books.
// The sample month is the default; every change is saved to local storage
// on this device, so the figures survive a reload and nothing leaves the browser.
import { DEFAULT_BUDGETS, DEFAULT_GOALS, MONTH, SEED_TRANSACTIONS } from "./data.js";

const STORAGE_KEY = "hearth-ledger-v1";

function freshState() {
  return {
    month: MONTH,
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: { ...DEFAULT_BUDGETS },
    goals: DEFAULT_GOALS.map((g) => ({ ...g })),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || typeof parsed.budgets !== "object") {
      return freshState();
    }
    return parsed;
  } catch {
    return freshState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the page still works for this visit.
  }
}

export function resetState() {
  const state = freshState();
  saveState(state);
  return state;
}

export function nextId(state) {
  return "t" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
}

export function addTransaction(state, entry) {
  const clean = {
    id: nextId(state),
    date: entry.date,
    kind: entry.kind,
    category: entry.category,
    note: (entry.note || "").trim() || "No note",
    amount: Math.max(0, Number(entry.amount) || 0),
  };
  state.transactions.push(clean);
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  saveState(state);
  return clean;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
}

export function setBudget(state, category, limit) {
  state.budgets[category] = Math.max(0, Number(limit) || 0);
  saveState(state);
}

export function addToGoal(state, id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return;
  goal.saved = Math.min(goal.target, Math.max(0, goal.saved + Number(amount)));
  saveState(state);
}

// Totals for the current month: income, spending, and spending by category.
export function monthTotals(state) {
  const income = { total: 0, byCategory: {} };
  const spending = { total: 0, byCategory: {} };
  for (const t of state.transactions) {
    if (!t.date.startsWith(state.month)) continue;
    const bucket = t.kind === "income" ? income : spending;
    bucket.total += t.amount;
    bucket.byCategory[t.category] = (bucket.byCategory[t.category] || 0) + t.amount;
  }
  const budgetTotal = Object.values(state.budgets).reduce((a, b) => a + b, 0);
  return {
    income,
    spending,
    balance: income.total - spending.total,
    budgetTotal,
    budgetLeft: budgetTotal - spending.total,
  };
}

// How each budget category is tracking against its monthly limit.
export function budgetStatus(state) {
  const totals = monthTotals(state);
  return Object.entries(state.budgets)
    .map(([category, limit]) => {
      const spent = totals.spending.byCategory[category] || 0;
      return {
        category,
        limit,
        spent,
        left: limit - spent,
        pct: limit > 0 ? (spent / limit) * 100 : 0,
      };
    })
    .sort((a, b) => b.spent - a.spent);
}

// Spending split into four weeks, for the trend chart.
export function weeklySpending(state) {
  const weeks = [0, 0, 0, 0];
  for (const t of state.transactions) {
    if (t.kind !== "expense" || !t.date.startsWith(state.month)) continue;
    const day = Number(t.date.slice(8, 10));
    weeks[Math.min(3, Math.floor((day - 1) / 7))] += t.amount;
  }
  return weeks;
}
