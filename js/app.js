/* app.js: loads the data, formats numbers, and draws charts.
   The calculations are in js/compute.js. The question sections are in js/questions.js. */
(function () {
  "use strict";

  var App = (window.App = {});
  var $ = (App.$ = function (id) { return document.getElementById(id); });

  // ---------- formatting ----------

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August",
                "September", "October", "November", "December"];
  var fmt = (App.fmt = {
    months: MONTHS,
    monthsShort: MONTHS.map(function (m) { return m.slice(0, 3); }),
    // 35,442
    num: function (x) { return x.toLocaleString("en-US"); },
    // $889,000. Cents are shown only when the value has them, such as $876,985.50.
    usd: function (x) {
      var whole = Math.abs(x - Math.round(x)) < 0.005;
      return (x < 0 ? "-$" : "$") + Math.abs(x).toLocaleString("en-US",
        { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 });
    },
    // Whole dollars, for means.
    usd0: function (x) { return "$" + Math.round(x).toLocaleString("en-US"); },
    // Short form for axis ticks: $400K, $1.5M.
    usdAxis: function (x) {
      var a = Math.abs(x);
      if (a >= 1e6) return "$" + (x / 1e6).toLocaleString("en-US", { maximumFractionDigits: 2 }) + "M";
      if (a >= 1e3) return "$" + (x / 1e3).toLocaleString("en-US", { maximumFractionDigits: 0 }) + "K";
      return "$" + x;
    },
    // 7.55%
    pct: function (x) { return x.toFixed(2) + "%"; },
    // +7.55% or −1.67%
    pctSigned: function (x) { return (x > 0 ? "+" : x < 0 ? "−" : "") + Math.abs(x).toFixed(2) + "%"; },
    // 27 days, 8.5 days, 1 day
    days: function (x) { return fmt.dec(x) + (x === 1 ? " day" : " days"); },
    // 2.8 miles
    miles: function (x) { return fmt.dec(x) + (x === 1 ? " mile" : " miles"); },
    // Up to two decimals, no trailing zeros: 7, 8.5, 2.85
    dec: function (x) { return x.toLocaleString("en-US", { maximumFractionDigits: 2 }); },
    // 1 sale, 1,106 sales
    sales: function (n) { return fmt.num(n) + (n === 1 ? " sale" : " sales"); },
    // 2024-01-02 -> January 2, 2024
    date: function (iso) {
      var p = iso.split("-");
      return MONTHS[+p[1] - 1] + " " + +p[2] + ", " + p[0];
    },
    // ["A", "B", "C"] -> "A, B and C". Names that contain a comma, such as
    // "Savoy, IL", are separated by semicolons when there are three or more.
    list: function (items) {
      if (items.length <= 1) return items.join("");
      var sep = items.length > 2 && items.some(function (x) { return x.indexOf(",") !== -1; }) ? "; " : ", ";
      return items.slice(0, -1).join(sep) + (sep === "; " ? "; and " : " and ") + items[items.length - 1];
    },
    // 2 -> "two-way", used for ties
    wayTie: function (n) {
      var words = ["", "", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
      return (words[n] || n) + "-way tie";
    }
  });

  App.esc = function (text) {
    return String(text).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  };
  App.strong = function (text) { return "<strong>" + App.esc(text) + "</strong>"; };
  App.hl = function (text) { return '<span class="hl">' + App.esc(text) + "</span>"; };
  App.hl2 = function (text) { return '<span class="hl2">' + App.esc(text) + "</span>"; };

  /* Short campus names for chart axes, where the full names do not fit.
     Text and tooltips use the full name. A name that is not listed is shown in full. */
  var SHORT = {
    "Purdue University": "Purdue",
    "The Pennsylvania State University": "Penn State",
    "The University of Iowa": "Iowa",
    "The University of North Carolina at Chapel Hill": "UNC Chapel Hill",
    "University of California, Davis": "UC Davis",
    "University of Florida": "Florida",
    "University of Georgia": "Georgia",
    "University of Illinois Urbana-Champaign": "Illinois (UIUC)",
    "University of Michigan": "Michigan",
    "University of Virginia": "Virginia",
    "University of Wisconsin-Madison": "Wisconsin-Madison"
  };
  App.shortName = function (name) { return SHORT[name] || name; };

  // A number typed into an input, or null when it is blank or not a number.
  App.readNumber = function (id) {
    var raw = $(id).value.trim();
    if (raw === "") return null;
    var n = Number(raw);
    return isFinite(n) ? n : null;
  };

  // ---------- theme: colors come from the CSS custom properties ----------

  App.theme = function () {
    var s = getComputedStyle(document.documentElement);
    var v = function (name) { return s.getPropertyValue(name).trim(); };
    return { text: v("--text"), muted: v("--text-muted"), border: v("--border"), grid: v("--grid"),
             surface: v("--surface"), bar: v("--bar"), accent: v("--accent"), accent2: v("--accent-2"),
             up: v("--up"), down: v("--down"), font: v("--font") };
  };

  // ---------- charts ----------

  var charts = {};

  /* Draws (or redraws) the chart in element `id`. `empty` is a message to show
     instead of the chart when there is nothing to plot. */
  App.draw = function (id, option, height, empty) {
    var el = $(id), msg = $(id.replace("-chart", "-empty"));
    if (empty) {
      el.hidden = true;
      if (msg) { msg.hidden = false; msg.textContent = empty; }
      return;
    }
    el.hidden = false;
    if (msg) msg.hidden = true;
    if (height) el.style.height = height + "px";
    var t = App.theme();
    var chart = charts[id] || (charts[id] = echarts.init(el));
    option.textStyle = { fontFamily: t.font, color: t.text };
    // No movement for readers who have asked their device for less of it.
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    option.animation = !still;
    option.animationDuration = 300;
    option.animationDurationUpdate = 300;
    // Tooltips look like the site's own panels: same font, surface, border and corner.
    var tip = option.tooltip || {};
    option.tooltip = Object.assign({
      backgroundColor: t.surface, borderColor: t.border, borderWidth: 1, padding: [8, 12],
      textStyle: { color: t.text, fontFamily: t.font, fontSize: 13, lineHeight: 19 },
      extraCssText: "border-radius: 8px; box-shadow: 0 4px 16px color-mix(in srgb, var(--text) 16%, transparent);",
      confine: true
    }, tip);
    option.tooltip.axisPointer = Object.assign({
      lineStyle: { color: t.muted, width: 1 }, shadowStyle: { color: t.muted, opacity: 0.12 }
    }, tip.axisPointer || {});
    if (option.legend) {
      option.legend = Object.assign({ itemWidth: 18, itemHeight: 10 }, option.legend);
      option.legend.textStyle = Object.assign({ color: t.text, fontSize: 12.5 }, option.legend.textStyle || {});
    }
    chart.resize();
    chart.setOption(option, true);
  };

  // True when the chart's box is narrow (a phone), so labels can be shortened.
  // Measured on the figure around the chart, because the chart's own box has no width while it is hidden.
  App.isNarrow = function (id) { return $(id).parentNode.clientWidth < 520; };

  // Shared axis pieces.
  App.valueAxis = function (name, formatter, extra) {
    var t = App.theme();
    return Object.assign({
      type: "value", name: name, nameLocation: "middle", nameGap: 32,
      nameTextStyle: { color: t.muted, fontSize: 12.5 },
      axisLabel: { color: t.muted, formatter: formatter, hideOverlap: true },
      axisLine: { show: false }, axisTick: { show: false },
      splitLine: { lineStyle: { color: t.grid } }
    }, extra || {});
  };
  // Puts a vertical axis's name above the axis, read left to right, instead of turned on its side.
  App.nameOnTop = function (extra) {
    var t = App.theme();
    return Object.assign({ nameLocation: "end", nameGap: 22,
      nameTextStyle: { color: t.muted, fontSize: 12.5, align: "left", padding: [0, 0, 0, -18] } }, extra || {});
  };
  App.categoryAxis = function (labels, extra) {
    var t = App.theme();
    return Object.assign({
      type: "category", data: labels,
      nameTextStyle: { color: t.muted, fontSize: 12.5 },
      axisLabel: { color: t.text, interval: 0 },
      axisLine: { lineStyle: { color: t.border } }, axisTick: { show: false }
    }, extra || {});
  };

  /* Horizontal bar chart, first row at the top.
     cfg.rows: [{ label, value (null = nothing to plot), color, opacity, bold, text (label by the bar),
                  textShort (label on a narrow screen), tip (tooltip html) }]
     cfg.axisName, cfg.axisNameShort (on a narrow screen), cfg.axisFormat, cfg.categoryName
     cfg.pad, cfg.padNarrow: empty room past the longest bar for its label, as a share of the axis.
     cfg.lollipop: draw a thin stem with a dot at the end instead of a bar. */
  App.hbar = function (id, cfg) {
    var t = App.theme(), rows = cfg.rows, narrow = App.isNarrow(id);
    var values = rows.map(function (r) { return r.value === null ? 0 : r.value; });
    var hasNegative = values.some(function (v) { return v < 0; });
    var lo = Math.min.apply(null, values.concat(0)), hi = Math.max.apply(null, values.concat(0));
    var pad = (hi - lo) * (narrow ? cfg.padNarrow || 0.5 : cfg.pad || 0.28) || 1;
    var labelStyle = { show: true, color: t.text, opacity: 1, fontSize: narrow ? 11 : 12.5,
                       formatter: function (p) {
                         var r = rows[p.dataIndex];
                         return narrow && r.textShort ? r.textShort : r.text;
                       } };
    var data = rows.map(function (r, i) {
      return { value: values[i], itemStyle: { color: r.color, opacity: r.opacity === undefined ? 1 : r.opacity },
               label: { position: values[i] < 0 ? "left" : "right", fontWeight: r.bold ? 700 : 400,
                        color: r.muted ? t.muted : t.text } };
    });
    var series = [{
      type: "bar", data: data, barWidth: cfg.lollipop ? 3 : undefined, barMaxWidth: 20,
      label: cfg.lollipop ? { show: false } : labelStyle, cursor: "default"
    }];
    if (cfg.lollipop) {
      series.push({ type: "scatter", data: data, symbolSize: 13, label: labelStyle, cursor: "default",
                    labelLayout: { dx: 4 } });
    }
    App.draw(id, {
      grid: { left: 12, right: 12, top: 26, bottom: 40, containLabel: true },
      tooltip: { trigger: "item", formatter: function (p) { return rows[p.dataIndex].tip; } },
      xAxis: App.valueAxis(narrow && cfg.axisNameShort ? cfg.axisNameShort : cfg.axisName, cfg.axisFormat, {
        min: hasNegative ? lo - pad : 0, max: hi + pad, splitNumber: narrow ? 3 : 5,
        axisLabel: { color: t.muted, formatter: cfg.axisFormat, hideOverlap: true, showMinLabel: !hasNegative, showMaxLabel: false }
      }),
      yAxis: App.categoryAxis(rows.map(function (r) { return r.label; }), {
        inverse: true, name: cfg.categoryName, nameLocation: "start", nameGap: 10,
        nameTextStyle: { color: t.muted, fontSize: 12.5, align: "right" },
        axisLine: { onZero: false, lineStyle: { color: t.border } },
        axisLabel: { color: t.text, interval: 0, fontSize: narrow ? 11 : 12.5 }
      }),
      series: series
    }, rows.length * (narrow ? 26 : 28) + 80);
  };

  /* A plain table of the values behind a chart.
     columns: [{ head, cell(row) -> html text }]; isAnswer(row) marks highlighted rows. */
  App.table = function (id, columns, rows, isAnswer) {
    var head = columns.map(function (c) { return "<th scope=\"col\">" + App.esc(c.head) + "</th>"; }).join("");
    var body = rows.map(function (r) {
      return "<tr" + (isAnswer && isAnswer(r) ? ' class="is-answer"' : "") + ">" +
        columns.map(function (c) { return "<td>" + c.cell(r) + "</td>"; }).join("") + "</tr>";
    }).join("");
    $(id).innerHTML = '<div class="table-scroll"><table><thead><tr>' + head + "</tr></thead><tbody>" +
      body + "</tbody></table></div>" + App.scrollHint;
  };
  /* A line under a table that is wider than its box, so a phone reader knows there is more to the side.
     It is shown only while the table really is cut off. */
  App.scrollHint = '<p class="scroll-hint" hidden>Scroll sideways to see every column.</p>';
  App.markOverflow = function () {
    Array.prototype.forEach.call(document.querySelectorAll(".scroll-hint"), function (hint) {
      var box = hint.previousElementSibling;
      hint.hidden = !(box && box.clientWidth > 0 && box.scrollWidth > box.clientWidth + 1);
    });
  };

  // ---------- start ----------

  var renderers = [], readyHooks = [], changeHooks = [];
  // Runs once, after the data has loaded and before the first drawing (used to fill lists and attach controls).
  App.onReady = function (fn) { readyHooks.push(fn); };
  // Anything that changes a setting calls stateChanged(); the page address is kept up to date this way.
  App.onStateChange = function (fn) { changeHooks.push(fn); };
  App.stateChanged = function () { changeHooks.forEach(function (fn) { fn(); }); };
  // Each question registers a function that fills in its answer, chart and table.
  App.register = function (fn) { renderers.push(fn); };
  // Draws everything again, for example after the colors change.
  App.renderAll = function () { renderers.forEach(function (fn) { fn(); }); App.markOverflow(); };

  function fail(message) {
    var el = $("loading");
    el.hidden = false;
    el.classList.add("error");
    el.textContent = message;
  }

  /* Charts are drawn on a canvas, which uses whatever font is ready at that moment. So the first
     drawing waits for the site's text font, but never longer than two seconds. If the font
     arrives later than that, everything is drawn once more. */
  function fontsReady() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var family = App.theme().font.split(",")[0];
    var load = Promise.all(["400", "600", "700"].map(function (w) { return document.fonts.load(w + " 13px " + family); }));
    var late = false;
    load.then(function () { if (late && App.ready) App.renderAll(); }, function () {});
    return Promise.race([load, new Promise(function (r) { setTimeout(function () { late = true; r(); }, 2000); })])
      .catch(function () {});
  }

  App.start = function () {
    if (typeof echarts === "undefined") {
      fail("The chart library could not be loaded. Check your connection and reload the page.");
      return;
    }
    // The summary of the last number check is optional: the page works without it.
    fetch("site_data/check.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (json) { App.check = json; if (App.ready) App.renderAll(); })
      .catch(function () { App.check = null; });
    fetch("site_data/sales.json")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (json) {
        App.ds = Compute.prepare(json);
        App.facts = Compute.facts(App.ds);
        return fontsReady();
      })
      .then(function () {
        $("loading").hidden = true;
        $("report").hidden = false;
        readyHooks.forEach(function (fn) { fn(); });
        App.ready = true;
        App.renderAll();
      })
      .catch(function (e) { fail("The sales data could not be loaded (" + e.message + "). Reload the page to try again."); });

    // A table inside a closed "Table of values" has no width until it is opened.
    document.addEventListener("toggle", function () { App.markOverflow(); }, true);
    var timer = null;
    window.addEventListener("resize", function () {
      clearTimeout(timer);
      timer = setTimeout(function () { if (App.ready) App.renderAll(); }, 150);
    });
  };

  // ---------- light and dark (the theme and its button are handled by js/theme.js) ----------
  // Charts and the map read their colors when they draw, so a change of theme redraws them,
  // and the page address records the choice.
  App.onReady(function () {
    Theme.onChange(function () { App.renderAll(); App.stateChanged(); });
  });

  // ---------- intro ----------

  App.register(function () {
    var f = App.facts, r = f.rows;
    $("intro-text").innerHTML =
      "This report looks at " + App.strong(fmt.num(r.all)) + " home sales around " + f.campusAreas +
      " university campuses, in " + f.cities + " cities and towns. The sales closed between " +
      fmt.date(f.firstSaleDate) + " and " + fmt.date(f.lastSaleDate) + ".";
    $("intro-rule").innerHTML =
      "Unless a question says otherwise, the answers use the " + App.strong(fmt.num(r.validPrice)) +
      " sales with a price from " + fmt.usd(f.priceMin) + " to " + fmt.usd(f.priceMax) + ", inclusive. That leaves out " +
      fmt.num(r.below) + " sales below the range and " + fmt.num(r.above) + " above it. " +
      "Every number on this page is calculated in your browser from the sales data when the page loads.";
  });
})();
