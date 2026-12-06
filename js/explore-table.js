/* explore-table.js: Feature 7, the sortable results table.
   One row per city (or per campus area) under the current filters, from Compute.groupTable.
   Column headers are buttons: a click sorts by that column, a second click reverses it.
   Places with no matching sales show a dash and always sort last. */
(function () {
  "use strict";
  var $ = App.$, fmt = App.fmt, esc = App.esc, Explore = App.explore;
  var dash = "–";
  var num = function (f) { return function (v) { return v === null ? dash : f(v); }; };

  var COLUMNS = [
    { key: "name", head: { city: "City", campus: "Campus area" }, text: true, cell: function (r) { return esc(r.name); } },
    { key: "partner", head: { city: "Campus area", campus: "Cities" }, text: true, cell: function (r) { return esc(r.partner); } },
    { key: "sales", head: "Sales", cell: function (r) { return r.sales ? fmt.num(r.sales) : dash; } },
    { key: "medianPrice", head: "Median price", cell: function (r) { return num(fmt.usd)(r.medianPrice); } },
    { key: "meanPrice", head: "Mean price", cell: function (r) { return num(fmt.usd0)(r.meanPrice); } },
    { key: "medianDom", head: "Median days on market", cell: function (r) { return num(fmt.dec)(r.medianDom); } },
    { key: "medianSqft", head: "Median living area (sq ft)", cell: function (r) { return num(fmt.num)(r.medianSqft); } },
    { key: "medianMiles", head: "Median miles to campus", cell: function (r) { return num(fmt.dec)(r.medianMiles); } }
  ];
  Explore.tableColumns = COLUMNS.map(function (c) { return c.key; });
  Explore.tableBy = "city";                          // "city" or "campus"
  Explore.tableSort = { key: "name", dir: "asc" };   // dir: "asc" or "desc"
  Explore.setTable = function (patch) {
    if (patch.by) Explore.tableBy = patch.by === "campus" ? "campus" : "city";
    if (patch.sort) Explore.tableSort = patch.sort;
    Explore.render();
    App.stateChanged();
  };

  // Inline icons: both directions faint when the column is not sorted, one solid arrow when it is.
  var ICONS = {
    none: '<svg class="sort-icon" viewBox="0 0 12 16" width="12" height="16" aria-hidden="true"><path d="M6 2 2.5 6.5h7z" opacity=".35"/><path d="M6 14 2.5 9.5h7z" opacity=".35"/></svg>',
    asc: '<svg class="sort-icon is-on" viewBox="0 0 12 16" width="12" height="16" aria-hidden="true"><path d="M6 2 1.5 8h3v6h3V8h3z"/></svg>',
    desc: '<svg class="sort-icon is-on" viewBox="0 0 12 16" width="12" height="16" aria-hidden="true"><path d="M6 14 1.5 8h3V2h3v6h3z"/></svg>'
  };

  function sorted(rows) {
    var key = Explore.tableSort.key, sign = Explore.tableSort.dir === "desc" ? -1 : 1;
    var col = COLUMNS.filter(function (c) { return c.key === key; })[0];
    return rows.slice().sort(function (a, b) {
      // No sales, or no value in this column: always at the bottom, whichever way the column is sorted.
      var aNone = a.sales === 0 || a[key] === null, bNone = b.sales === 0 || b[key] === null;
      if (aNone !== bNone) return aNone ? 1 : -1;
      var d = aNone ? 0 : col.text ? a[key].localeCompare(b[key]) : a[key] - b[key];
      return d * sign || a.name.localeCompare(b.name);
    });
  }

  App.onReady(function () {
    ["city", "campus"].forEach(function (by) {
      $("ex-table-" + by).addEventListener("change", function () { if (this.checked) Explore.setTable({ by: by }); });
    });
    // One listener for all header buttons, which are rebuilt on every draw.
    $("ex-table").addEventListener("click", function (ev) {
      var btn = ev.target.closest("button[data-sort]");
      if (!btn) return;
      var key = btn.getAttribute("data-sort"), s = Explore.tableSort;
      Explore.setTable({ sort: { key: key, dir: s.key === key && s.dir === "asc" ? "desc" : "asc" } });
      // Keep the keyboard focus on the same header after the table is rebuilt.
      var again = $("ex-table").querySelector('button[data-sort="' + key + '"]');
      if (again) again.focus();
    });
  });

  Explore.addPart(function () {
    var by = Explore.tableBy, s = Explore.tableSort;
    $("ex-table-" + by).checked = true;
    var rows = sorted(Compute.groupTable(App.ds, Explore.rows(), by));
    var headText = function (c) { return typeof c.head === "string" ? c.head : c.head[by]; };
    var head = COLUMNS.map(function (c) {
      var on = s.key === c.key;
      return '<th scope="col" aria-sort="' + (on ? (s.dir === "asc" ? "ascending" : "descending") : "none") + '">' +
        '<button type="button" class="sort-btn" data-sort="' + c.key + '">' + esc(headText(c)) + ICONS[on ? s.dir : "none"] + "</button></th>";
    }).join("");
    var body = rows.map(function (r) {
      var selected = Explore.sameLoc(Explore.state.loc, { type: r.type, code: r.code });
      return "<tr" + (selected ? ' class="is-answer"' : "") + (r.sales ? "" : ' data-empty="1"') + ">" +
        COLUMNS.map(function (c) { return "<td>" + c.cell(r) + "</td>"; }).join("") + "</tr>";
    }).join("");
    var current = COLUMNS.filter(function (c) { return c.key === s.key; })[0];
    $("ex-table").innerHTML = '<div class="table-scroll table-box" tabindex="0" role="region" aria-label="Results table"><table class="sortable">' +
      "<thead><tr>" + head + "</tr></thead><tbody>" + body + "</tbody></table></div>" + App.scrollHint;
    var none = rows.filter(function (r) { return r.sales === 0; }).length;
    $("ex-table-note").textContent = "Sorted by " + headText(current).toLowerCase() + ", " +
      (s.dir === "asc" ? (current.text ? "A to Z" : "lowest first") : (current.text ? "Z to A" : "highest first")) +
      ". Select a column heading to sort by it; select it again to reverse the order." +
      (none ? " " + none + (none === 1 ? " place has" : " places have") + " no matching sales, shown with a dash at the bottom." : "");
  });
})();
