/* Number check: runs the site's own calculations (js/compute.js) over the site's
   own data file (site_data/sales.json) and compares every value with the
   reference answers in docs/answer_key.json, which were computed separately
   with pandas by scripts/answer_key.py.

   Run from the repository root:
       node scripts/check_answers.js            every comparison, one per line
       node scripts/check_answers.js --quiet    failures and the totals only
       node scripts/check_answers.js --quiet --explore-report
                                                also print the Explore key numbers for a few filter combinations
       node scripts/check_answers.js --quiet --write
                                                also write the totals to site_data/check.json, which the
                                                Data and methods section of the page reads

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

// ----- Explore: the filter function and the key numbers -----
// The answer key has no Explore values of its own, so these compare the Explore
// calculations with key values that must be equal, and check that the filters agree with each other.
{
  const q = "Explore", none = C.defaultFilters();
  const withF = (patch) => Object.assign(C.defaultFilters(), patch);
  const all = C.filterRows(ds, none);
  exact(q, "no filters: number of sales = rows with a valid price", all.length, key.rows.valid_price);
  const byCity = C.groupTable(ds, all, "city");
  for (const k of key.Q1.table) {
    const row = find(byCity, k.city_state);
    exact(q, "no filters, table row " + k.city_state + ": median price = Q1", row.medianPrice, k.median);
    exact(q, "no filters, table row " + k.city_state + ": sales = Q1", row.sales, k.sales);
    const one = C.summary(ds, C.filterRows(ds, withF({ loc: { type: "city", code: ds.cities.indexOf(k.city_state) } })));
    exact(q, "only " + k.city_state + " selected: median price = Q1", one.medianPrice, k.median);
    exact(q, "only " + k.city_state + " selected: sales = Q1", one.sales, k.sales);
  }
  for (const k of key.Q3.table) {
    close(q, "no filters, table row " + k.city_state + ": mean price = Q3 mean with valid prices", find(byCity, k.city_state).meanPrice, k.mean_valid, "price");
  }
  for (const k of key.Q5.table) {
    const one = C.summary(ds, C.filterRows(ds, withF({ loc: { type: "campus", code: ds.campusAreas.indexOf(k.university) } })));
    exact(q, "only " + k.university + " selected: median days on market = Q5", one.medianDom, k.median);
    exact(q, "only " + k.university + " selected: sales with both dates = Q5", one.domSales, k.sales);
  }
  for (const k of key.Q4.table) {
    for (const y of [2024, 2025]) {
      const one = C.summary(ds, C.filterRows(ds, withF({ year: y, loc: { type: "campus", code: ds.campusAreas.indexOf(k.university) } })));
      exact(q, k.university + ", year " + y + ": median price = Q4", one.medianPrice, k["median_" + y]);
      exact(q, k.university + ", year " + y + ": sales = Q4", one.sales, k["sales_" + y]);
    }
  }
  for (const k of key.Q7.filter((x) => x.beds < C.BEDS_OR_MORE)) {
    const t = C.groupTable(ds, C.filterRows(ds, withF({ beds: k.beds })), "city");
    for (const row of k.table) {
      exact(q, k.beds + " bedrooms, table row " + row.city_state + ": median price = Q7", find(t, row.city_state).medianPrice, row.median);
      exact(q, k.beds + " bedrooms, table row " + row.city_state + ": sales = Q7", find(t, row.city_state).sales, row.sales);
    }
  }
  for (const k of key.Q8) {
    const t = C.groupTable(ds, C.filterRows(ds, withF({ priceMin: k.min, priceMax: k.max })), "city");
    for (const row of k.table) {
      exact(q, "price " + k.min + " to " + k.max + ", table row " + row.city_state + ": median days on market = Q8", find(t, row.city_state).medianDom, row.median);
      exact(q, "price " + k.min + " to " + k.max + ", table row " + row.city_state + ": sales with both dates = Q8", find(t, row.city_state).domSales, row.sales);
    }
  }
  for (const k of key.Q10) {
    const one = C.summary(ds, C.filterRows(ds, withF({ priceMax: k.budget, loc: { type: "campus", code: ds.campusAreas.indexOf(k.campus_area) } })));
    if (k.min_beds === 1) {
      exact(q, k.campus_area + ", price up to " + k.budget + ": sales = Q10", one.sales, k.sales);
      exact(q, k.campus_area + ", price up to " + k.budget + ": median miles = Q10", one.medianMiles, k.median_miles);
    }
  }
  // Bedrooms: 1 to 6 exactly plus "7 or more" add up to everything.
  let bedSum = 0;
  for (let b = 1; b <= C.BEDS_OR_MORE; b++) bedSum += C.filterRows(ds, withF({ beds: b })).length;
  exact(q, "bedrooms 1 to 6 plus 7 or more add up to all sales", bedSum, all.length);
  // Years add up to the sales that have a sale date.
  let yearSum = 0;
  for (const y of f.years) yearSum += C.filterRows(ds, withF({ year: y })).length;
  exact(q, "the years add up to the valid-price sales that have a sale date", yearSum, all.filter((i) => ds.col.year[i] !== null).length);
  // Locations add up.
  exact(q, "city counts on the map add up to all sales", C.locationCounts(ds, none, "city").reduce((a, b) => a + b, 0), all.length);
  exact(q, "campus area counts on the map add up to all sales", C.locationCounts(ds, none, "campus").reduce((a, b) => a + b, 0), all.length);
  // Home features: Yes + No + Unknown = Any, with no other filter and with other filters set.
  const ef = C.exploreFacts(ds);
  for (const [label, base] of [["no other filter", none], ["year 2025 and 3 bedrooms", withF({ year: 2025, beds: 3 })]]) {
    const counts = C.featureCounts(ds, base);
    for (const k of C.FEATURES) {
      exact(q, k + " (" + label + "): Yes + No + Unknown = Any", counts[k].yes + counts[k].no + counts[k].unknown, counts[k].any);
      for (const choice of ["yes", "no", "unknown"]) {
        exact(q, k + " (" + label + "): choosing " + choice + " gives the count shown beside it",
              C.filterRows(ds, Object.assign({}, base, { [k]: choice })).length, counts[k][choice]);
      }
    }
  }
  exact(q, "garage is never blank, so Unknown gives no sales", C.filterRows(ds, withF({ garage: "unknown" })).length, 0);
  exact(q, "basement blanks among valid-price sales = Unknown count", C.filterRows(ds, withF({ basement: "unknown" })).length, ef.basement.blank);
  exact(q, "fireplace blanks among valid-price sales = Unknown count", C.filterRows(ds, withF({ fireplace: "unknown" })).length, ef.fireplace.blank);
  // Ranges: narrowing leaves blanks out; a range as wide as the data keeps every non-blank row; restoring returns the original.
  for (const [col, lo, hi, narrowLo, narrowHi] of [["sqft", "sqftMin", "sqftMax", 1500, 2500], ["built", "builtMin", "builtMax", 1990, 2010], ["miles", "milesMin", "milesMax", 1, 3]]) {
    const narrowed = C.filterRows(ds, withF({ [lo]: narrowLo, [hi]: narrowHi }));
    const byHand = all.filter((i) => ds.col[col][i] !== null && ds.col[col][i] >= narrowLo && ds.col[col][i] <= narrowHi);
    exact(q, col + " " + narrowLo + " to " + narrowHi + ": same rows as a direct count", narrowed.length, byHand.length);
    exact(q, col + " from its smallest to its largest value: all sales minus the blanks",
          C.filterRows(ds, withF({ [lo]: ef[col].min, [hi]: ef[col].max })).length, all.length - ef[col].blank);
    exact(q, col + " narrowed then restored to no limit: the original count", C.filterRows(ds, withF({ [lo]: null, [hi]: null })).length, all.length);
    exact(q, col + ": below the minimum plus inside plus above the maximum plus blank = all",
          C.filterRows(ds, withF({ [hi]: narrowLo - 0.001 })).length + narrowed.length + C.filterRows(ds, withF({ [lo]: narrowHi + 0.001 })).length + ef[col].blank, all.length);
  }
  // Charts under the filters: the bars and the monthly points add up to the sales.
  const sel = C.filterRows(ds, withF({ year: 2025, beds: 3 }));
  exact(q, "price histogram bars add up to the sales", C.priceHistogram(ds, sel).reduce((a, b) => a + b.count, 0), sel.length);
  exact(q, "monthly points add up to the sales", C.monthly(ds, sel).reduce((a, b) => a + b.sales, 0), sel.length);
  const ui = ds.campusAreas.indexOf("University of Illinois Urbana-Champaign");
  // Comparison: each side equals selecting that place alone; it ignores the location filter.
  const pair = C.compare(ds, withF({ loc: { type: "campus", code: ui } }), { type: "city", code: ds.cities.indexOf("Champaign, IL") }, { type: "city", code: ds.cities.indexOf("Ann Arbor, MI") });
  exact(q, "comparison, Champaign, IL: median price = Q1", pair[0].medianPrice, find(r1.table, "Champaign, IL").median);
  exact(q, "comparison, Ann Arbor, MI: median price = Q1", pair[1].medianPrice, find(r1.table, "Ann Arbor, MI").median);
  exact(q, "comparison, Ann Arbor, MI: sales = Q1", pair[1].sales, find(r1.table, "Ann Arbor, MI").sales);
  // Insights P1 against Q2 and Q3.
  const pr = C.priceRuleEffect(ds);
  for (const k of key.Q3.table) {
    const row = find(pr.table, k.city_state);
    close(q, "price rule table " + k.city_state + ": mean, all rows = Q3", row.meanAll, k.mean_all, "price");
    close(q, "price rule table " + k.city_state + ": mean, valid prices = Q3", row.meanValid, k.mean_valid, "price");
    exact(q, "price rule table " + k.city_state + ": median, all rows = Q2", row.medianAll, key.Q2.table.find((x) => x.city_state === k.city_state).median);
    exact(q, "price rule table " + k.city_state + ": median, valid prices = Q1", row.medianValid, key.Q1.table.find((x) => x.city_state === k.city_state).median);
  }
  {
    // The data sheet's own table of city medians (sales of $1,000 or more), read from the sheet itself.
    const sheet = fs.readFileSync(path.join(__dirname, "..", "docs", "data_description_sheet.md"), "utf8");
    const fm = C.floorMedians(ds, 1000);
    let seen = 0;
    sheet.split("\n").forEach((line) => {
      const m = /^\| ([A-Za-z ]+, [A-Z]{2}) \| [\d,]+ \| \$([\d,]+) \|$/.exec(line.trim());
      if (!m) return;
      seen++;
      exact(q, "data sheet median, $1,000 floor: " + m[1], fm.filter((r) => r.name === m[1])[0].floorMedian, Number(m[2].replace(/,/g, "")));
    });
    exact(q, "data sheet medians found in the sheet", seen > 0, true);
  }
  const mf = C.methodsFacts(ds);
  exact(q, "methods: valid-price sales with both dates = Q5 rows used", mf.domValid, key.Q5.rows_used);
  exact(q, "methods: rows with no sale date", mf.blanks.year.all, key.facts.no_sale_date);
  exact(q, "methods: blank living areas, all rows", mf.blanks.sqft.all, key.facts.living_area[2]);
  exact(q, "methods: blank basement and fireplace, all rows", [mf.blanks.basement.all, mf.blanks.fireplace.all, mf.blanks.garage.all], [key.facts.feature_blanks.has_basement, key.facts.feature_blanks.has_fireplace, key.facts.feature_blanks.has_garage]);
  exact(q, "methods: every listing_id is different", mf.uniqueIds, key.rows.all);
  exact(q, "price rule table: rows removed below the range", pr.table.reduce((a, b) => a + b.below, 0), key.rows.below);
  exact(q, "price rule table: rows removed above the range", pr.table.reduce((a, b) => a + b.above, 0), key.rows.above);
}

// Key numbers for a few filter combinations, printed so they can be compared with
// values computed separately in pandas. Shown with --explore-report.
if (process.argv.includes("--explore-report")) {
  const loc = (type, name) => ({ type, code: (type === "city" ? ds.cities : ds.campusAreas).indexOf(name) });
  const cases = [
    ["(a) Champaign, IL; 2025; 3 bedrooms", { loc: loc("city", "Champaign, IL"), year: 2025, beds: 3 }],
    ["(b) University of Michigan; $300,000 to $600,000; garage Yes; basement Unknown", { loc: loc("campus", "University of Michigan"), priceMin: 300000, priceMax: 600000, garage: "yes", basement: "unknown" }],
    ["(c) all locations; year built 1990 to 2010; living area 1,500 to 2,500; fireplace No", { builtMin: 1990, builtMax: 2010, sqftMin: 1500, sqftMax: 2500, fireplace: "no" }],
    ["(d) Davis, CA; 2026", { loc: loc("city", "Davis, CA"), year: 2026 }],
    ["(none) no filters", {}],
  ];
  console.log("\nExplore key numbers");
  for (const [label, patch] of cases) {
    const s = C.summary(ds, C.filterRows(ds, Object.assign(C.defaultFilters(), patch)));
    console.log(label);
    console.log("    sales " + s.sales + " | median price " + s.medianPrice + " | mean price " + s.meanPrice +
      " | median days on market " + s.medianDom + " (on " + s.domSales + " sales with both dates)" +
      " | median living area " + s.medianSqft + " (on " + s.sqftSales + " sales with a living area)" +
      " | median miles to campus " + s.medianMiles +
      " | median price per sq ft " + s.medianPpsf + " (on " + s.ppsfSales + " sales with a living area above 0)");
  }
}

console.log("");
for (const q of Object.keys(perQuestion)) {
  console.log(q.padEnd(6) + String(perQuestion[q].pass).padStart(5) + " passed" + String(perQuestion[q].fail).padStart(5) + " failed");
}
console.log("TOTAL " + String(passed).padStart(5) + " passed" + String(failed).padStart(5) + " failed");
if (process.argv.includes("--write")) {
  const out = { made_by: "scripts/check_answers.js --write", comparisons: passed + failed, passed: passed, failed: failed, by_group: perQuestion };
  fs.writeFileSync(path.join(root, "site_data", "check.json"), JSON.stringify(out, null, 1) + "\n");
  console.log("Wrote site_data/check.json");
}
process.exit(failed ? 1 : 0);
