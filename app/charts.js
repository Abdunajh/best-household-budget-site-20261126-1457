// Hearth & Ledger — charts drawn as plain SVG, no library.
// A donut for the spending split and simple bars for weekly trends.
import { CATEGORY_COLORS } from "./data.js";
import { money } from "./format.js";

export function donutChart(slices, size = 180) {
  const total = slices.reduce((a, s) => a + s.value, 0);
  const radius = 70;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const rings = slices
    .filter((s) => s.value > 0)
    .map((s) => {
      const frac = s.value / total;
      const dash = frac * circumference;
      const ring =
        `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" ` +
        `stroke="${CATEGORY_COLORS[s.label] || "#8a8a7a"}" stroke-width="26" ` +
        `stroke-dasharray="${dash.toFixed(1)} ${(circumference - dash).toFixed(1)}" ` +
        `stroke-dashoffset="${(-offset).toFixed(1)}" />`;
      offset += dash;
      return ring;
    })
    .join("");
  const center =
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" fill="#6b7a72">Spent in Nov</text>` +
    `<text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="21" font-weight="700" fill="#22302a">${money(total)}</text>`;
  return (
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" ` +
    `aria-label="Donut chart of spending by category, total ${money(total)}">${rings}${center}</svg>`
  );
}

export function donutLegend(slices) {
  const total = slices.reduce((a, s) => a + s.value, 0);
  return (
    `<ul class="legend">` +
    slices
      .map(
        (s) =>
          `<li><span class="dot" style="background:${CATEGORY_COLORS[s.label] || "#8a8a7a"}"></span>` +
          `${s.label}<span class="amt">${money(s.value)} · ${Math.round((s.value / total) * 100)}%</span></li>`
      )
      .join("") +
    `</ul>`
  );
}

// Weekly spending bars: four columns, one per week of the month.
export function weeklyBars(weeks) {
  const max = Math.max(...weeks, 1);
  const labels = ["Week 1", "Week 2", "Week 3", "Week 4"];
  const bars = weeks
    .map((value, i) => {
      const height = Math.max(4, Math.round((value / max) * 120));
      return (
        `<div style="flex:1; text-align:center;">` +
        `<div style="font-weight:700; font-size:13px;">${money(value)}</div>` +
        `<div style="height:120px; display:flex; align-items:flex-end; justify-content:center;">` +
        `<div style="width:52px; height:${height}px; background:#1f6f4a; border-radius:6px 6px 0 0;"></div>` +
        `</div><div style="font-size:13px; color:#6b7a72; margin-top:6px;">${labels[i]}</div></div>`
      );
    })
    .join("");
  return `<div style="display:flex; gap:10px; align-items:flex-end;">${bars}</div>`;
}
