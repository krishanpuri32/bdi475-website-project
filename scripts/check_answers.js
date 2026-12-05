/* Number check: runs the site's own calculations (js/compute.js) over the site's
   own data file (site_data/sales.json) and compares every value with the
   reference answers in docs/answer_key.json, which were computed separately
   with pandas by scripts/answer_key.py.

   Run from the repository root:
       node scripts/check_answers.js            every comparison, one per line
       node scripts/check_answers.js --quiet    failures and the totals only

   Exit code 0 if every comparison passes, 1 otherwise.
   Counts, medians, ranks, names and dates must match exactly. Means, sums and
   percentages must match to 9 significant digits, because pandas and JavaScript
   may add a long list of numbers in a different order. Each of those is also
   compared the way the assignment grades it: whole dollars for prices and one
   decimal for everything else.
*/
"use strict";
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const C = require(path.join(root, "js", "compute.js"));
const key = JSON.parse(fs.readFileSync(path.join(root, "docs", "answer_key.json"), "utf8"));
const ds = C.prepare(JSON.parse(fs.readFileSync(path.join(root, "site_data", "sales.json"), "utf8")));

const quiet = process.argv.includes("--quiet");
let passed = 0, failed = 0;
const perQuestion = {};

function record(q, label, ok, site, want) {
  perQuestion[q] = perQuestion[q] || { pass: 0, fail: 0 };
  if (ok) { passed++; perQuestion[q].pass++; } else { failed++; perQuestion[q].fail++; }
  if (!ok || !quiet) {
    console.log((ok ? "PASS  " : "FAIL  ") + q + "  " + label + ": site " + JSON.stringify(site) + " | key " + JSON.stringify(want));
  }
}
// Exact match (numbers, strings, null, or lists of them).
function exact(q, label, site, want) {
  record(q, label, JSON.stringify(site) === JSON.stringify(want), site, want);
}
// Close match for means, sums and percentages, plus the graded rounding.
// kind: "price" rounds to whole dollars, "other" to one decimal.
function close(q, label, site, want, kind) {
  let ok;
  if (site === null || want === null) ok = site === want;
  else {
    const near = Math.abs(site - want) <= 1e-9 * Math.max(1, Math.abs(want));
    const digits = kind === "price" ? 0 : 1;
    ok = near && site.toFixed(digits) === want.toFixed(digits);
  }
  record(q, label, ok, site, want);
}
const sorted = (list) => list.slice().sort();
const namesOf = (rows) => sorted(C.names(rows));
const find = (table, name) => table.find((r) => r.name === name) || {};

// ----- row counts and facts -----
const f = C.facts(ds);
exact("rows", "all rows", ds.counts.all, key.rows.all);
exact("rows", "rows with a valid price", ds.counts.validPrice, key.rows.valid_price);
exact("rows", "rows below 10,000", ds.counts.below, key.rows.below);
exact("rows", "rows above 5,000,000", ds.counts.above, key.rows.above);
exact("rows", "number of cities", f.cities, key.rows.cities);
exact("rows", "number of campus areas", f.campusAreas, key.rows.campus_areas);
exact("facts", "first and last sale date", [f.firstSaleDate, f.lastSaleDate], key.facts.sale_date_range);
exact("facts", "rows with no sale date", f.noSaleDate, key.facts.no_sale_date);
for (const y of Object.keys(key.facts.sales_by_year)) {
  exact("facts", "sales in " + y, f.salesByYear[y] || 0, key.facts.sales_by_year[y]);
}
exact("facts", "bedroom values in the data", f.bedValues, Object.keys(key.facts.beds_values).map(Number));
for (const b of Object.keys(key.facts.beds_values)) {
  exact("facts", "rows with " + b + " bedrooms", f.salesByBeds[b] || 0, key.facts.beds_values[b]);
}
exact("facts", "largest miles to campus", f.milesMax, key.facts.miles[1]);

// ----- Q1 -----
const r1 = C.q1(ds);
exact("Q1", "city with the highest median", namesOf(r1.answer), sorted(key.Q1.answer));
exact("Q1", "number of cities in the table", r1.table.length, key.Q1.table.length);
for (const k of key.Q1.table) {
  const s = find(r1.table, k.city_state);
  exact("Q1", k.city_state + " median price", s.median, k.median);
  exact("Q1", k.city_state + " sales", s.sales, k.sales);
}

// ----- Q2 -----
const r2 = C.q2(ds);
exact("Q2", "city with the largest gap", namesOf(r2.answer), sorted(key.Q2.answer));
exact("Q2", "number of cities in the table", r2.table.length, key.Q2.table.length);
for (const k of key.Q2.table) {
  const s = find(r2.table, k.city_state);
  close("Q2", k.city_state + " mean price", s.mean, k.mean, "price");
  exact("Q2", k.city_state + " median price", s.median, k.median);
  exact("Q2", k.city_state + " sales", s.sales, k.sales);
  exact("Q2", k.city_state + " largest sale", s.max, k.max);
  close("Q2", k.city_state + " gap percent", s.gapPct, k.gap_pct, "other");
}
const bigSite = r2.causes[0].largest, bigKey = key.Q2.largest_sales_in_answer_city;
exact("Q2", "five largest sales in the answer city, prices", bigSite.map((x) => x.price), bigKey.map((x) => x.sale_price));
exact("Q2", "five largest sales in the answer city, dates", bigSite.map((x) => x.date), bigKey.map((x) => x.sale_date));
exact("Q2", "five largest sales in the answer city, listing ids", sorted(bigSite.map((x) => x.id)), sorted(bigKey.map((x) => x.listing_id)));

// ----- Q3 -----
const r3 = C.q3(ds);
exact("Q3", "cities that change rank", namesOf(r3.changed), sorted(key.Q3.changed.map((k) => k.city_state)));
for (const k of key.Q3.table) {
  const s = find(r3.table, k.city_state);
  close("Q3", k.city_state + " mean, all rows", s.meanAll, k.mean_all, "price");
  close("Q3", k.city_state + " mean, valid prices", s.meanValid, k.mean_valid, "price");
  exact("Q3", k.city_state + " rank, all rows", s.rankAll, k.rank_all);
  exact("Q3", k.city_state + " rank, valid prices", s.rankValid, k.rank_valid);
  exact("Q3", k.city_state + " positions moved", s.moved, k.positions_moved);
}

// ----- Q4 -----
const r4 = C.q4(ds);
exact("Q4", "largest increase", namesOf(r4.largestIncrease), sorted(key.Q4.largest_increase));
exact("Q4", "campus areas with a decrease", namesOf(r4.decreases), sorted(key.Q4.decreases));
for (const k of key.Q4.table) {
  const s = find(r4.table, k.university);
  exact("Q4", k.university + " median 2024", s.median2024, k.median_2024);
  exact("Q4", k.university + " median 2025", s.median2025, k.median_2025);
  exact("Q4", k.university + " sales 2024", s.sales2024, k.sales_2024);
  exact("Q4", k.university + " sales 2025", s.sales2025, k.sales_2025);
  close("Q4", k.university + " percent change", s.pctChange, k.pct_change, "other");
}

// ----- Q5 -----
const r5 = C.q5(ds);
exact("Q5", "slowest campus area", namesOf(r5.slowest), sorted(key.Q5.slowest));
exact("Q5", "fastest campus areas", namesOf(r5.fastest), sorted(key.Q5.fastest));
exact("Q5", "rows used", r5.rowsUsed, key.Q5.rows_used);
for (const k of key.Q5.table) {
  const s = find(r5.table, k.university);
  exact("Q5", k.university + " median days on market", s.median, k.median);
  exact("Q5", k.university + " sales", s.sales, k.sales);
}

// ----- Q6 -----
const r6 = C.q6(ds);
exact("Q6", "highest tax burden", namesOf(r6.highest), sorted(key.Q6.highest));
exact("Q6", "lowest tax burden", namesOf(r6.lowest), sorted(key.Q6.lowest));
exact("Q6", "rows used", r6.rowsUsed, key.Q6.rows_used);
for (const k of key.Q6.table) {
  const s = find(r6.table, k.university);
  close("Q6", k.university + " total tax", s.tax, k.tax, "price");
  exact("Q6", k.university + " total price", s.price, k.price);
  exact("Q6", k.university + " sales", s.sales, k.sales);
  close("Q6", k.university + " tax percent", s.taxPct, k.tax_pct, "other");
}

// ----- Q7 -----
for (const k of key.Q7) {
  const q = "Q7", at = "[" + k.beds + " beds] ";
  const r = C.q7(ds, k.beds);
  exact(q, at + "city with the lowest median", namesOf(r.answer), sorted(k.answer));
  exact(q, at + "cities with a sale", r.citiesWithSales, k.cities_with_sales);
  for (const row of k.table) {
    const s = find(r.table, row.city_state);
    exact(q, at + row.city_state + " median price", s.median, row.median);
    exact(q, at + row.city_state + " sales", s.sales, row.sales);
  }
  const keyCities = k.table.map((row) => row.city_state);
  exact(q, at + "cities shown as having no sales", sorted(r.table.filter((x) => x.sales === 0).map((x) => x.name)),
        sorted(ds.cities.filter((c) => !keyCities.includes(c))));
}

// ----- Q8 -----
for (const k of key.Q8) {
  const q = "Q8", at = "[" + k.min + " to " + k.max + "] ";
  const r = C.q8(ds, k.min, k.max);
  exact(q, at + "city with the shortest median days", namesOf(r.answer), sorted(k.answer));
  exact(q, at + "cities with a sale", r.citiesWithSales, k.table.length);
  for (const row of k.table) {
    const s = find(r.table, row.city_state);
    exact(q, at + row.city_state + " median days on market", s.median, row.median);
    exact(q, at + row.city_state + " sales used", s.sales, row.sales);
  }
}

// ----- Q9 -----
for (const k of key.Q9) {
  const q = "Q9", at = "[" + k.city + ", " + k.year + "] ";
  const r = C.q9(ds, ds.cities.indexOf(k.city), k.year);
  exact(q, at + "sales in each month, Jan to Dec", r.counts, k.counts);
  exact(q, at + "total sales", r.total, k.total);
  exact(q, at + "busiest month or months", r.busiestMonths, k.busiest_months);
}

// ----- Q10 -----
for (const k of key.Q10) {
  const q = "Q10", at = "[" + k.campus_area + ", budget " + k.budget + ", " + k.min_beds + "+ beds] ";
  const r = C.q10(ds, ds.campusAreas.indexOf(k.campus_area), k.budget, k.min_beds);
  exact(q, at + "sales", r.sales, k.sales);
  exact(q, at + "median miles to campus", r.medianMiles, k.median_miles);
  exact(q, at + "histogram bars add up to the sales", r.bins.reduce((a, b) => a + b.count, 0), k.sales);
}

console.log("");
for (const q of Object.keys(perQuestion)) {
  console.log(q.padEnd(6) + String(perQuestion[q].pass).padStart(5) + " passed" + String(perQuestion[q].fail).padStart(5) + " failed");
}
console.log("TOTAL " + String(passed).padStart(5) + " passed" + String(failed).padStart(5) + " failed");
process.exit(failed ? 1 : 0);
