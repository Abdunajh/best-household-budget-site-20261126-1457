// Hearth & Ledger — hash routing: one route per section, no page reloads.
import { budgetsView, categoryOptions, dashboardView, goalsView, reportsView, transactionsView } from "./views.js";

const ROUTES = {
  "": { view: dashboardView, nav: "dashboard" },
  "/": { view: dashboardView, nav: "dashboard" },
  "/transactions": { view: transactionsView, nav: "transactions", after: wireTransactionForm },
  "/budgets": { view: budgetsView, nav: "budgets" },
  "/reports": { view: reportsView, nav: "reports" },
  "/goals": { view: goalsView, nav: "goals" },
};

export function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  return ROUTES[hash] || ROUTES[""];
}

// Unknown hash? Show the dashboard instead of a blank page.
export function goHome() {
  window.location.hash = "#/";
}

export function render(state) {
  const route = currentRoute();
  const page = document.getElementById("page");
  page.innerHTML = route.view(state);
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === route.nav);
  });
  if (route.after) route.after(state);
  window.scrollTo(0, 0);
}

// The add-transaction form needs its category list filled for the chosen type.
function wireTransactionForm() {
  const form = document.getElementById("add-form");
  if (!form) return;
  const kind = form.querySelector("#f-kind");
  const category = form.querySelector("#f-category");
  const fill = () => {
    category.innerHTML = categoryOptions(kind.value);
  };
  kind.addEventListener("change", fill);
  fill();
}
