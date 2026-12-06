/* explore-compare.js: Feature 6, two places side by side.
   Any two cities or campus areas, mixed freely. The comparison follows every Explore filter
   except the location filter, which each column replaces with its own place (Compute.compare). */
(function () {
  "use strict";
  var $ = App.$, fmt = App.fmt, esc = App.esc, Explore = App.explore;
  var DEFAULT_PAIR = ["Champaign, IL", "Ann Arbor, MI"];

  Explore.pair = [null, null];
  Explore.defaultPair = function () {
    return DEFAULT_PAIR.map(function (name, i) { return Explore.locByName(name) || { type: "city", code: i }; });
  };
  Explore.setPair = function (a, b) {
    Explore.pair = [a || Explore.pair[0], b || Explore.pair[1]];
    Explore.render();
    App.stateChanged();
  };

  App.onReady(function () {
    Explore.pair = Explore.defaultPair();
    Explore.fillLocations("ex-cmp-a");
    Explore.fillLocations("ex-cmp-b");
    $("ex-cmp-a").addEventListener("change", function () { Explore.setPair(Explore.parseLoc(this.value), null); });
    $("ex-cmp-b").addEventListener("change", function () { Explore.setPair(null, Explore.parseLoc(this.value)); });
  });

  Explore.addPart(function () {
    var t = App.theme(), dash = "–";
    Explore.show("ex-cmp-a", Explore.locKey(Explore.pair[0]));
    Explore.show("ex-cmp-b", Explore.locKey(Explore.pair[1]));
    var sides = Compute.compare(App.ds, Explore.state, Explore.pair[0], Explore.pair[1]);
    var others = Explore.describe().filter(function (w) { return !Explore.state.loc || w !== Explore.locName(Explore.state.loc); });
    $("ex-cmp-note").textContent = "The comparison follows every filter above except the location filter" +
      (others.length ? " (now: " + others.join(" · ") + ")" : " (none is set now)") +
      ". Price per square foot uses only sales with a living area above 0.";

    var value = function (v, f) { return v === null ? dash : f(v); };
    var rows = [
      ["Number of sales", function (s) { return fmt.num(s.sales); }],
      ["Median sale price", function (s) { return value(s.medianPrice, fmt.usd); }],
      ["Median days on market", function (s) { return value(s.medianDom, fmt.dec) + (s.sales ? ' <span class="cell-sub">from ' + fmt.sales(s.domSales) + "</span>" : ""); }],
      ["Median living area", function (s) { return value(s.medianSqft, function (v) { return fmt.num(v) + " sq ft"; }); }],
      ["Median miles to campus", function (s) { return value(s.medianMiles, fmt.dec); }],
      ["Median price per square foot", function (s) { return value(s.medianPpsf, function (v) { return "$" + v.toFixed(2); }) + (s.sales ? ' <span class="cell-sub">from ' + fmt.sales(s.ppsfSales) + "</span>" : ""); }]
    ];
    var colors = [t.accent, t.accent2];
    $("ex-cmp-table").innerHTML = '<div class="table-scroll"><table class="cmp"><thead><tr><th scope="col">Measure</th>' +
      sides.map(function (s, i) {
        return '<th scope="col"><span class="swatch" style="background:' + colors[i] + '"></span>' + esc(s.name) + "</th>";
      }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) {
        return '<tr><th scope="row">' + esc(r[0]) + "</th>" + sides.map(function (s) { return "<td>" + r[1](s) + "</td>"; }).join("") + "</tr>";
      }).join("") + "</tbody></table></div>" + App.scrollHint;

    var pts = sides[0].monthly;
    var empty = sides[0].sales + sides[1].sales === 0 ? "Neither place has a sale under these filters, so there is nothing to draw." : null;
    $("ex-cmp-title").textContent = "Median sale price by month: " + sides[0].name + " and " + sides[1].name;
    var narrow = App.isNarrow("ex-cmp-chart");
    App.draw("ex-cmp-chart", {
      grid: { left: 12, right: 18, top: 64, bottom: 44, containLabel: true },
      legend: { top: 0, left: 0, textStyle: { color: t.text }, selectedMode: false, itemGap: 16,
                data: sides.map(function (s) { return App.shortName(s.name); }) },
      tooltip: { trigger: "axis", formatter: function (ps) {
        var i = ps[0].dataIndex;
        return "<b>" + fmt.months[pts[i].month - 1] + " " + pts[i].year + "</b>" + sides.map(function (s) {
          var p = s.monthly[i];
          return "<br>" + esc(s.name) + ": <b>" + (p.median === null ? "no sales" : fmt.usd(p.median)) + "</b> (" + fmt.sales(p.sales) + ")";
        }).join("");
      } },
      xAxis: App.categoryAxis(pts.map(function (p) { return fmt.monthsShort[p.month - 1] + " " + p.year; }), {
        name: "Month of sale", nameLocation: "middle", nameGap: 30, boundaryGap: false,
        axisLabel: { color: t.muted, hideOverlap: true, interval: narrow ? 11 : 5,
                     formatter: function (v) { return narrow ? v.replace(/ 20/, " ’") : v; } }
      }),
      yAxis: App.valueAxis("Median sale price", fmt.usdAxis, App.nameOnTop({ scale: true })),
      series: sides.map(function (s, i) {
        return { type: "line", name: App.shortName(s.name), connectNulls: false, symbol: i ? "circle" : "rect", symbolSize: 5, showSymbol: true,
                 data: s.monthly.map(function (p) { return p.median; }),
                 lineStyle: { color: colors[i], width: 2.5, type: i ? "solid" : "solid" }, itemStyle: { color: colors[i] } };
      })
    }, 340, empty);
  });
})();
