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
        { type: "scatter", name: "Median", z: 2, symbolSize: 11, cursor: "default",
          itemStyle: { color: t.surface, borderColor: t.accent2, borderWidth: 2.5 },
          data: rows.map(function (x, i) { return [x.median, i]; }) },
        { type: "scatter", name: "Mean", z: 3, symbolSize: 12, cursor: "default",
          itemStyle: { color: t.accent2 },
          data: rows.map(function (x, i) {
            return { value: [x.mean, i],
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
})();
