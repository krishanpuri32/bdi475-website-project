/* insights.js: the Insights section (P1 and P2).
   P1's numbers come from js/compute.js (priceRuleEffect, q2, q3). P2 is Krishan's own account;
   its one number, the count of compared values, comes from site_data/check.json, which
   scripts/check_answers.js writes. */
(function () {
  "use strict";
  var $ = App.$, fmt = App.fmt, esc = App.esc, strong = App.strong;

  App.register(function () {
    var ds = App.ds, f = App.facts;
    var pr = Compute.priceRuleEffect(ds), r2 = Compute.q2(ds), r3 = Compute.q3(ds);
    var top = r2.answer[0], cause = r2.causes[0];
    var next = r2.table.filter(function (x) { return x.name !== top.name; })[0];
    var rank = r3.table.filter(function (x) { return x.name === top.name; })[0];
    var eff = pr.table.filter(function (x) { return x.name === top.name; })[0];
    var big = pr.largestMedianChange;
    var highest = Math.max.apply(null, r2.table.map(function (x) { return x.max; }));
    var removed = f.rows.below + f.rows.above;

    $("p1-text").innerHTML =
      "<p>The data sheet warns that some prices are impossible, and they are: the recorded prices run from " +
      fmt.usd(Math.min.apply(null, ds.col.price)) + " to " + fmt.usd(highest) + ". I used one rule wherever a question does not say otherwise: " +
      "keep sales priced from " + strong(fmt.usd(f.priceMin) + " to " + fmt.usd(f.priceMax)) + ", both ends included. " +
      "It is a rule about scope, not a claim that every other price is wrong; some of the sales above it may be real luxury homes. " +
      "It removes " + strong(fmt.num(removed) + " of " + fmt.num(f.rows.all) + " rows") + ": " + fmt.num(f.rows.below) + " below the range and " +
      fmt.num(f.rows.above) + " above it.</p>" +
      "<p>How much that matters depends on the statistic. Means move a lot. In " + esc(top.name) + " the mean sale price is " +
      strong(fmt.usd0(eff.meanAll)) + " with all rows and " + strong(fmt.usd0(eff.meanValid)) + " with valid prices, and the city’s rank by mean falls from " +
      rank.rankAll + " to " + rank.rankValid + " of " + r3.table.length + ". One sale recorded at " + fmt.usd(cause.largest[0].price) +
      " does most of that. Without that single row the mean would already be " + fmt.usd0(cause.meanWithoutLargest) +
      ", and the gap between mean and median would be " + fmt.pct(cause.gapPctWithoutLargest) + " instead of " + fmt.pct(top.gapPct) +
      (cause.gapPctWithoutLargest < next.gapPct ? ", which would put " + esc(top.name) + " behind " + esc(next.name) + " (" + fmt.pct(next.gapPct) + ") in Q2" : "") + ".</p>" +
      "<p>Medians barely move. The largest change in any city’s median is in " + esc(fmt.list(Compute.names(big))) + ": " +
      strong(fmt.usd(big[0].medianAll)) + " with all rows and " + strong(fmt.usd(big[0].medianValid)) + " with valid prices, a change of " +
      fmt.pct(Math.abs(big[0].medianChangePct)) + ". In " + (pr.table.length - pr.citiesWithMedianChange) + " of the " + pr.table.length +
      " cities the median does not change at all. That is why this site reports medians unless a question asks for a mean, " +
      "and why the rule matters most for Q2, Q3 and any average.</p>";

    var rows = pr.table.filter(function (x) { return x.removed > 0; })
      .sort(function (a, b) { return b.meanChangeAbsPct - a.meanChangeAbsPct; });
    App.table("p1-table", [
      { head: "City", cell: function (x) { return esc(x.name); } },
      { head: "Rows removed (below, above)", cell: function (x) { return x.removed + " (" + x.below + ", " + x.above + ")"; } },
      { head: "Mean, all rows", cell: function (x) { return fmt.usd0(x.meanAll); } },
      { head: "Mean, valid prices", cell: function (x) { return fmt.usd0(x.meanValid); } },
      { head: "Change in mean", cell: function (x) { return fmt.pctSigned(x.meanChangePct); } },
      { head: "Median, all rows", cell: function (x) { return fmt.usd(x.medianAll); } },
      { head: "Median, valid prices", cell: function (x) { return fmt.usd(x.medianValid); } },
      { head: "Change in median", cell: function (x) { return fmt.pctSigned(x.medianChangePct); } }
    ], rows, function (x) { return x.name === top.name; });
    $("p1-table-note").textContent = "The " + rows.length + " cities that lose at least one row to the price rule, largest change in mean first. " +
      "The other " + (pr.table.length - rows.length) + " cities lose no rows, so nothing changes for them.";

    // P2: the number of values compared with the pandas answer key (every group of the check except the Explore self-checks).
    var c = App.check, count = null;
    if (c && c.by_group && c.failed === 0) {
      count = 0;
      Object.keys(c.by_group).forEach(function (g) { if (g !== "Explore") count += c.by_group[g].pass; });
    }
    $("p2-count").textContent = count === null ? "every value" : "all " + fmt.num(count) + " values";

    // Word counts, shown so the 150 to 300 word limit can be checked.
    var words = function (id) { return $(id).innerText.trim().split(/\s+/).length; };
    $("p1-words").textContent = fmt.num(words("p1-text")) + " words";
    $("p2-words").textContent = fmt.num(words("p2-text")) + " words";
  });
})();
