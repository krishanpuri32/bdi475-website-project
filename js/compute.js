/* compute.js: every calculation on the main page: Q1 to Q10, the Explore section and the Insights.

   No page code in this file (no document, no window access beyond exporting
   itself), so the same file runs in the browser and in the Node number check
   (scripts/check_answers.js).

   Rules, from the assignment page:
   - A valid price is a sale_price from 10,000 to 5,000,000, inclusive.
   - City = city and state together. Campus area = the university column.
   - Days on market = contract_date minus list_date in days, and only for rows
     with both dates. It is precomputed in site_data/sales.json as "dom" and is
     null when either date is blank. null is never treated as 0.
   - Year and month come from sale_date.
   - Median unless a question asks for the mean. The median of an even count is
     the average of the two middle values.
   - Rows are never de-duplicated.
   - Ties are reported in full, and tested on unrounded values.
*/
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Compute = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var PRICE_MIN = 10000;
  var PRICE_MAX = 5000000;
  var HIST_BIN_MILES = 0.5;

  // ---------- small helpers ----------

  function isValidPrice(p) {
    return p !== null && p >= PRICE_MIN && p <= PRICE_MAX;
  }

  function sum(values) {
    var s = 0;
    for (var i = 0; i < values.length; i++) s += values[i];
    return s;
  }

  function mean(values) {
    return values.length ? sum(values) / values.length : null;
  }

  function median(values) {
    var n = values.length;
    if (!n) return null;
    var a = Float64Array.from(values).sort();
    return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2;
  }

  /* Every item whose value equals the largest ("max") or smallest ("min") value.
     Items with a null value are ignored. Compared on unrounded values. */
  function tied(items, key, how) {
    var best = null;
    items.forEach(function (it) {
      var v = it[key];
      if (v === null) return;
      if (best === null || (how === "max" ? v > best : v < best)) best = v;
    });
    return best === null ? [] : items.filter(function (it) { return it[key] === best; });
  }

  /* Rank 1 = highest value. Equal values share the lower rank number. */
  function rankDescending(values) {
    return values.map(function (v) {
      var higher = 0;
      for (var i = 0; i < values.length; i++) if (values[i] > v) higher++;
      return higher + 1;
    });
  }

  function byName(a, b) { return a.name < b.name ? -1 : a.name > b.name ? 1 : 0; }

  // ---------- data set ----------

  /* Wraps the parsed site_data/sales.json. */
  function prepare(json) {
    var c = json.columns;
    var n = c.id.length;
    var valid = new Uint8Array(n);
    var nValid = 0, below = 0, above = 0;
    for (var i = 0; i < n; i++) {
      if (isValidPrice(c.price[i])) { valid[i] = 1; nValid++; }
      else if (c.price[i] < PRICE_MIN) below++;
      else above++;
    }
    return {
      n: n, col: c, valid: valid,
      cities: json.cities, campusAreas: json.campus_areas,
      cityPoints: json.city_points, campusPoints: json.campus_points,
      meta: json.meta,
      counts: { all: n, validPrice: nValid, below: below, above: above }
    };
  }

  /* Splits the rows that pass keep(i) into one list of row numbers per group code. */
  function groupRows(ds, codeColumn, groupCount, keep) {
    var groups = [];
    for (var g = 0; g < groupCount; g++) groups.push([]);
    for (var i = 0; i < ds.n; i++) if (keep(i)) groups[codeColumn[i]].push(i);
    return groups;
  }

  function pick(column, rowNumbers) {
    return rowNumbers.map(function (i) { return column[i]; });
  }

  function isoDate(ds, i) {
    var c = ds.col;
    if (c.year[i] === null) return null;
    return c.year[i] + "-" + String(c.month[i]).padStart(2, "0") + "-" + String(c.day[i]).padStart(2, "0");
  }

  function names(items) { return items.map(function (it) { return it.name; }); }

  // ---------- facts for the intro and the controls ----------

  function facts(ds) {
    var c = ds.col;
    var first = null, last = null, years = {}, beds = {}, noSaleDate = 0;
    var milesMax = 0;
    for (var i = 0; i < ds.n; i++) {
      var d = isoDate(ds, i);
      if (d === null) noSaleDate++;
      else {
        if (first === null || d < first) first = d;
        if (last === null || d > last) last = d;
        years[c.year[i]] = (years[c.year[i]] || 0) + 1;
      }
      if (c.beds[i] !== null) beds[c.beds[i]] = (beds[c.beds[i]] || 0) + 1;
      if (c.miles[i] > milesMax) milesMax = c.miles[i];
    }
    var num = function (a, b) { return a - b; };
    return {
      rows: ds.counts,
      cities: ds.cities.length,
      campusAreas: ds.campusAreas.length,
      firstSaleDate: first, lastSaleDate: last, noSaleDate: noSaleDate,
      years: Object.keys(years).map(Number).sort(num),
      salesByYear: years,
      bedValues: Object.keys(beds).map(Number).sort(num),
      salesByBeds: beds,
      milesMax: milesMax,
      priceMin: PRICE_MIN, priceMax: PRICE_MAX
    };
  }

  // ---------- Q1 ----------
  // Which city has the highest median sale price? Valid prices.
  function q1(ds) {
    var c = ds.col;
    var groups = groupRows(ds, c.city, ds.cities.length, function (i) { return ds.valid[i]; });
    var table = groups.map(function (rows, g) {
      return { name: ds.cities[g], median: median(pick(c.price, rows)), sales: rows.length };
    }).sort(function (a, b) { return b.median - a.median || byName(a, b); });
    return { answer: tied(table, "median", "max"), lowest: tied(table, "median", "min"),
             table: table, rowsUsed: ds.counts.validPrice };
  }

  // ---------- Q2 ----------
  // All rows. Which city's mean is furthest above its median, as a percent of the median?
  function q2(ds) {
    var c = ds.col;
    var groups = groupRows(ds, c.city, ds.cities.length, function () { return true; });
    var table = groups.map(function (rows, g) {
      var prices = pick(c.price, rows);
      var m = mean(prices), md = median(prices);
      return { name: ds.cities[g], code: g, mean: m, median: md, sales: rows.length,
               max: Math.max.apply(null, prices), gapPct: (m - md) / md * 100 };
    }).sort(function (a, b) { return b.gapPct - a.gapPct || byName(a, b); });
    var answer = tied(table, "gapPct", "max");

    // What causes the gap: the largest sales in each answer city, and what the mean
    // and the gap would be with the single largest sale left out.
    var causes = answer.map(function (row) {
      var rows = groups[row.code].slice().sort(function (i, j) { return c.price[j] - c.price[i]; });
      var largest = rows.slice(0, 5).map(function (i) {
        return { id: c.id[i], price: c.price[i], date: isoDate(ds, i) };
      });
      var rest = pick(c.price, rows.slice(1));
      var meanRest = mean(rest), medianRest = median(rest);
      return { name: row.name, largest: largest,
               meanWithoutLargest: meanRest, medianWithoutLargest: medianRest,
               gapPctWithoutLargest: (meanRest - medianRest) / medianRest * 100 };
    });
    return { answer: answer, causes: causes, table: table, rowsUsed: ds.n };
  }

  // ---------- Q3 ----------
  // Rank cities by mean price with all rows, then with valid prices only. Who moves?
  function q3(ds) {
    var c = ds.col;
    var all = groupRows(ds, c.city, ds.cities.length, function () { return true; });
    var val = groupRows(ds, c.city, ds.cities.length, function (i) { return ds.valid[i]; });
    var meanAll = all.map(function (rows) { return mean(pick(c.price, rows)); });
    var meanValid = val.map(function (rows) { return mean(pick(c.price, rows)); });
    var rankAll = rankDescending(meanAll), rankValid = rankDescending(meanValid);
    var table = ds.cities.map(function (name, g) {
      return { name: name, meanAll: meanAll[g], meanValid: meanValid[g],
               salesAll: all[g].length, salesValid: val[g].length,
               rankAll: rankAll[g], rankValid: rankValid[g],
               // positive = moves up (to a better rank) when only valid prices are used
               moved: rankAll[g] - rankValid[g] };
    }).sort(function (a, b) { return a.rankAll - b.rankAll || byName(a, b); });
    return { changed: table.filter(function (r) { return r.moved !== 0; }), table: table };
  }

  // ---------- Q4 ----------
  // Percent change in median sale price from 2024 to 2025, by campus area. Valid prices.
  function q4(ds) {
    var c = ds.col, nG = ds.campusAreas.length;
    var g24 = groupRows(ds, c.campus, nG, function (i) { return ds.valid[i] && c.year[i] === 2024; });
    var g25 = groupRows(ds, c.campus, nG, function (i) { return ds.valid[i] && c.year[i] === 2025; });
    var table = ds.campusAreas.map(function (name, g) {
      var a = median(pick(c.price, g24[g])), b = median(pick(c.price, g25[g]));
      return { name: name, median2024: a, median2025: b, sales2024: g24[g].length, sales2025: g25[g].length,
               pctChange: a === null || b === null ? null : (b - a) / a * 100 };
    }).sort(function (a, b) { return b.pctChange - a.pctChange || byName(a, b); });
    return { largestIncrease: tied(table.filter(function (r) { return r.pctChange > 0; }), "pctChange", "max"),
             decreases: table.filter(function (r) { return r.pctChange !== null && r.pctChange < 0; }),
             table: table };
  }

  // ---------- Q5 ----------
  // Median days on market by campus area. Valid prices, both dates present.
  function q5(ds) {
    var c = ds.col;
    var groups = groupRows(ds, c.campus, ds.campusAreas.length,
      function (i) { return ds.valid[i] && c.dom[i] !== null; });
    var rowsUsed = 0;
    var table = groups.map(function (rows, g) {
      rowsUsed += rows.length;
      return { name: ds.campusAreas[g], median: median(pick(c.dom, rows)), sales: rows.length };
    }).sort(function (a, b) { return b.median - a.median || byName(a, b); });
    return { slowest: tied(table, "median", "max"), fastest: tied(table, "median", "min"),
             table: table, rowsUsed: rowsUsed };
  }

  // ---------- Q6 ----------
  // Total annual tax as a percent of total sale price, by campus area.
  // Rows: valid price, and a tax amount above 0 and below 10% of the sale price.
  function q6(ds) {
    var c = ds.col;
    var groups = groupRows(ds, c.campus, ds.campusAreas.length, function (i) {
      return ds.valid[i] && c.tax[i] !== null && c.tax[i] > 0 && c.tax[i] < 0.10 * c.price[i];
    });
    var rowsUsed = 0;
    var table = groups.map(function (rows, g) {
      rowsUsed += rows.length;
      var tax = sum(pick(c.tax, rows)), price = sum(pick(c.price, rows));
      return { name: ds.campusAreas[g], tax: tax, price: price, sales: rows.length,
               taxPct: rows.length ? tax / price * 100 : null };
    }).sort(function (a, b) { return b.taxPct - a.taxPct || byName(a, b); });
    return { highest: tied(table, "taxPct", "max"), lowest: tied(table, "taxPct", "min"),
             table: table, rowsUsed: rowsUsed };
  }

  // Sorts a per-city table from lowest to highest median, cities with no sales last.
  function lowestFirst(a, b) {
    if (a.median === null || b.median === null) {
      return (a.median === null) - (b.median === null) || byName(a, b);
    }
    return a.median - b.median || byName(a, b);
  }

  // ---------- Q7 ----------
  // For exactly this many bedrooms, which city has the lowest median sale price? Valid prices.
  // A city with no such sale has median null and is left out of "lowest".
  function q7(ds, beds) {
    var c = ds.col;
    var groups = groupRows(ds, c.city, ds.cities.length,
      function (i) { return ds.valid[i] && c.beds[i] === beds; });
    var total = 0;
    var table = groups.map(function (rows, g) {
      total += rows.length;
      return { name: ds.cities[g], median: median(pick(c.price, rows)), sales: rows.length };
    }).sort(lowestFirst);
    return { beds: beds, answer: tied(table, "median", "min"), table: table, sales: total,
             citiesWithSales: table.filter(function (r) { return r.sales > 0; }).length };
  }

  // ---------- Q8 ----------
  // For a price range (ends included), which city has the shortest median days on market?
  // The range is cut to the valid price range here, whatever was typed. A blank end (null)
  // means "no limit on that side". Rows need a valid price and both dates.
  function q8(ds, minPrice, maxPrice) {
    var c = ds.col;
    var lo = minPrice === null ? PRICE_MIN : Math.max(minPrice, PRICE_MIN);
    var hi = maxPrice === null ? PRICE_MAX : Math.min(maxPrice, PRICE_MAX);
    var groups = groupRows(ds, c.city, ds.cities.length, function (i) {
      return ds.valid[i] && c.price[i] >= lo && c.price[i] <= hi && c.dom[i] !== null;
    });
    var total = 0;
    var table = groups.map(function (rows, g) {
      total += rows.length;
      return { name: ds.cities[g], median: median(pick(c.dom, rows)), sales: rows.length };
    }).sort(lowestFirst);
    return { min: minPrice, max: maxPrice, usedMin: lo, usedMax: hi,
             minRaised: minPrice !== null && minPrice < PRICE_MIN,
             maxLowered: maxPrice !== null && maxPrice > PRICE_MAX,
             emptyRange: lo > hi,
             answer: tied(table, "median", "min"), table: table, sales: total,
             citiesWithSales: table.filter(function (r) { return r.sales > 0; }).length };
  }

  // ---------- Q9 ----------
  // Sales recorded in each month of one year in one city. All rows with a sale date.
  function q9(ds, cityCode, year) {
    var c = ds.col, counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], total = 0;
    for (var i = 0; i < ds.n; i++) {
      if (c.city[i] === cityCode && c.year[i] === year) { counts[c.month[i] - 1]++; total++; }
    }
    var most = Math.max.apply(null, counts), busiest = [];
    if (total) counts.forEach(function (n, m) { if (n === most) busiest.push(m + 1); });
    return { city: ds.cities[cityCode], year: year, counts: counts, total: total,
             busiestMonths: busiest, busiestCount: total ? most : null };
  }

  // ---------- Q10 ----------
  // For one campus area, a maximum budget (included) and a minimum number of bedrooms:
  // median miles to campus and the number of sales. Valid prices, so a budget above
  // 5,000,000 changes nothing. A blank budget or bedroom minimum (null) means no limit.
  function q10(ds, campusCode, budget, minBeds) {
    var c = ds.col;
    var cap = budget === null ? PRICE_MAX : Math.min(budget, PRICE_MAX);
    var bedsFrom = minBeds === null ? -Infinity : minBeds;
    var miles = [];
    for (var i = 0; i < ds.n; i++) {
      if (ds.valid[i] && c.campus[i] === campusCode && c.price[i] <= cap && c.beds[i] !== null &&
          c.beds[i] >= bedsFrom) miles.push(c.miles[i]);
    }
    return { campusArea: ds.campusAreas[campusCode], budget: budget, minBeds: minBeds,
             usedBudget: cap, budgetLowered: budget !== null && budget > PRICE_MAX,
             sales: miles.length, medianMiles: median(miles),
             bins: histogram(miles, HIST_BIN_MILES), binWidth: HIST_BIN_MILES };
  }

  /* Counts values in bins [from, to). Distances have one decimal, so they are
     turned into tenths of a mile first to keep bin edges exact. */
  function histogram(values, width) {
    if (!values.length) return [];
    var tenthsPerBin = Math.round(width * 10), counts = [], top = 0;
    values.forEach(function (v) {
      var b = Math.floor(Math.round(v * 10) / tenthsPerBin);
      counts[b] = (counts[b] || 0) + 1;
      if (b > top) top = b;
    });
    var bins = [];
    for (var b = 0; b <= top; b++) {
      bins.push({ from: b * tenthsPerBin / 10, to: (b + 1) * tenthsPerBin / 10, count: counts[b] || 0 });
    }
    return bins;
  }


  // ====================================================================
  // Explore section: one filter object and one function that returns the
  // matching row numbers. Key numbers, charts, map, comparison and table
  // all read from it. Q1 to Q10 above never use it.
  // ====================================================================

  var FEATURES = ["garage", "basement", "fireplace"];
  // [column, name of the minimum setting, name of the maximum setting]
  var RANGES = [["sqft", "sqftMin", "sqftMax"], ["built", "builtMin", "builtMax"], ["miles", "milesMin", "milesMax"]];
  var BEDS_OR_MORE = 7;            // the bedrooms choice "7 or more"
  var PRICE_BIN = 50000;           // width of a bar in the price histogram
  var PRICE_BIN_TOP = 1500000;     // the last bar collects every price from here up

  /* The filter object with nothing chosen.
     loc: null, or { type: "city" | "campus", code: number }
     year: null or a year. beds: null, 1 to 6 (exactly), or 7 (7 or more).
     priceMin, priceMax and the three ranges: null means no limit on that side.
     garage, basement, fireplace: "any", "yes", "no" or "unknown". */
  function defaultFilters() {
    return { loc: null, year: null, beds: null, priceMin: null, priceMax: null,
             sqftMin: null, sqftMax: null, builtMin: null, builtMax: null, milesMin: null, milesMax: null,
             garage: "any", basement: "any", fireplace: "any" };
  }

  /* Row numbers that match the filters. Always valid prices only.
     - Price ends are included and cut to the valid range, as in Q8.
     - A range with no limit on either side keeps rows where the value is blank.
       Once it has a limit, rows with a blank value are left out.
     - A feature set to "unknown" keeps only rows where it is blank. A blank is never "no".
     - A year keeps only rows with a sale date in that year.
     ignore: { loc: true } and the like, to leave one setting out (used for the map,
     the comparison and the counts beside each feature choice). */
  function filterRows(ds, f, ignore) {
    ignore = ignore || {};
    var c = ds.col, out = [];
    var lo = f.priceMin === null ? PRICE_MIN : Math.max(f.priceMin, PRICE_MIN);
    var hi = f.priceMax === null ? PRICE_MAX : Math.min(f.priceMax, PRICE_MAX);
    var locCol = f.loc && !ignore.loc ? (f.loc.type === "city" ? c.city : c.campus) : null;
    var locCode = f.loc ? f.loc.code : null;
    var year = ignore.year ? null : f.year, beds = ignore.beds ? null : f.beds;
    var ranges = RANGES.filter(function (r) { return !ignore[r[0]] && (f[r[1]] !== null || f[r[2]] !== null); })
      .map(function (r) { return { col: c[r[0]], min: f[r[1]] === null ? -Infinity : f[r[1]], max: f[r[2]] === null ? Infinity : f[r[2]] }; });
    var feats = FEATURES.filter(function (k) { return !ignore[k] && f[k] !== "any"; })
      .map(function (k) { return { col: c[k], want: f[k] === "yes" ? 1 : f[k] === "no" ? 0 : null }; });
    rows: for (var i = 0; i < ds.n; i++) {
      if (!ds.valid[i]) continue;
      var p = c.price[i];
      if (p < lo || p > hi) continue;
      if (locCol && locCol[i] !== locCode) continue;
      if (year !== null && c.year[i] !== year) continue;
      if (beds !== null && (beds >= BEDS_OR_MORE ? !(c.beds[i] >= BEDS_OR_MORE) : c.beds[i] !== beds)) continue;
      for (var r = 0; r < ranges.length; r++) {
        var v = ranges[r].col[i];
        if (v === null || v < ranges[r].min || v > ranges[r].max) continue rows;
      }
      for (var k = 0; k < feats.length; k++) if (feats[k].col[i] !== feats[k].want) continue rows;
      out.push(i);
    }
    return out;
  }

  function present(column, rowNumbers) {
    var out = [];
    for (var j = 0; j < rowNumbers.length; j++) { var v = column[rowNumbers[j]]; if (v !== null) out.push(v); }
    return out;
  }

  /* Key numbers for a list of rows. Each median uses the rows that have that value:
     - days on market: rows with both dates
     - living area: rows where it is not blank
     - price per square foot: rows with a living area above 0
     The "...Sales" fields say how many rows each one used. Every value is null when no row has it. */
  function summary(ds, rowNumbers) {
    var c = ds.col;
    var prices = pick(c.price, rowNumbers), dom = present(c.dom, rowNumbers), sqft = present(c.sqft, rowNumbers);
    var ppsf = [];
    for (var j = 0; j < rowNumbers.length; j++) {
      var i = rowNumbers[j];
      if (c.sqft[i] !== null && c.sqft[i] > 0) ppsf.push(c.price[i] / c.sqft[i]);
    }
    return { sales: rowNumbers.length, medianPrice: median(prices), meanPrice: mean(prices),
             medianDom: median(dom), domSales: dom.length,
             medianSqft: median(sqft), sqftSales: sqft.length,
             medianMiles: median(pick(c.miles, rowNumbers)),
             medianPpsf: median(ppsf), ppsfSales: ppsf.length };
  }

  /* Median sale price and number of sales for every month from the first sale in the
     data to the last. A month with no matching sale has median null and sales 0. */
  function monthly(ds, rowNumbers) {
    var c = ds.col, i, j;
    if (!ds.monthSpan) {
      var first = Infinity, last = -Infinity;
      for (i = 0; i < ds.n; i++) {
        if (c.year[i] === null) continue;
        var m = c.year[i] * 12 + c.month[i] - 1;
        if (m < first) first = m;
        if (m > last) last = m;
      }
      ds.monthSpan = [first, last];
    }
    var start = ds.monthSpan[0], buckets = [];
    for (j = start; j <= ds.monthSpan[1]; j++) buckets.push([]);
    for (j = 0; j < rowNumbers.length; j++) {
      i = rowNumbers[j];
      if (c.year[i] !== null) buckets[c.year[i] * 12 + c.month[i] - 1 - start].push(c.price[i]);
    }
    return buckets.map(function (prices, k) {
      return { year: Math.floor((start + k) / 12), month: (start + k) % 12 + 1, median: median(prices), sales: prices.length };
    });
  }

  /* Counts of sale prices in bars PRICE_BIN wide. The last bar (to: null) holds every price from PRICE_BIN_TOP up. */
  function priceHistogram(ds, rowNumbers) {
    var c = ds.col, n = PRICE_BIN_TOP / PRICE_BIN, bins = [];
    for (var b = 0; b <= n; b++) bins.push({ from: b * PRICE_BIN, to: b < n ? (b + 1) * PRICE_BIN : null, count: 0 });
    rowNumbers.forEach(function (i) { bins[Math.min(Math.floor(c.price[i] / PRICE_BIN), n)].count++; });
    return bins;
  }

  // Which campus areas each city's rows fall in, and which cities each campus area holds (all rows).
  function partners(ds) {
    if (ds.partners) return ds.partners;
    var c = ds.col, cityCampus = ds.cities.map(function () { return {}; }), campusCity = ds.campusAreas.map(function () { return {}; });
    for (var i = 0; i < ds.n; i++) { cityCampus[c.city[i]][c.campus[i]] = 1; campusCity[c.campus[i]][c.city[i]] = 1; }
    var list = function (sets, labels) {
      return sets.map(function (set) { return Object.keys(set).map(function (k) { return labels[k]; }).sort(); });
    };
    ds.partners = { city: list(cityCampus, ds.campusAreas), campus: list(campusCity, ds.cities) };
    return ds.partners;
  }

  /* One summary per city (type "city") or per campus area (type "campus") for a list of rows.
     "partner" is the campus area a city is in, or the cities in a campus area. */
  function groupTable(ds, rowNumbers, type) {
    var labels = type === "city" ? ds.cities : ds.campusAreas, codes = type === "city" ? ds.col.city : ds.col.campus;
    var groups = labels.map(function () { return []; });
    rowNumbers.forEach(function (i) { groups[codes[i]].push(i); });
    var partner = partners(ds)[type];
    return groups.map(function (rows, g) {
      var s = summary(ds, rows);
      s.name = labels[g]; s.code = g; s.type = type; s.partner = partner[g].join("; ");
      return s;
    });
  }

  // Sales per city or campus area under every filter except the location (for the map).
  function locationCounts(ds, f, type) {
    var codes = type === "city" ? ds.col.city : ds.col.campus;
    var counts = (type === "city" ? ds.cities : ds.campusAreas).map(function () { return 0; });
    filterRows(ds, f, { loc: true }).forEach(function (i) { counts[codes[i]]++; });
    return counts;
  }

  // For each home feature: how many sales each choice would give, with the other filters as they are.
  function featureCounts(ds, f) {
    var out = {};
    FEATURES.forEach(function (k) {
      var ignore = {}; ignore[k] = true;
      var rows = filterRows(ds, f, ignore), col = ds.col[k], n = { any: rows.length, yes: 0, no: 0, unknown: 0 };
      rows.forEach(function (i) { n[col[i] === 1 ? "yes" : col[i] === 0 ? "no" : "unknown"]++; });
      out[k] = n;
    });
    return out;
  }

  // Among sales with a valid price: the smallest and largest value and the number of blanks in each column a filter uses.
  function exploreFacts(ds) {
    if (ds.exploreFacts) return ds.exploreFacts;
    var out = {};
    ["sqft", "built", "miles", "garage", "basement", "fireplace"].forEach(function (k) {
      var col = ds.col[k], lo = Infinity, hi = -Infinity, blank = 0;
      for (var i = 0; i < ds.n; i++) {
        if (!ds.valid[i]) continue;
        if (col[i] === null) { blank++; continue; }
        if (col[i] < lo) lo = col[i];
        if (col[i] > hi) hi = col[i];
      }
      out[k] = { min: lo, max: hi, blank: blank };
    });
    ds.exploreFacts = out;
    return out;
  }

  // Two places side by side under the same filters. The location filter itself is replaced by each place.
  function compare(ds, f, a, b) {
    return [a, b].map(function (loc) {
      var g = Object.assign({}, f, { loc: loc });
      var rows = filterRows(ds, g);
      var s = summary(ds, rows);
      s.name = (loc.type === "city" ? ds.cities : ds.campusAreas)[loc.code];
      s.monthly = monthly(ds, rows);
      return s;
    });
  }

  /* Insights P1: what the price rule changes. For every city, the mean and median
     with all rows and with valid prices only, and how many rows the rule removes. */
  function priceRuleEffect(ds) {
    var c = ds.col;
    var all = groupRows(ds, c.city, ds.cities.length, function () { return true; });
    var table = all.map(function (rows, g) {
      var prices = pick(c.price, rows);
      var kept = prices.filter(isValidPrice);
      var row = { name: ds.cities[g], salesAll: prices.length, salesValid: kept.length,
                  below: prices.filter(function (p) { return p < PRICE_MIN; }).length,
                  above: prices.filter(function (p) { return p > PRICE_MAX; }).length,
                  meanAll: mean(prices), meanValid: mean(kept), medianAll: median(prices), medianValid: median(kept) };
      row.removed = row.below + row.above;
      row.medianChange = row.medianValid - row.medianAll;
      row.medianChangeAbs = Math.abs(row.medianChange);
      row.medianChangePct = row.medianChange / row.medianAll * 100;
      row.meanChange = row.meanValid - row.meanAll;
      row.meanChangePct = row.meanChange / row.meanAll * 100;
      row.meanChangeAbsPct = Math.abs(row.meanChangePct);
      return row;
    });
    var allPrices = c.price, validPrices = allPrices.filter(isValidPrice);
    return { table: table,
             largestMedianChange: tied(table, "medianChangeAbs", "max"),
             largestMeanChange: tied(table, "meanChangeAbsPct", "max"),
             citiesWithRemovedRows: table.filter(function (r) { return r.removed > 0; }).length,
             citiesWithMedianChange: table.filter(function (r) { return r.medianChange !== 0; }).length,
             overall: { meanAll: mean(allPrices), meanValid: mean(validPrices),
                        medianAll: median(allPrices), medianValid: median(validPrices) } };
  }


  /* Counts quoted in the Data and methods section. */
  function methodsFacts(ds) {
    var c = ds.col, n = ds.n, i;
    var blanks = {};
    ["dom", "year", "sqft", "built", "baths", "tax", "basement", "fireplace", "garage"].forEach(function (k) {
      var all = 0, valid = 0;
      for (i = 0; i < n; i++) if (c[k][i] === null) { all++; if (ds.valid[i]) valid++; }
      blanks[k] = { all: all, valid: valid };
    });
    var zeroSqft = 0, ids = {};
    for (i = 0; i < n; i++) { if (c.sqft[i] === 0) zeroSqft++; ids[c.id[i]] = 1; }
    return { blanks: blanks, domAll: n - blanks.dom.all, domValid: ds.counts.validPrice - blanks.dom.valid,
             zeroSqft: zeroSqft, uniqueIds: Object.keys(ids).length };
  }

  /* City medians with a different price rule: every sale at or above `floor`, with no upper limit.
     The data description sheet's own city table uses a floor of 1,000, so a few of its medians
     differ from Q1. Returns each city's median under that rule beside its Q1 median. */
  function floorMedians(ds, floor) {
    var c = ds.col;
    var groups = groupRows(ds, c.city, ds.cities.length, function (i) { return c.price[i] >= floor; });
    var valid = groupRows(ds, c.city, ds.cities.length, function (i) { return ds.valid[i]; });
    return ds.cities.map(function (name, g) {
      var a = median(pick(c.price, groups[g])), b = median(pick(c.price, valid[g]));
      return { name: name, floorMedian: a, validMedian: b, differs: a !== b };
    });
  }

  return {
    PRICE_MIN: PRICE_MIN, PRICE_MAX: PRICE_MAX,
    isValidPrice: isValidPrice, median: median, mean: mean, sum: sum, tied: tied,
    rankDescending: rankDescending, names: names, histogram: histogram,
    prepare: prepare, facts: facts,
    q1: q1, q2: q2, q3: q3, q4: q4, q5: q5, q6: q6, q7: q7, q8: q8, q9: q9, q10: q10,
    FEATURES: FEATURES, BEDS_OR_MORE: BEDS_OR_MORE, PRICE_BIN: PRICE_BIN, PRICE_BIN_TOP: PRICE_BIN_TOP,
    defaultFilters: defaultFilters, filterRows: filterRows, summary: summary, monthly: monthly,
    priceHistogram: priceHistogram, groupTable: groupTable, locationCounts: locationCounts,
    featureCounts: featureCounts, exploreFacts: exploreFacts, compare: compare, priceRuleEffect: priceRuleEffect,
    methodsFacts: methodsFacts, floorMedians: floorMedians
  };
});
