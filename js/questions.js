/* questions.js: the Q1 to Q10 sections. Each one asks js/compute.js for its
   answer, writes the answer in words, draws the chart and fills the table. */
(function () {
  "use strict";
  var $ = App.$, fmt = App.fmt, esc = App.esc, strong = App.strong, hl = App.hl;

  var tipLine = function (label, value) { return "<br>" + esc(label) + ": <b>" + esc(value) + "</b>"; };
  var tipHead = function (name) { return "<b>" + esc(name) + "</b>"; };
  var has = function (rows, row) { return rows.some(function (x) { return x.name === row.name; }); };
  var placeWord = function (n) { return n === 1 ? "1 place" : n + " places"; };

  // ---------- Q1: highest median sale price by city ----------
  App.register(function () {
    var r = Compute.q1(App.ds), t = App.theme();
    var top = r.answer;
    var next = r.table.filter(function (x) { return !has(top, x); }).slice(0, 2);
    var withPrice = function (x) { return esc(x.name) + " (" + fmt.usd(x.median) + ")"; };
    $("q1-scope").textContent = "Uses the " + fmt.num(r.rowsUsed) + " sales with a valid price. Each city's median is shown.";
    $("q1-answer").innerHTML = "<p>" +
      hl(fmt.list(Compute.names(top))) + (top.length > 1 ? " tie for" : " has") + " the highest median sale price, " +
      strong(fmt.usd(top[0].median)) + (top.length === 1 ? ", across " + fmt.sales(top[0].sales) : "") + ". " +
      "Next " + (next.length > 1 ? "are " : "is ") + fmt.list(next.map(withPrice)) + ". " +
      "The lowest median is in " + fmt.list(r.lowest.map(withPrice)) + ".</p>";
    App.hbar("q1-chart", {
      axisName: "Median sale price", axisFormat: fmt.usdAxis, categoryName: "City",
      rows: r.table.map(function (x) {
        return { label: x.name, value: x.median, color: has(top, x) ? t.accent : t.bar, bold: has(top, x),
                 text: fmt.usd(x.median),
                 tip: tipHead(x.name) + tipLine("Median sale price", fmt.usd(x.median)) + tipLine("Sales", fmt.num(x.sales)) };
      })
    });
    App.table("q1-table", [
      { head: "City", cell: function (x) { return esc(x.name); } },
      { head: "Median sale price", cell: function (x) { return fmt.usd(x.median); } },
      { head: "Sales", cell: function (x) { return fmt.num(x.sales); } }
    ], r.table, function (x) { return has(top, x); });
  });

  // ---------- Q2: mean furthest above the median, all rows ----------
  App.register(function () {
    var r = Compute.q2(App.ds), t = App.theme(), rows = r.table, top = r.answer;
    var narrow = App.isNarrow("q2-chart");
    var next = rows.filter(function (x) { return !has(top, x); })[0];
    $("q2-scope").textContent = "Uses all " + fmt.num(r.rowsUsed) + " rows, with no price rule. Gap = (mean − median) ÷ median.";
    var html = "<p>" + hl(fmt.list(Compute.names(top))) + (top.length > 1 ? " have" : " has") +
      " the mean sale price furthest above the median: a mean of " + strong(fmt.usd0(top[0].mean)) +
      " against a median of " + strong(fmt.usd(top[0].median)) + ", a gap of " + strong(fmt.pct(top[0].gapPct)) +
      " of the median. Next is " + esc(next.name) + " at " + fmt.pct(next.gapPct) + ".</p>";
    r.causes.forEach(function (c) {
      var big = c.largest[0], second = c.largest[1];
      html += "<p><strong>What causes it.</strong> The largest sale recorded in " + esc(c.name) + " is " +
        strong(fmt.usd(big.price)) + ", dated " + fmt.date(big.date) + ". That is " +
        fmt.dec(Math.round(big.price / second.price * 10) / 10) + " times the city's second-largest sale (" + fmt.usd(second.price) +
        "). A single price that large pulls the mean up but barely moves the median. Without that one row, the mean would be " +
        fmt.usd0(c.meanWithoutLargest) + " and the gap " + fmt.pct(c.gapPctWithoutLargest) +
        (c.gapPctWithoutLargest < next.gapPct ? ", smaller than the " + fmt.pct(next.gapPct) + " gap in " + esc(next.name) : "") + ".</p>";
    });
    $("q2-answer").innerHTML = html;

    var tip = function (p) {
      var x = rows[p.dataIndex];
      return tipHead(x.name) + tipLine("Mean", fmt.usd0(x.mean)) + tipLine("Median", fmt.usd(x.median)) +
        tipLine("Gap", fmt.pctSigned(x.gapPct) + " of the median") + tipLine("Largest sale", fmt.usd(x.max)) +
        tipLine("Sales", fmt.num(x.sales));
    };
    App.draw("q2-chart", {
      grid: { left: 12, right: narrow ? 62 : 80, top: 34, bottom: 40, containLabel: true },
      legend: { top: 0, right: 0, data: ["Median", "Mean"], selectedMode: false, textStyle: { color: t.text },
                itemGap: 18 },
      tooltip: { trigger: "item", formatter: tip },
      xAxis: App.valueAxis("Sale price, all rows", fmt.usdAxis, {
        min: 0, splitNumber: narrow ? 3 : 5,
        axisLabel: { color: t.muted, formatter: fmt.usdAxis, hideOverlap: true, showMaxLabel: !narrow }
      }),
      yAxis: App.categoryAxis(rows.map(function (x) { return x.name; }), {
        inverse: true, name: "City", nameLocation: "start", nameGap: 10,
        nameTextStyle: { color: t.muted, fontSize: 12.5, align: "right" },
        axisLabel: { color: t.text, interval: 0, fontSize: narrow ? 11 : 12.5 }
      }),
      series: [
        { // the line joining each city's median and mean
          type: "custom", silent: true, z: 1, tooltip: { show: false }, encode: { x: [1, 2], y: 0 },
          data: rows.map(function (x, i) { return [i, x.median, x.mean]; }),
          renderItem: function (params, api) {
            var a = api.coord([api.value(1), api.value(0)]), b = api.coord([api.value(2), api.value(0)]);
            var isTop = has(top, rows[params.dataIndex]);
            return { type: "line", shape: { x1: a[0], y1: a[1], x2: b[0], y2: b[1] },
                     style: { stroke: isTop ? t.accent : t.bar, lineWidth: isTop ? 4 : 3 } };
          }
        },
        // Quiet marks for every city; the answer's two points are in the accent color.
        { type: "scatter", name: "Median", z: 2, symbolSize: 11, cursor: "default",
          itemStyle: { color: t.surface, borderColor: t.bar, borderWidth: 2.5 },
          data: rows.map(function (x, i) {
            return { value: [x.median, i], itemStyle: { borderColor: has(top, x) ? t.accent : t.bar } };
          }) },
        { type: "scatter", name: "Mean", z: 3, symbolSize: 12, cursor: "default",
          itemStyle: { color: t.bar },
          data: rows.map(function (x, i) {
            return { value: [x.mean, i], itemStyle: { color: has(top, x) ? t.accent : t.bar },
                     label: { position: x.mean >= x.median ? "right" : "left", fontWeight: has(top, x) ? 700 : 400,
                              color: has(top, x) ? t.accent : t.text } };
          }),
          label: { show: true, fontSize: narrow ? 11 : 12.5, distance: 7,
                   formatter: function (p) { return fmt.pctSigned(rows[p.dataIndex].gapPct); } } }
      ]
    }, rows.length * (narrow ? 26 : 28) + 90);
    App.table("q2-table", [
      { head: "City", cell: function (x) { return esc(x.name); } },
      { head: "Mean", cell: function (x) { return fmt.usd0(x.mean); } },
      { head: "Median", cell: function (x) { return fmt.usd(x.median); } },
      { head: "Gap", cell: function (x) { return fmt.pctSigned(x.gapPct); } },
      { head: "Largest sale", cell: function (x) { return fmt.usd(x.max); } },
      { head: "Sales", cell: function (x) { return fmt.num(x.sales); } }
    ], rows, function (x) { return has(top, x); });
  });

  // ---------- Q3: rank by mean price, all rows against valid prices ----------
  App.register(function () {
    var r = Compute.q3(App.ds), t = App.theme(), rows = r.table, n = rows.length;
    var narrow = App.isNarrow("q3-chart");
    var moveText = function (x) { return (x.moved > 0 ? "up " : "down ") + Math.abs(x.moved); };
    $("q3-scope").textContent = "Rank 1 is the highest mean sale price. Left: all rows. Right: valid prices only.";
    var html;
    if (!r.changed.length) html = "<p>" + strong("No city changes rank") + " when only valid prices are used.</p>";
    else {
      html = "<p>" + strong(fmt.num(r.changed.length) + (r.changed.length === 1 ? " city changes" : " cities change") + " rank") +
        " when only valid prices are used. The other " + (n - r.changed.length) + " keep the same rank.</p><ul>";
      r.changed.slice().sort(function (a, b) { return a.moved - b.moved || a.rankAll - b.rankAll; }).forEach(function (x) {
        html += "<li>" + hl(x.name) + " moves " + strong((x.moved > 0 ? "up " : "down ") + placeWord(Math.abs(x.moved))) +
          ", from rank " + x.rankAll + " to rank " + x.rankValid + ". Its mean is " + fmt.usd0(x.meanAll) +
          " with all rows and " + fmt.usd0(x.meanValid) + " with valid prices only.</li>";
      });
      html += "</ul>";
    }
    $("q3-answer").innerHTML = html;

    var series = rows.map(function (x) {
      // A city that moves up is green and one that moves down is red; its label says the same in words.
      var color = x.moved > 0 ? t.up : x.moved < 0 ? t.down : t.bar;
      var right = narrow ? String(x.rankValid) + (x.moved ? " (" + moveText(x) + ")" : "")
                         : x.rankValid + "  " + x.name + (x.moved ? " (" + moveText(x) + ")" : "");
      return {
        type: "line", name: x.name, z: x.moved ? 3 : 1, symbol: "circle", symbolSize: x.moved ? 9 : 6,
        lineStyle: { color: color, width: x.moved ? 3 : 1.5 }, itemStyle: { color: color },
        emphasis: { focus: "series" },
        label: { show: true, color: x.moved ? t.text : t.muted, fontWeight: x.moved ? 700 : 400, fontSize: narrow ? 10.5 : 12.5 },
        data: [
          { value: x.rankAll, label: { position: "left", formatter: x.name + "  " + x.rankAll } },
          { value: x.rankValid, label: { position: "right", formatter: right } }
        ]
      };
    });
    App.draw("q3-chart", {
      grid: { left: narrow ? 124 : 170, right: narrow ? 86 : 220, top: 34, bottom: 12 },
      tooltip: { trigger: "item", formatter: function (p) {
        var x = rows[p.seriesIndex];
        return tipHead(x.name) + tipLine("All rows", "rank " + x.rankAll + ", mean " + fmt.usd0(x.meanAll)) +
          tipLine("Valid prices only", "rank " + x.rankValid + ", mean " + fmt.usd0(x.meanValid)) +
          tipLine("Change", x.moved ? moveText(x) : "none");
      } },
      xAxis: App.categoryAxis(["All rows", "Valid prices only"], {
        position: "top", boundaryGap: false, axisLine: { show: false },
        axisLabel: { color: t.text, fontWeight: 700, interval: 0, fontSize: narrow ? 11.5 : 13 }
      }),
      yAxis: { type: "value", inverse: true, min: 1, max: n, show: false },
      series: series
    }, n * (narrow ? 24 : 26) + 60);
    App.table("q3-table", [
      { head: "City", cell: function (x) { return esc(x.name); } },
      { head: "Mean, all rows", cell: function (x) { return fmt.usd0(x.meanAll); } },
      { head: "Rank, all rows", cell: function (x) { return x.rankAll; } },
      { head: "Mean, valid prices", cell: function (x) { return fmt.usd0(x.meanValid); } },
      { head: "Rank, valid prices", cell: function (x) { return x.rankValid; } },
      { head: "Change", cell: function (x) { return x.moved ? moveText(x) : "none"; } }
    ], rows, function (x) { return x.moved !== 0; });
  });

  // ---------- Q4: percent change in median price, 2024 to 2025, by campus area ----------
  App.register(function () {
    var r = Compute.q4(App.ds), t = App.theme(), rows = r.table, up = r.largestIncrease, down = r.decreases;
    var detail = function (x) {
      return esc(x.name) + ", " + strong(fmt.pctSigned(x.pctChange)) + " (median " + fmt.usd(x.median2024) +
        " in 2024, " + fmt.usd(x.median2025) + " in 2025)";
    };
    var rose = rows.filter(function (x) { return x.pctChange > 0; }).length;
    $("q4-scope").textContent = "Uses sales with a valid price and a sale date in 2024 or 2025. " +
      "Change = (2025 median − 2024 median) ÷ 2024 median.";
    var html = "<p>" + (up.length
      ? "The largest increase was in " + hl(fmt.list(Compute.names(up))) + ": " + strong(fmt.pctSigned(up[0].pctChange)) +
        (up.length === 1 ? ", from a median of " + fmt.usd(up[0].median2024) + " in 2024 to " + fmt.usd(up[0].median2025) + " in 2025" : "") + "."
      : "No campus area had an increase.") + "</p>";
    html += down.length
      ? "<p>" + strong(fmt.num(down.length) + (down.length === 1 ? " campus area" : " campus areas")) + " had a decrease:</p><ul>" +
        down.map(function (x) { return "<li>" + detail(x) + "</li>"; }).join("") + "</ul>"
      : "<p>No campus area had a decrease.</p>";
    html += "<p>In all, the median rose in " + rose + " of the " + rows.length + " campus areas.</p>";
    $("q4-answer").innerHTML = html;
    App.hbar("q4-chart", {
      axisName: "Change in median sale price, 2024 to 2025", axisNameShort: "Change in median sale price", categoryName: "Campus area",
      axisFormat: function (v) { return fmt.pctSigned(v).replace(".00", ""); },
      rows: rows.map(function (x) {
        var isTop = has(up, x);
        return { label: App.shortName(x.name), value: x.pctChange, bold: isTop || x.pctChange < 0,
                 color: x.pctChange < 0 ? t.down : x.pctChange > 0 ? t.up : t.bar,
                 opacity: x.pctChange > 0 && !isTop ? 0.5 : 1,
                 text: fmt.pctSigned(x.pctChange),
                 tip: tipHead(x.name) + tipLine("Change", fmt.pctSigned(x.pctChange)) +
                   tipLine("2024 median", fmt.usd(x.median2024) + " (" + fmt.sales(x.sales2024) + ")") +
                   tipLine("2025 median", fmt.usd(x.median2025) + " (" + fmt.sales(x.sales2025) + ")") };
      })
    });
    App.table("q4-table", [
      { head: "Campus area", cell: function (x) { return esc(x.name); } },
      { head: "2024 median", cell: function (x) { return fmt.usd(x.median2024); } },
      { head: "2024 sales", cell: function (x) { return fmt.num(x.sales2024); } },
      { head: "2025 median", cell: function (x) { return fmt.usd(x.median2025); } },
      { head: "2025 sales", cell: function (x) { return fmt.num(x.sales2025); } },
      { head: "Change", cell: function (x) { return fmt.pctSigned(x.pctChange); } }
    ], rows, function (x) { return has(up, x) || x.pctChange < 0; });
  });

  // Words for one or several tied names: "X, at 27 days" or "a four-way tie at 7 days: A, B, C and D".
  function tiedText(rows, value, mark) {
    var listed = (mark || hl)(fmt.list(Compute.names(rows)));
    return rows.length === 1 ? listed + ", at " + strong(value) : "a " + fmt.wayTie(rows.length) + " at " + strong(value) + ": " + listed;
  }

  // ---------- Q5: median days on market by campus area ----------
  App.register(function () {
    var r = Compute.q5(App.ds), t = App.theme(), rows = r.table;
    $("q5-scope").textContent = "Uses the " + fmt.num(r.rowsUsed) + " sales with a valid price and both a list date and a contract date. " +
      "Days on market = contract date − list date. A blank date is left out, not counted as zero.";
    $("q5-answer").innerHTML =
      "<p>The slowest campus area (highest median days on market) is " + tiedText(r.slowest, fmt.days(r.slowest[0].median)) + ".</p>" +
      "<p>The fastest (lowest median) is " + tiedText(r.fastest, fmt.days(r.fastest[0].median), App.hl2) + ".</p>";
    App.hbar("q5-chart", {
      lollipop: true, axisName: "Median days on market", axisFormat: fmt.dec, categoryName: "Campus area",
      rows: rows.map(function (x) {
        var slow = has(r.slowest, x), fast = has(r.fastest, x);
        return { label: App.shortName(x.name), value: x.median, bold: slow || fast,
                 color: slow ? t.accent : fast ? t.accent2 : t.bar,
                 text: fmt.days(x.median) + (slow ? " (slowest)" : fast ? " (fastest)" : ""), textShort: fmt.days(x.median),
                 tip: tipHead(x.name) + tipLine("Median days on market", fmt.dec(x.median)) + tipLine("Sales used", fmt.num(x.sales)) };
      })
    });
    App.table("q5-table", [
      { head: "Campus area", cell: function (x) { return esc(x.name); } },
      { head: "Median days on market", cell: function (x) { return fmt.dec(x.median); } },
      { head: "Sales used", cell: function (x) { return fmt.num(x.sales); } }
    ], rows, function (x) { return has(r.slowest, x) || has(r.fastest, x); });
  });

  // ---------- Q6: total tax as a percent of total sale price, by campus area ----------
  App.register(function () {
    var r = Compute.q6(App.ds), t = App.theme(), rows = r.table;
    $("q6-scope").textContent = "Uses the " + fmt.num(r.rowsUsed) + " sales with a valid price and an annual tax amount above $0 and below 10% of the sale price. " +
      "Tax burden = total annual tax ÷ total sale price.";
    $("q6-answer").innerHTML =
      "<p>The highest tax burden is in " + tiedText(r.highest, fmt.pct(r.highest[0].taxPct)) + " of the sale price.</p>" +
      "<p>The lowest is in " + tiedText(r.lowest, fmt.pct(r.lowest[0].taxPct), App.hl2) + ".</p>";
    App.hbar("q6-chart", {
      axisName: "Total annual property tax as a percent of total sale price", axisNameShort: "Tax as a percent of sale price",
      categoryName: "Campus area",
      axisFormat: function (v) { return fmt.dec(v) + "%"; },
      rows: rows.map(function (x) {
        var high = has(r.highest, x), low = has(r.lowest, x);
        return { label: App.shortName(x.name), value: x.taxPct, bold: high || low,
                 color: high ? t.accent : low ? t.accent2 : t.bar,
                 text: fmt.pct(x.taxPct) + (high ? " (highest)" : low ? " (lowest)" : ""), textShort: fmt.pct(x.taxPct),
                 tip: tipHead(x.name) + tipLine("Tax as a percent of price", fmt.pct(x.taxPct)) +
                   tipLine("Total annual tax", fmt.usd0(x.tax)) + tipLine("Total sale price", fmt.usd0(x.price)) +
                   tipLine("Sales used", fmt.num(x.sales)) };
      })
    });
    App.table("q6-table", [
      { head: "Campus area", cell: function (x) { return esc(x.name); } },
      { head: "Tax as a percent of price", cell: function (x) { return fmt.pct(x.taxPct); } },
      { head: "Total annual tax", cell: function (x) { return fmt.usd0(x.tax); } },
      { head: "Total sale price", cell: function (x) { return fmt.usd0(x.price); } },
      { head: "Sales used", cell: function (x) { return fmt.num(x.sales); } }
    ], rows, function (x) { return has(r.highest, x) || has(r.lowest, x); });
  });

  // Redraws one question when any of its controls changes.
  function onChange(ids, render) {
    var changed = function () { render(); App.stateChanged(); };
    ids.forEach(function (id) {
      $(id).addEventListener("input", changed);
      $(id).addEventListener("change", changed);
    });
  }
  var cityCount = function (r) {
    var none = r.table.filter(function (x) { return x.sales === 0; });
    if (!none.length) return "All " + r.table.length + " cities have at least one such sale.";
    return r.citiesWithSales + " of the " + r.table.length + " cities have such a sale. " +
      fmt.list(Compute.names(none).map(esc)) + (none.length === 1 ? " has" : " have") + " none, so " +
      (none.length === 1 ? "it has" : "they have") + " no median and " + (none.length === 1 ? "is" : "are") + " left out of the comparison.";
  };

  // ---------- Q7: lowest median sale price for an exact number of bedrooms ----------
  function renderQ7() {
    var t = App.theme(), f = App.facts, beds = App.readNumber("q7-beds");
    $("q7-beds").max = f.bedValues[f.bedValues.length - 1];
    $("q7-scope").textContent = "Uses sales with a valid price and exactly the chosen number of bedrooms. " +
      "Homes in the data have from " + f.bedValues[0] + " to " + f.bedValues[f.bedValues.length - 1] + " bedrooms.";
    if (beds === null || Math.floor(beds) !== beds) {
      var ask = "Enter a whole number of bedrooms to see the answer.";
      $("q7-answer").innerHTML = "<p>" + ask + "</p>";
      $("q7-title").textContent = "Median sale price by city";
      App.draw("q7-chart", null, null, ask);
      $("q7-table").innerHTML = "";
      return;
    }
    var r = Compute.q7(App.ds, beds), top = r.answer;
    var bedWord = beds === 1 ? "1 bedroom" : fmt.num(beds) + " bedrooms";
    $("q7-title").textContent = "Median sale price by city, homes with exactly " + bedWord;
    if (!r.sales) {
      var none = "No sales with a valid price have exactly " + bedWord + ", so no city has a median to compare.";
      $("q7-answer").innerHTML = "<p>" + esc(none) + "</p>";
      App.draw("q7-chart", null, null, none);
      $("q7-table").innerHTML = "";
      return;
    }
    $("q7-answer").innerHTML =
      "<p>For homes with exactly " + strong(bedWord) + ", the lowest median sale price is " +
      (top.length === 1
        ? "in " + hl(top[0].name) + ": " + strong(fmt.usd(top[0].median)) + " across " + fmt.sales(top[0].sales)
        : "a " + fmt.wayTie(top.length) + " at " + strong(fmt.usd(top[0].median)) + ": " + hl(fmt.list(Compute.names(top)))) +
      ".</p><p>" + fmt.sales(r.sales) + " in all. " + cityCount(r) + "</p>";
    App.hbar("q7-chart", {
      axisName: "Median sale price", axisFormat: fmt.usdAxis, categoryName: "City", padNarrow: 0.85, pad: 0.34,
      rows: r.table.map(function (x) {
        var isTop = has(top, x), noSales = x.sales === 0;
        return { label: x.name, value: x.median, color: isTop ? t.accent : t.bar, bold: isTop, muted: noSales,
                 text: noSales ? "no sales" : fmt.usd(x.median) + "  ·  " + fmt.sales(x.sales),
                 textShort: noSales ? "no sales" : fmt.usd(x.median) + " · " + fmt.num(x.sales),
                 tip: tipHead(x.name) + (noSales ? "<br>No sales with exactly " + esc(bedWord)
                   : tipLine("Median sale price", fmt.usd(x.median)) + tipLine("Sales", fmt.num(x.sales))) };
      })
    });
    App.table("q7-table", [
      { head: "City", cell: function (x) { return esc(x.name); } },
      { head: "Median sale price", cell: function (x) { return x.sales ? fmt.usd(x.median) : "no sales"; } },
      { head: "Sales", cell: function (x) { return fmt.num(x.sales); } }
    ], r.table, function (x) { return has(top, x); });
  }
  App.register(renderQ7);
  onChange(["q7-beds"], renderQ7);

  // ---------- Q8: shortest median days on market for a price range ----------
  function renderQ8() {
    var t = App.theme(), f = App.facts;
    var r = Compute.q8(App.ds, App.readNumber("q8-min"), App.readNumber("q8-max")), top = r.answer;
    var range = fmt.usd(r.usedMin) + " to " + fmt.usd(r.usedMax);
    $("q8-scope").textContent = "Uses sales with a valid price inside the range (both ends included) and both a list date and a contract date. " +
      "A blank box means no limit on that side.";
    var note = "";
    if ((r.minRaised || r.maxLowered) && !r.emptyRange) {
      note = "<p class=\"note\">The price rule keeps every answer within " + fmt.usd(f.priceMin) + " to " + fmt.usd(f.priceMax) +
        ", so the range used here is " + range + ".</p>";
    }
    $("q8-title").textContent = "Median days on market by city, sales from " + range;
    var none = r.emptyRange
      ? (r.max !== null && r.max < f.priceMin
          ? "The maximum price is below " + fmt.usd(f.priceMin) + ", the lowest price the price rule allows, so no sales match."
          : r.min !== null && r.min > f.priceMax
            ? "The minimum price is above " + fmt.usd(f.priceMax) + ", the highest price the price rule allows, so no sales match."
            : "The minimum price is above the maximum price, so no sales match. Raise the maximum or lower the minimum.")
      : !r.sales ? "No sales with both dates have a price from " + range + ", so no city has a median to compare." : "";
    if (none) {
      $("q8-answer").innerHTML = "<p>" + esc(none) + "</p>" + note;
      $("q8-title").textContent = "Median days on market by city";
      App.draw("q8-chart", null, null, none);
      $("q8-table").innerHTML = "";
      return;
    }
    $("q8-answer").innerHTML =
      "<p>For sales priced from " + strong(range) + ", the shortest median days on market is " +
      (top.length === 1
        ? "in " + hl(top[0].name) + ": " + strong(fmt.days(top[0].median)) + " across " + fmt.sales(top[0].sales)
        : "a " + fmt.wayTie(top.length) + " at " + strong(fmt.days(top[0].median)) + ": " + hl(fmt.list(Compute.names(top)))) +
      ".</p><p>" + fmt.sales(r.sales) + " used in all. " + cityCount(r) + "</p>" + note;
    App.hbar("q8-chart", {
      axisName: "Median days on market", axisFormat: fmt.dec, categoryName: "City", padNarrow: 0.85, pad: 0.34,
      rows: r.table.map(function (x) {
        var isTop = has(top, x), noSales = x.sales === 0;
        return { label: x.name, value: x.median, color: isTop ? t.accent : t.bar, bold: isTop, muted: noSales,
                 text: noSales ? "no sales" : fmt.days(x.median) + "  ·  " + fmt.sales(x.sales),
                 textShort: noSales ? "no sales" : fmt.days(x.median) + " · " + fmt.num(x.sales),
                 tip: tipHead(x.name) + (noSales ? "<br>No sales in this price range with both dates"
                   : tipLine("Median days on market", fmt.dec(x.median)) + tipLine("Sales used", fmt.num(x.sales))) };
      })
    });
    App.table("q8-table", [
      { head: "City", cell: function (x) { return esc(x.name); } },
      { head: "Median days on market", cell: function (x) { return x.sales ? fmt.dec(x.median) : "no sales"; } },
      { head: "Sales used", cell: function (x) { return fmt.num(x.sales); } }
    ], r.table, function (x) { return has(top, x); });
  }
  App.register(renderQ8);
  onChange(["q8-min", "q8-max"], renderQ8);

  function fillSelect(id, labels, values, chosen) {
    var el = $(id);
    if (el.options.length) return;
    labels.forEach(function (label, i) {
      var o = document.createElement("option");
      o.value = values[i]; o.textContent = label;
      if (label === chosen) o.selected = true;
      el.appendChild(o);
    });
  }

  // ---------- Q9: sales recorded in each month for a city and year ----------
  function renderQ9() {
    var t = App.theme(), f = App.facts, ds = App.ds, narrow = App.isNarrow("q9-chart");
    var r = Compute.q9(ds, +$("q9-city").value, +$("q9-year").value);
    $("q9-scope").textContent = "Uses all rows with a sale date, with no price rule. The data covers sales from " +
      fmt.date(f.firstSaleDate) + " to " + fmt.date(f.lastSaleDate) + ", so a month outside that span shows 0.";
    $("q9-title").textContent = "Sales recorded each month in " + r.city + ", " + r.year;
    var busy = r.busiestMonths.map(function (m) { return fmt.months[m - 1]; });
    $("q9-answer").innerHTML = !r.total
      ? "<p>No sales were recorded in " + esc(r.city) + " in " + r.year + ".</p>"
      : "<p>" + esc(r.city) + " recorded " + strong(fmt.sales(r.total)) + " in " + r.year + ". " +
        (busy.length === 1
          ? "The month with the most sales was " + hl(busy[0]) + ", with " + strong(fmt.num(r.busiestCount)) + "."
          : "The most sales in a month was " + strong(fmt.num(r.busiestCount)) + ", in " + hl(fmt.list(busy)) + " (a " + fmt.wayTie(busy.length) + ").") +
        "</p>";
    var isBusy = function (i) { return r.busiestMonths.indexOf(i + 1) !== -1; };
    App.draw("q9-chart", {
      grid: { left: 12, right: 12, top: 48, bottom: 44, containLabel: true },
      tooltip: { trigger: "item", formatter: function (p) {
        return tipHead(fmt.months[p.dataIndex] + " " + r.year) + tipLine("Sales recorded", fmt.num(r.counts[p.dataIndex]));
      } },
      xAxis: App.categoryAxis(narrow ? fmt.monthsShort.map(function (m) { return m.charAt(0); }) : fmt.monthsShort, {
        name: "Month of sale, " + r.year, nameLocation: "middle", nameGap: 30
      }),
      yAxis: App.valueAxis("Sales recorded", fmt.num, App.nameOnTop({ minInterval: 1 })),
      series: [{
        type: "bar", barMaxWidth: 46, cursor: "default",
        data: r.counts.map(function (n, i) {
          return { value: n, itemStyle: { color: isBusy(i) ? t.accent : t.bar },
                   label: { fontWeight: isBusy(i) ? 700 : 400 } };
        }),
        label: { show: true, position: "top", color: t.text, fontSize: narrow ? 10.5 : 12.5,
                 formatter: function (p) { return fmt.num(p.value); } }
      }]
    }, 360);
    App.table("q9-table", [
      { head: "Month", cell: function (x) { return fmt.months[x.m]; } },
      { head: "Sales recorded", cell: function (x) { return fmt.num(x.n); } }
    ], r.counts.map(function (n, m) { return { m: m, n: n }; }), function (x) { return isBusy(x.m); });
  }
  App.onReady(function () {
    var ds = App.ds, f = App.facts, codes = function (list) { return list.map(function (_, i) { return i; }); };
    fillSelect("q9-city", ds.cities, codes(ds.cities), "Champaign, IL");
    fillSelect("q9-year", f.years.map(String), f.years, "2025");
    fillSelect("q10-campus", ds.campusAreas, codes(ds.campusAreas), "University of Illinois Urbana-Champaign");
  });
  App.register(renderQ9);
  onChange(["q9-city", "q9-year"], renderQ9);

  // ---------- Q10: median miles to campus for a campus area, budget and bedroom minimum ----------
  function renderQ10() {
    var t = App.theme(), f = App.facts, ds = App.ds, narrow = App.isNarrow("q10-chart");
    var r = Compute.q10(ds, +$("q10-campus").value, App.readNumber("q10-budget"), App.readNumber("q10-beds"));
    $("q10-scope").textContent = "Uses sales with a valid price in the chosen campus area, at or under the budget, with at least the chosen number of bedrooms. " +
      "Distance is straight-line miles to the campus landmark. A blank box means no limit.";
    var conditions = (r.budget === null ? "at any valid price" : "at or under " + fmt.usd(r.usedBudget)) +
      (r.minBeds === null ? ", with any number of bedrooms" : ", with " + fmt.dec(r.minBeds) + " or more bedrooms");
    var note = r.budgetLowered ? "<p class=\"note\">Sales above " + fmt.usd(f.priceMax) + " are never counted, so a budget above that gives the same answer as " +
      fmt.usd(f.priceMax) + ".</p>" : "";
    $("q10-title").textContent = "Distance to campus of the matching sales, " + App.shortName(r.campusArea);
    $("q10-sub").textContent = "Each bar counts the sales in a band " + fmt.dec(r.binWidth) + " miles wide. The line marks the median.";
    if (!r.sales) {
      var none = "No sales near " + r.campusArea + " are " + conditions + ", so there is no median distance.";
      $("q10-answer").innerHTML = "<p>" + esc(none) + "</p>" + note;
      App.draw("q10-chart", null, null, none);
      $("q10-table").innerHTML = "";
      return;
    }
    $("q10-answer").innerHTML =
      "<p>Near " + esc(r.campusArea) + ", " + strong(fmt.sales(r.sales)) + (r.sales === 1 ? " is " : " are ") + esc(conditions) +
      ". The median distance to campus of " + (r.sales === 1 ? "that sale" : "those sales") + " is " + hl(fmt.miles(r.medianMiles)) + ".</p>" + note;
    var bandLabel = function (b) { return fmt.dec(b.from) + " to " + fmt.dec(b.to - 0.1) + " miles"; };
    App.draw("q10-chart", {
      grid: { left: 12, right: 18, top: 58, bottom: 44, containLabel: true },
      tooltip: { trigger: "item", formatter: function (p) {
        var b = r.bins[p.dataIndex];
        return b ? tipHead(bandLabel(b)) + tipLine("Sales", fmt.num(b.count)) : "";
      } },
      xAxis: App.valueAxis("Miles to campus", fmt.dec, {
        min: 0, max: Math.ceil(f.milesMax), nameGap: 30, interval: narrow ? 4 : 2, splitLine: { show: false },
        axisLine: { show: true, lineStyle: { color: t.border } }
      }),
      yAxis: App.valueAxis("Sales", fmt.num, App.nameOnTop({ minInterval: 1, nameGap: 30 })),
      series: [
        { type: "custom", cursor: "default", encode: { x: [0, 1], y: 2 },
          data: r.bins.map(function (b) { return [b.from, b.to, b.count]; }),
          renderItem: function (params, api) {
            var a = api.coord([api.value(0), api.value(2)]), b = api.coord([api.value(1), 0]);
            return { type: "rect", shape: { x: a[0] + 0.5, y: a[1], width: Math.max(b[0] - a[0] - 1, 1), height: b[1] - a[1] },
                     style: { fill: t.bar } };
          } },
        { type: "line", data: [], silent: true,
          markLine: { symbol: "none", silent: true, data: [{ xAxis: r.medianMiles }],
                      lineStyle: { color: t.accent, width: 2.5, type: "solid" },
                      label: { formatter: "Median " + fmt.miles(r.medianMiles), color: t.accent, fontWeight: 700,
                               fontSize: narrow ? 11.5 : 13, position: "end" } } }
      ]
    }, 360);
    App.table("q10-table", [
      { head: "Miles to campus", cell: function (b) { return bandLabel(b).replace(" miles", ""); } },
      { head: "Sales", cell: function (b) { return fmt.num(b.count); } }
    ], r.bins, function (b) { return r.medianMiles >= b.from && r.medianMiles < b.to; });
  }
  App.register(renderQ10);
  onChange(["q10-campus", "q10-budget", "q10-beds"], renderQ10);
})();
