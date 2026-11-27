// Hearth & Ledger — bootstrap: load state, render the route, wire the controls.
// Every control on every page works through one delegated click handler,
// plus the add-transaction form's submit.
import { addToGoal, addTransaction, deleteTransaction, loadState, resetState, saveState, setBudget } from "./store.js";
import { render } from "./router.js";

const state = loadState();

function rerender() {
  render(state);
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "delete-transaction") {
    if (window.confirm("Delete this transaction?")) {
      deleteTransaction(state, button.dataset.id);
      rerender();
    }
  }
  if (action === "set-budget") {
    const input = document.querySelector(`input[data-budget="${button.dataset.category}"]`);
    if (input) {
      setBudget(state, button.dataset.category, Number(input.value));
      rerender();
    }
  }
  if (action === "add-goal") {
    const input = document.querySelector(`input[data-goal-amount="${button.dataset.id}"]`);
    const amount = input ? Number(input.value) : 0;
    if (amount > 0) {
      addToGoal(state, button.dataset.id, amount);
      rerender();
    } else if (input) {
      input.focus();
    }
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id !== "add-form") return;
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  addTransaction(state, {
    kind: data.get("kind"),
    category: data.get("category"),
    date: data.get("date"),
    amount: data.get("amount"),
    note: data.get("note"),
  });
  form.reset();
  rerender();
  window.scrollTo(0, 0);
});

document.getElementById("reset-demo").addEventListener("click", () => {
  if (window.confirm("Reset everything back to the sample month?")) {
    const fresh = resetState();
    state.transactions = fresh.transactions;
    state.budgets = fresh.budgets;
    state.goals = fresh.goals;
    state.month = fresh.month;
    saveState(state);
    rerender();
  }
});

window.addEventListener("hashchange", rerender);
rerender();
