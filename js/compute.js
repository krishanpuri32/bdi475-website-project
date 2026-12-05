/* compute.js: every calculation behind Q1 to Q10.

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

  return {
    PRICE_MIN: PRICE_MIN, PRICE_MAX: PRICE_MAX,
    isValidPrice: isValidPrice, median: median, mean: mean, sum: sum, tied: tied,
    rankDescending: rankDescending, names: names, histogram: histogram,
    prepare: prepare, facts: facts,
    q1: q1, q2: q2, q3: q3, q4: q4, q5: q5, q6: q6, q7: q7, q8: q8, q9: q9, q10: q10
  };
});
