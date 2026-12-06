/* explore.js: the Explore section's filter state, its basic filters, key numbers and two charts.
   The calculations are in js/compute.js (filterRows, summary, monthly, priceHistogram).
   Other Explore files (map, ranges, features, comparison, table) add their own parts to this one. */
(function () {
  "use strict";
  var $ = App.$, fmt = App.fmt, esc = App.esc;

  var Explore = (App.explore = {});
  var parts = [], cache = null;

  // The one filter object. Everything in Explore reads from it.
  Explore.state = Compute.defaultFilters();

  // Each part of the section (controls, key numbers, a chart, the map...) adds a function that redraws it.
  Explore.addPart = function (fn) { parts.push(fn); };
  Explore.render = function () {
    if (!App.ds) return;
    parts.forEach(function (fn) { fn(); });
    App.markOverflow();
  };
  // Row numbers that match the filters, worked out once per change.
  Explore.rows = function () {
    if (!cache) cache = Compute.filterRows(App.ds, Explore.state);
    return cache;
  };
  // Change one or more settings, redraw the section and tell the rest of the page.
  Explore.set = function (patch) {
    Object.assign(Explore.state, patch);
    cache = null;
    Explore.render();
    App.stateChanged();
  };
  // Change settings without drawing (used once, when a shared link is opened before the first drawing).
  Explore.load = function (patch) { Object.assign(Explore.state, patch); cache = null; };
  Explore.reset = function () { Explore.set(Compute.defaultFilters()); };
  Explore.isDefault = function () {
    var d = Compute.defaultFilters(), s = Explore.state;
    return Object.keys(d).every(function (k) { return k === "loc" ? s.loc === null : s[k] === d[k]; });
  };

  // ---------- locations as text: "city:3", "campus:7" ----------
  Explore.locKey = function (loc) { return loc ? loc.type + ":" + loc.code : ""; };
  Explore.parseLoc = function (text) {
    var m = /^(city|campus):(\d+)$/.exec(text || "");
    if (!m) return null;
    var list = m[1] === "city" ? App.ds.cities : App.ds.campusAreas;
    return +m[2] < list.length ? { type: m[1], code: +m[2] } : null;
  };
  Explore.locName = function (loc) { return (loc.type === "city" ? App.ds.cities : App.ds.campusAreas)[loc.code]; };
  Explore.locByName = function (name) {
    var i = App.ds.cities.indexOf(name);
    if (i !== -1) return { type: "city", code: i };
    i = App.ds.campusAreas.indexOf(name);
    return i !== -1 ? { type: "campus", code: i } : null;
  };
  Explore.sameLoc = function (a, b) { return !!a && !!b && a.type === b.type && a.code === b.code; };
  // Fills a list with every campus area and every city, in two groups.
  Explore.fillLocations = function (id, firstLabel) {
    var el = $(id), ds = App.ds;
    if (el.options.length) return;
    var add = function (parent, value, label) {
      var o = document.createElement("option");
      o.value = value; o.textContent = label;
      parent.appendChild(o);
    };
    if (firstLabel) add(el, "", firstLabel);
    [["Cities", "city", ds.cities], ["Campus areas", "campus", ds.campusAreas]].forEach(function (g) {
      var group = document.createElement("optgroup");
      group.label = g[0];
      g[2].forEach(function (name, code) { add(group, g[1] + ":" + code, name); });
      el.appendChild(group);
    });
  };

  // The current filters in words, for the summary line.
  var FEATURE_WORDS = { yes: "yes", no: "no", unknown: "unknown" };
  var rangeWords = function (label, lo, hi, unit, f) {
    if (lo === null && hi === null) return null;
    f = f || fmt.num;
    return label + (lo !== null && hi !== null ? " " + f(lo) + " to " + f(hi) : lo !== null ? " " + f(lo) + " or more" : " up to " + f(hi)) + unit;
  };
  Explore.describe = function () {
    var s = Explore.state, f = App.facts, out = [];
    if (s.loc) out.push(Explore.locName(s.loc));
    if (s.year !== null) out.push("sold in " + s.year);
    if (s.beds !== null) out.push(s.beds >= Compute.BEDS_OR_MORE ? s.beds + " or more bedrooms" : s.beds === 1 ? "1 bedroom" : s.beds + " bedrooms");
    if (s.priceMin !== null || s.priceMax !== null) {
      out.push("price " + fmt.usd(s.priceMin === null ? f.priceMin : Math.max(s.priceMin, f.priceMin)) + " to " +
        fmt.usd(s.priceMax === null ? f.priceMax : Math.min(s.priceMax, f.priceMax)));
    }
    out.push(rangeWords("living area", s.sqftMin, s.sqftMax, " sq ft"));
    out.push(rangeWords("built", s.builtMin, s.builtMax, "", String));
    out.push(rangeWords("distance", s.milesMin, s.milesMax, " miles", fmt.dec));
    Compute.FEATURES.forEach(function (k) { if (s[k] !== "any") out.push(k + ": " + FEATURE_WORDS[s[k]]); });
    return out.filter(Boolean);
  };

  // ---------- Feature 1: filters ----------

  function fillSimple(id, pairs) {
    var el = $(id);
    if (el.options.length) return;
    pairs.forEach(function (p) {
      var o = document.createElement("option");
      o.value = p[0]; o.textContent = p[1];
      el.appendChild(o);
    });
  }
  // Writes a value into a control unless the visitor is typing in it.
  Explore.show = function (id, value) {
    var el = $(id), text = value === null || value === undefined ? "" : String(value);
    if (document.activeElement === el && el.tagName === "INPUT") return;
    if (el.value !== text) el.value = text;
  };

  App.onReady(function () {
    var f = App.facts, beds = [["", "Any"]];
    Explore.fillLocations("ex-loc", "All locations");
    fillSimple("ex-year", [["", "All years"]].concat(f.years.map(function (y) { return [String(y), String(y)]; })));
    for (var b = 1; b < Compute.BEDS_OR_MORE; b++) beds.push([String(b), String(b)]);
    beds.push([String(Compute.BEDS_OR_MORE), Compute.BEDS_OR_MORE + " or more"]);
    fillSimple("ex-beds", beds);

    $("ex-loc").addEventListener("change", function () { Explore.set({ loc: Explore.parseLoc(this.value) }); });
    $("ex-year").addEventListener("change", function () { Explore.set({ year: this.value === "" ? null : +this.value }); });
    $("ex-beds").addEventListener("change", function () { Explore.set({ beds: this.value === "" ? null : +this.value }); });
    ["ex-pmin", "ex-pmax"].forEach(function (id) {
      $(id).addEventListener("input", function () {
        Explore.set({ priceMin: App.readNumber("ex-pmin"), priceMax: App.readNumber("ex-pmax") });
      });
    });
    $("ex-reset").addEventListener("click", function () { Explore.reset(); });
    $("ex-empty-reset").addEventListener("click", function () { Explore.reset(); });
  });

  // Controls follow the state (after a reset, a map click or a shared link).
  Explore.addPart(function () {
    var s = Explore.state;
    Explore.show("ex-loc", Explore.locKey(s.loc));
    Explore.show("ex-year", s.year);
    Explore.show("ex-beds", s.beds);
    Explore.show("ex-pmin", s.priceMin);
    Explore.show("ex-pmax", s.priceMax);
    $("ex-reset").disabled = Explore.isDefault();
  });

  // ---------- intro line, summary line and empty state ----------
  Explore.addPart(function () {
    var f = App.facts, s = Explore.state, rows = Explore.rows(), words = Explore.describe();
    $("ex-intro").innerHTML = "This section uses the " + App.strong(fmt.num(f.rows.validPrice)) + " sales with a valid price (" +
      fmt.usd(f.priceMin) + " to " + fmt.usd(f.priceMax) + "). Set any filter and the key numbers, charts, map and table below follow. " +
      "The answers to Q1 to Q10 further down do not change with these filters.";
    $("ex-summary").innerHTML = App.strong(fmt.sales(rows.length)) + (words.length
      ? " match these filters: " + esc(words.join(" · ")) + "."
      : " with no filter set.");
    $("ex-filter-count").textContent = words.length ? words.length + " set" : "none set";
    var notes = [];
    if (s.priceMin !== null && s.priceMax !== null && s.priceMin > s.priceMax) notes.push("The minimum price is above the maximum price.");
    if ((s.priceMin !== null && s.priceMin < f.priceMin) || (s.priceMax !== null && s.priceMax > f.priceMax)) {
      notes.push("Prices are kept within " + fmt.usd(f.priceMin) + " to " + fmt.usd(f.priceMax) + ", whatever is typed.");
    }
    $("ex-price-note").textContent = notes.join(" ");
    var empty = rows.length === 0;
    $("ex-empty").hidden = !empty;
    if (empty) {
      var why = "";
      Compute.FEATURES.forEach(function (k) {
        if (s[k] === "unknown" && Compute.exploreFacts(App.ds)[k].blank === 0) {
          why = " Every sale in this data says whether it has a " + k + ", so “Unknown” matches nothing for that feature.";
        }
      });
      $("ex-empty-text").textContent = "No sales match these filters." + why + " Loosen a filter, or start again:";
    }
  });
  // The message a chart shows in place of its bars when nothing matches.
  Explore.emptyMessage = function () { return Explore.rows().length ? null : "No sales match these filters, so there is nothing to draw."; };

  // ---------- key numbers ----------
  Explore.addPart(function () {
    var s = Compute.summary(App.ds, Explore.rows());
    var dash = "–";
    var tile = function (label, value, sub) {
      return '<div class="key"><dt>' + esc(label) + '</dt><dd>' + esc(value) + "</dd>" +
        (sub ? '<dd class="key-sub">' + esc(sub) + "</dd>" : "") + "</div>";
    };
    $("ex-keys").innerHTML =
      tile("Sales", fmt.num(s.sales)) +
      tile("Median sale price", s.medianPrice === null ? dash : fmt.usd(s.medianPrice)) +
      tile("Median days on market", s.medianDom === null ? dash : fmt.dec(s.medianDom),
           s.sales ? "from " + fmt.sales(s.domSales) + " with both dates" : "") +
      tile("Median living area", s.medianSqft === null ? dash : fmt.num(s.medianSqft) + " sq ft",
           s.sales ? "from " + fmt.sales(s.sqftSales) + " that report it" : "") +
      tile("Median miles to campus", s.medianMiles === null ? dash : fmt.dec(s.medianMiles));
  });

  // ---------- chart: median sale price by month of sale ----------
  Explore.addPart(function () {
    var t = App.theme(), narrow = App.isNarrow("ex-month-chart");
    var pts = Compute.monthly(App.ds, Explore.rows());
    var label = function (p) { return fmt.monthsShort[p.month - 1] + " " + p.year; };
    App.draw("ex-month-chart", {
      grid: { left: 12, right: 18, top: 44, bottom: 44, containLabel: true },
      tooltip: { trigger: "axis", formatter: function (ps) {
        var p = pts[ps[0].dataIndex];
        return "<b>" + fmt.months[p.month - 1] + " " + p.year + "</b><br>Median sale price: <b>" +
          (p.median === null ? "no sales" : fmt.usd(p.median)) + "</b><br>Sales: <b>" + fmt.num(p.sales) + "</b>";
      } },
      xAxis: App.categoryAxis(pts.map(label), {
        name: "Month of sale", nameLocation: "middle", nameGap: 30, boundaryGap: false,
        axisLabel: { color: t.muted, hideOverlap: true, interval: narrow ? 11 : 5,
                     formatter: function (v) { return narrow ? v.replace(/ 20/, " ’") : v; } }
      }),
      yAxis: App.valueAxis("Median sale price", fmt.usdAxis, App.nameOnTop({ scale: true })),
      series: [{ type: "line", data: pts.map(function (p) { return p.median; }), connectNulls: false,
                 symbol: "circle", symbolSize: 5, showSymbol: true,
                 lineStyle: { color: t.accent2, width: 2.5 }, itemStyle: { color: t.accent2 } }]
    }, 320, Explore.emptyMessage());
  });

  // ---------- chart: histogram of sale prices ----------
  Explore.addPart(function () {
    var t = App.theme(), narrow = App.isNarrow("ex-price-chart");
    var bins = Compute.priceHistogram(App.ds, Explore.rows());
    var band = function (b) { return b.to === null ? fmt.usd(b.from) + " or more" : fmt.usd(b.from) + " to " + fmt.usd(b.to - 1); };
    $("ex-price-sub").textContent = "Each bar is a band " + fmt.usd(Compute.PRICE_BIN) + " wide. The last bar holds every sale at " +
      fmt.usd(Compute.PRICE_BIN_TOP) + " or more.";
    App.draw("ex-price-chart", {
      grid: { left: 12, right: 18, top: 44, bottom: 44, containLabel: true },
      tooltip: { trigger: "axis", axisPointer: { type: "shadow" }, formatter: function (ps) {
        var b = bins[ps[0].dataIndex];
        return "<b>" + band(b) + "</b><br>Sales: <b>" + fmt.num(b.count) + "</b>";
      } },
      xAxis: App.categoryAxis(bins.map(function (b) { return fmt.usdAxis(b.from) + (b.to === null ? "+" : ""); }), {
        name: "Sale price", nameLocation: "middle", nameGap: 30,
        axisLabel: { color: t.muted, interval: narrow ? 9 : 4, hideOverlap: true }
      }),
      yAxis: App.valueAxis("Sales", fmt.num, App.nameOnTop({ minInterval: 1 })),
      series: [{ type: "bar", barCategoryGap: "8%", cursor: "default",
                 data: bins.map(function (b) { return b.count; }), itemStyle: { color: t.bar } }]
    }, 320, Explore.emptyMessage());
  });

  // The whole section is drawn with the rest of the page (first load, resize, color change).
  App.register(Explore.render);
})();
