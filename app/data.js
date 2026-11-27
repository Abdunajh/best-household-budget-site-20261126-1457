// Hearth & Ledger — the sample month a first visit opens with.
// Realistic figures for one household, November 2026. Edits are saved
// in local storage; this file is only the starting point.
export const MONTH = "2026-11";
export const MONTH_LABEL = "November 2026";

export const EXPENSE_CATEGORIES = [
  "Housing",
  "Groceries",
  "Utilities",
  "Transport",
  "Dining Out",
  "Kids & School",
  "Health",
  "Fun & Treats",
  "Clothing",
  "Other",
];

export const INCOME_CATEGORIES = ["Salary", "Freelance", "Interest", "Refund", "Other Income"];

export const CATEGORY_COLORS = {
  Housing: "#1f6f4a",
  Groceries: "#c98a2c",
  Utilities: "#2f6f8f",
  Transport: "#7a5ea8",
  "Dining Out": "#b3402e",
  "Kids & School": "#4a7d3a",
  Health: "#a84a6e",
  "Fun & Treats": "#d07f2e",
  Clothing: "#5b7d8a",
  Other: "#8a8a7a",
};

// Monthly spending limits the household set for itself.
export const DEFAULT_BUDGETS = {
  Housing: 1700,
  Groceries: 650,
  Utilities: 260,
  Transport: 340,
  "Dining Out": 200,
  "Kids & School": 260,
  Health: 180,
  "Fun & Treats": 150,
  Clothing: 120,
  Other: 100,
};

export const DEFAULT_GOALS = [
  { id: "g-emergency", name: "Emergency fund", target: 6000, saved: 4350, note: "Six months of essentials, kept in a separate savings account." },
  { id: "g-roof", name: "New roof fund", target: 4800, saved: 1960, note: "The roofer quoted $4,800 for spring. Saving $400 a month." },
  { id: "g-trip", name: "Summer road trip", target: 1500, saved: 620, note: "Two weeks driving the coast with the kids in July." },
];

export const SEED_TRANSACTIONS = [
  { id: "t01", date: "2026-11-01", kind: "income", category: "Salary", note: "Maya — monthly pay", amount: 4800 },
  { id: "t02", date: "2026-11-01", kind: "expense", category: "Housing", note: "Mortgage payment", amount: 1650 },
  { id: "t03", date: "2026-11-02", kind: "expense", category: "Groceries", note: "Weekly shop — GreenMart", amount: 142.6 },
  { id: "t04", date: "2026-11-02", kind: "expense", category: "Utilities", note: "Electricity bill", amount: 96.4 },
  { id: "t05", date: "2026-11-03", kind: "expense", category: "Transport", note: "Fuel — Shell", amount: 48.2 },
  { id: "t06", date: "2026-11-03", kind: "expense", category: "Kids & School", note: "School lunch money", amount: 60 },
  { id: "t07", date: "2026-11-04", kind: "expense", category: "Dining Out", note: "Pizza night", amount: 38.5 },
  { id: "t08", date: "2026-11-05", kind: "income", category: "Freelance", note: "Dan — weekend design job", amount: 650 },
  { id: "t09", date: "2026-11-05", kind: "expense", category: "Groceries", note: "Farmers market", amount: 54.8 },
  { id: "t10", date: "2026-11-06", kind: "expense", category: "Health", note: "Pharmacy — prescriptions", amount: 42.3 },
  { id: "t11", date: "2026-11-07", kind: "expense", category: "Fun & Treats", note: "Cinema tickets", amount: 34 },
  { id: "t12", date: "2026-11-08", kind: "expense", category: "Groceries", note: "Weekly shop — GreenMart", amount: 158.2 },
  { id: "t13", date: "2026-11-09", kind: "expense", category: "Transport", note: "Bus passes x2", amount: 72 },
  { id: "t14", date: "2026-11-09", kind: "expense", category: "Utilities", note: "Water bill", amount: 61.5 },
  { id: "t15", date: "2026-11-10", kind: "expense", category: "Kids & School", note: "Soccer cleats", amount: 58.9 },
  { id: "t16", date: "2026-11-11", kind: "expense", category: "Clothing", note: "Winter coats for kids", amount: 96 },
  { id: "t17", date: "2026-11-12", kind: "expense", category: "Dining Out", note: "Lunch with colleagues", amount: 24.75 },
  { id: "t18", date: "2026-11-13", kind: "expense", category: "Groceries", note: "Weekly shop — GreenMart", amount: 131.4 },
  { id: "t19", date: "2026-11-14", kind: "expense", category: "Transport", note: "Fuel — Shell", amount: 52.6 },
  { id: "t20", date: "2026-11-15", kind: "income", category: "Interest", note: "Savings interest", amount: 18.4 },
  { id: "t21", date: "2026-11-16", kind: "expense", category: "Housing", note: "Home insurance (monthly)", amount: 84 },
  { id: "t22", date: "2026-11-16", kind: "expense", category: "Health", note: "Dentist check-up", amount: 65 },
  { id: "t23", date: "2026-11-17", kind: "expense", category: "Groceries", note: "Weekly shop — GreenMart", amount: 147.9 },
  { id: "t24", date: "2026-11-18", kind: "expense", category: "Utilities", note: "Internet + phone", amount: 89 },
  { id: "t25", date: "2026-11-19", kind: "expense", category: "Dining Out", note: "Takeaway Thai", amount: 46.2 },
  { id: "t26", date: "2026-11-20", kind: "expense", category: "Kids & School", note: "Piano lessons", amount: 80 },
  { id: "t27", date: "2026-11-20", kind: "expense", category: "Transport", note: "Fuel — Shell", amount: 49.8 },
  { id: "t28", date: "2026-11-21", kind: "expense", category: "Fun & Treats", note: "Board game for family night", amount: 29.95 },
  { id: "t29", date: "2026-11-22", kind: "expense", category: "Groceries", note: "Weekly shop — GreenMart", amount: 139.5 },
  { id: "t30", date: "2026-11-23", kind: "expense", category: "Other", note: "Birthday gift for grandma", amount: 45 },
  { id: "t31", date: "2026-11-24", kind: "expense", category: "Health", note: "Vitamins", amount: 18.6 },
  { id: "t32", date: "2026-11-25", kind: "income", category: "Refund", note: "Returned faulty kettle", amount: 32.5 },
  { id: "t33", date: "2026-11-25", kind: "expense", category: "Transport", note: "Car wash + oil top-up", amount: 28.4 },
  { id: "t34", date: "2026-11-26", kind: "expense", category: "Dining Out", note: "Coffee and cake", amount: 16.4 },
  { id: "t35", date: "2026-11-27", kind: "expense", category: "Groceries", note: "Thanksgiving groceries", amount: 88.3 },
];
