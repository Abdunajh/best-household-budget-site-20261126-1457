// Hearth & Ledger — page renderers. Each view returns HTML for one section;
// the router puts it on the page and the actions in main.js wire it up.
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, MONTH_LABEL } from "./data.js";
import { budgetStatus, monthTotals, weeklySpending } from "./store.js";
import { escapeHtml, money, moneyShort, pct, prettyDate, todayIso } from "./format.js";
import { donutChart, donutLegend, weeklyBars } from "./charts.js";

function statCard(title, value, sub, tone) {
  return `<div class="card"><h3>${title}</h3><div class="big ${tone || ""}">${value}</div><div class="sub">${sub}</div></div>`;
}

function budgetBarRow(row) {
  const over = row.pct > 100;
  const fillClass = over ? "bar-fill over" : row.pct > 85 ? "bar-fill soft" : "bar-fill";
  return (
    `<div style="margin:12px 0;"><div style="display:flex; justify-content:space-between; font-size:14px;">` +
    `<span>${escapeHtml(row.category)}</span>` +
    `<span class="amt ${over ? "warn" : "good"}">${over ? money(row.spent - row.limit) + " over" : money(row.left) + " left"}</span></div>` +
    `<div class="bar-track" style="margin:5px 0 3px;"><div class="${fillClass}" style="width:${Math.min(100, row.pct)}%"></div></div>` +
    `<div class="bar-label"><span>${moneyShort(row.spent)} of ${moneyShort(row.limit)}</span><span>${pct(row.pct)}</span></div></div>`
  );
}

export function dashboardView(state) {
  const totals = monthTotals(state);
  const status = budgetStatus(state);
  const over = status.filter((r) => r.pct > 100);
  const top = Object.entries(totals.spending.byCategory)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
  const recent = [...state.transactions]
    .filter((t) => t.date.startsWith(state.month))
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6);
  const callout = over.length
    ? `<div class="callout red"><strong>Heads up:</strong> ${over.map((r) => escapeHtml(r.category)).join(", ")} ${over.length === 1 ? "is" : "are"} over budget this month. ` +
      `A small cut there keeps the savings goal on track.</div>`
    : `<div class="callout green"><strong>On track:</strong> every category is inside its budget so far. ` +
      `${money(totals.budgetLeft)} of the month's budget is still unspent.</div>`;
  return (
    `<h2>Good morning, household</h2>` +
    `<p class="lede">Here is ${MONTH_LABEL} at a glance: what came in, what went out, and what is left for the last days of the month.</p>` +
    callout +
    `<div class="cards">` +
    statCard("Money in", money(totals.income.total), "Salary, freelance and interest") +
    statCard("Money out", money(totals.spending.total), "All spending so far", "") +
    statCard("Left to spend", money(totals.balance), "Income minus spending", totals.balance >= 0 ? "good" : "warn") +
    statCard("Budget left", money(totals.budgetLeft), "Of " + money(totals.budgetTotal) + " planned", totals.budgetLeft >= 0 ? "good" : "warn") +
    `</div>` +
    `<div class="grid-2"><section class="panel"><h3>Where the money went</h3>` +
    `<div class="donut-wrap">${donutChart(top)}${donutLegend(top)}</div></section>` +
    `<section class="panel"><h3>Budgets at a glance</h3>` +
    status.slice(0, 5).map(budgetBarRow).join("") +
    `<p><a href="#/budgets">See all budgets →</a></p></section></div>` +
    `<section class="panel"><h3>Latest spending</h3>` +
    `<table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>` +
    recent
      .map(
        (t) =>
          `<tr><td>${prettyDate(t.date)}</td><td>${escapeHtml(t.note)}</td>` +
          `<td><span class="pill ${t.kind === "income" ? "in" : "out"}">${escapeHtml(t.category)}</span></td>` +
          `<td class="num">${t.kind === "income" ? "+" : "−"}${money(t.amount)}</td></tr>`
      )
      .join("") +
    `</tbody></table><p><a href="#/transactions">All transactions →</a></p></section>`
  );
}

export function transactionsView(state) {
  const rows = [...state.transactions]
    .filter((t) => t.date.startsWith(state.month))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const incomeTotal = rows.filter((t) => t.kind === "income").reduce((a, t) => a + t.amount, 0);
  const expenseTotal = rows.filter((t) => t.kind === "expense").reduce((a, t) => a + t.amount, 0);
  return (
    `<h2>Transactions</h2>` +
    `<p class="lede">Every dollar in and out in ${MONTH_LABEL}. Add a new one below — it saves on this device straight away.</p>` +
    `<div class="cards" style="grid-template-columns:repeat(3,1fr)">` +
    statCard("Income", money(incomeTotal), rows.filter((t) => t.kind === "income").length + " entries") +
    statCard("Spending", money(expenseTotal), rows.filter((t) => t.kind === "expense").length + " entries") +
    statCard("Net", money(incomeTotal - expenseTotal), "Income minus spending", incomeTotal - expenseTotal >= 0 ? "good" : "warn") +
    `</div>` +
    `<section class="panel"><h3>Add a transaction</h3><p class="hint">Pick income or expense, a category, a date and an amount.</p>` +
    `<form class="add-form" id="add-form">` +
    `<div><label for="f-kind">Type</label><select id="f-kind" name="kind"><option value="expense">Expense</option><option value="income">Income</option></select></div>` +
    `<div><label for="f-category">Category</label><select id="f-category" name="category"></select></div>` +
    `<div><label for="f-date">Date</label><input id="f-date" name="date" type="date" value="${todayIso()}" required></div>` +
    `<div><label for="f-amount">Amount ($)</label><input id="f-amount" name="amount" type="number" min="0" step="0.01" placeholder="0.00" required></div>` +
    `<div class="full"><label for="f-note">Note</label><input id="f-note" name="note" type="text" maxlength="80" placeholder="What was this for?"></div>` +
    `<div class="full"><button type="submit">Add transaction</button></div>` +
    `</form></section><br>` +
    `<section class="panel"><h3>All ${rows.length} entries</h3>` +
    `<table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>` +
    rows
      .map(
        (t) =>
          `<tr><td>${prettyDate(t.date)}</td><td>${escapeHtml(t.note)}</td>` +
          `<td><span class="pill ${t.kind === "income" ? "in" : "out"}">${escapeHtml(t.category)}</span></td>` +
          `<td class="num">${t.kind === "income" ? "+" : "−"}${money(t.amount)}</td>` +
          `<td class="num"><button class="danger" type="button" data-action="delete-transaction" data-id="${t.id}">Delete</button></td></tr>`
      )
      .join("") +
    `</tbody></table></section>`
  );
}

export function goalsView(state) {
  const totalSaved = state.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = state.goals.reduce((a, g) => a + g.target, 0);
  return (
    `<h2>Savings goals</h2>` +
    `<p class="lede">Money with a job to do. Add to a goal whenever there is spare cash — the bar moves at once.</p>` +
    `<div class="cards" style="grid-template-columns:repeat(3,1fr)">` +
    statCard("Saved so far", money(totalSaved), state.goals.length + " goals open") +
    statCard("Total target", money(totalTarget), "Across all goals") +
    statCard("Overall", pct(totalSaved / totalTarget * 100), "Of the way there", "good") +
    `</div>` +
    state.goals
      .map((g) => {
        const pc = Math.round((g.saved / g.target) * 100);
        return (
          `<section class="panel"><div class="goal-row"><h3 style="margin:0;">${escapeHtml(g.name)}</h3>` +
          `<strong>${money(g.saved)} of ${money(g.target)} · ${pc}%</strong></div>` +
          `<p class="hint">${escapeHtml(g.note)}</p>` +
          `<div class="progress"><span style="width:${pc}%"></span></div>` +
          `<p style="margin:12px 0 0;">${money(g.target - g.saved)} to go. ` +
          `<input type="number" min="0" step="10" placeholder="Amount" data-goal-amount="${g.id}" aria-label="Amount to add to ${escapeHtml(g.name)}" style="width:120px; padding:6px 8px; margin-left:8px;"> ` +
          `<button class="small" type="button" data-action="add-goal" data-id="${g.id}">Add to goal</button></p></section><br>`
        );
      })
      .join("")
  );
}

export function categoryOptions(kind) {
  const list = kind === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  return list.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
}

export function budgetsView(state) {
  const status = budgetStatus(state);
  const totals = monthTotals(state);
  const over = status.filter((r) => r.pct > 100);
  return (
    `<h2>Budgets</h2>` +
    `<p class="lede">Monthly limits for ${MONTH_LABEL}. Change a limit and the bars update at once — the plan is yours, not a rule.</p>` +
    `<div class="cards" style="grid-template-columns:repeat(3,1fr)">` +
    statCard("Planned", money(totals.budgetTotal), "All categories together") +
    statCard("Spent", money(totals.spending.total), "So far this month") +
    statCard("Remaining", money(totals.budgetLeft), over.length ? over.length + " categor" + (over.length === 1 ? "y" : "ies") + " over" : "Everything inside its limit", totals.budgetLeft >= 0 ? "good" : "warn") +
    `</div>` +
    `<section class="panel"><h3>Every category</h3><p class="hint">Set a new monthly limit with the number box, then press Set.</p>` +
    status
      .map(
        (r) =>
          `<div style="margin:14px 0;"><div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">` +
          `<span>${escapeHtml(r.category)}</span>` +
          `<span><input type="number" min="0" step="10" value="${r.limit}" data-budget="${escapeHtml(r.category)}" aria-label="Monthly limit for ${escapeHtml(r.category)}" style="width:92px; padding:6px 8px;"> ` +
          `<button class="small" type="button" data-action="set-budget" data-category="${escapeHtml(r.category)}">Set</button></span></div>` +
          `<div class="bar-track" style="margin:5px 0 3px;"><div class="${r.pct > 100 ? "bar-fill over" : r.pct > 85 ? "bar-fill soft" : "bar-fill"}" style="width:${Math.min(100, r.pct)}%"></div></div>` +
          `<div class="bar-label"><span>${moneyShort(r.spent)} of ${moneyShort(r.limit)}</span><span>${pct(r.pct)} · ${moneyShort(r.left)} left</span></div></div>`
      )
      .join("") +
    `</section>`
  );
}

export function reportsView(state) {
  const totals = monthTotals(state);
  const weeks = weeklySpending(state);
  const byCategory = Object.entries(totals.spending.byCategory)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
  const topShare = byCategory.length ? Math.round((byCategory[0].value / totals.spending.total) * 100) : 0;
  return (
    `<h2>Reports</h2>` +
    `<p class="lede">What ${MONTH_LABEL} actually looked like, in numbers a household can act on.</p>` +
    `<div class="cards" style="grid-template-columns:repeat(3,1fr)">` +
    statCard("Biggest category", byCategory.length ? escapeHtml(byCategory[0].label) : "—", byCategory.length ? money(byCategory[0].value) + " · " + topShare + "% of spending" : "No spending yet") +
    statCard("Income", money(totals.income.total), "Salary, freelance, interest, refunds") +
    statCard("Saved this month", money(Math.max(0, totals.balance)), "Income left after spending", "good") +
    `</div>` +
    `<div class="grid-2-even"><section class="panel"><h3>Spending by category</h3>` +
    `<div class="donut-wrap">${donutChart(byCategory)}${donutLegend(byCategory)}</div></section>` +
    `<section class="panel"><h3>Spending by week</h3><p class="hint">Week 1 carries the mortgage — the month's biggest single bill — so its bar towers over the rest.</p>` +
    weeklyBars(weeks) + `</section></div>` +
    `<section class="panel"><h3>Category table</h3>` +
    `<table><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th><th class="num">Budget</th><th class="num">Left</th></tr></thead><tbody>` +
    byCategory
      .map((c) => {
        const limit = state.budgets[c.label] || 0;
        return `<tr><td>${escapeHtml(c.label)}</td><td class="num">${money(c.value)}</td>` +
          `<td class="num">${Math.round((c.value / totals.spending.total) * 100)}%</td>` +
          `<td class="num">${money(limit)}</td><td class="num ${limit - c.value >= 0 ? "good" : "warn"}">${money(limit - c.value)}</td></tr>`;
      })
      .join("") +
    `</tbody></table></section>`
  );
}
