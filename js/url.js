/* url.js: Feature 5, shareable filters. Loaded last.
   Every setting is written to the page address as it changes, with short readable names, and
   settings still at their default are left out. Opening an address applies its settings before
   the first drawing. Values that are unknown or malformed are ignored. */
(function () {
  "use strict";
  var $ = App.$, Explore = App.explore, ds = null;
  var params = [];   // { key, get() -> text or null when at its default, set(text) }
  var add = function (key, get, set) { params.push({ key: key, get: get, set: set }); };

  var number = function (text) {
    if (text === "" || text === null) return null;
    var n = Number(text);
    return isFinite(n) && n >= 0 ? n : undefined;   // undefined = not usable
  };
  var patch = {};   // Explore filter settings read from the address, applied together

  // ----- Explore filters -----
  ["city", "campus"].forEach(function (type) {
    add(type, function () { var l = Explore.state.loc; return l && l.type === type ? Explore.locName(l) : null; },
      function (text) {
        var code = (type === "city" ? ds.cities : ds.campusAreas).indexOf(text);
        if (code !== -1) patch.loc = { type: type, code: code };
      });
  });
  add("year", function () { return Explore.state.year; }, function (text) {
    if (App.facts.years.indexOf(+text) !== -1) patch.year = +text;
  });
  add("beds", function () { return Explore.state.beds; }, function (text) {
    var n = +text;
    if (Math.floor(n) === n && n >= 1 && n <= Compute.BEDS_OR_MORE) patch.beds = n;
  });
  [["pmin", "priceMin"], ["pmax", "priceMax"]].forEach(function (p) {
    add(p[0], function () { return Explore.state[p[1]]; }, function (text) {
      var n = number(text);
      if (n !== undefined && n !== null) patch[p[1]] = n;
    });
  });
  // Ranges are written as "1500-2500", "1500-" (no maximum) or "-2500" (no minimum).
  Explore.ranges.forEach(function (r) {
    add(r.key, function () {
      var a = Explore.state[r.minKey], b = Explore.state[r.maxKey];
      return a === null && b === null ? null : (a === null ? "" : a) + "-" + (b === null ? "" : b);
    }, function (text) {
      var m = /^(\d*\.?\d*)-(\d*\.?\d*)$/.exec(text);
      if (!m) return;
      var a = number(m[1]), b = number(m[2]);
      if (a === undefined || b === undefined) return;
      if (a !== null && b !== null && a > b) { var swap = a; a = b; b = swap; }
      // The same rule as the boxes: a limit at or beyond the data's own end is no limit.
      if (a !== null && a <= r.dataMin) a = null;
      if (b !== null && b >= r.dataMax) b = null;
      patch[r.minKey] = a; patch[r.maxKey] = b;
    });
  });
  Compute.FEATURES.forEach(function (k) {
    add(k, function () { return Explore.state[k] === "any" ? null : Explore.state[k]; }, function (text) {
      if (text === "yes" || text === "no" || text === "unknown") patch[k] = text;
    });
  });

  // ----- map markers, comparison pair, table -----
  add("map", function () { return Explore.mapMode === "campus" ? "campus" : null; },
    function (text) { if (text === "campus") Explore.mapMode = "campus"; });
  [0, 1].forEach(function (i) {
    add(i ? "b" : "a", function () {
      return Explore.sameLoc(Explore.pair[i], Explore.defaultPair()[i]) ? null : Explore.locName(Explore.pair[i]);
    }, function (text) {
      var loc = Explore.locByName(text);
      if (loc) Explore.pair[i] = loc;
    });
  });
  add("rows", function () { return Explore.tableBy === "campus" ? "campus" : null; },
    function (text) { if (text === "campus") Explore.tableBy = "campus"; });
  add("sort", function () {
    var s = Explore.tableSort;
    return s.key === "name" && s.dir === "asc" ? null : s.key + "." + s.dir;
  }, function (text) {
    var m = /^(\w+)\.(asc|desc)$/.exec(text);
    if (m && Explore.tableColumns.indexOf(m[1]) !== -1) Explore.tableSort = { key: m[1], dir: m[2] };
  });

  // ----- the controls of Q7 to Q10 -----
  // A box is written when it differs from the value it starts with; an emptied box is written as "key=".
  function box(key, id) {
    add(key, function () { var el = $(id); return el.value === el.defaultValue ? null : el.value; },
      function (text) { if (number(text) !== undefined) $(id).value = text; });
  }
  // A list is written by the visible name of the chosen item.
  var listDefault = {};
  function list(key, id) {
    add(key, function () {
      var el = $(id);
      return el.value === listDefault[id] ? null : el.selectedOptions[0].textContent;
    }, function (text) {
      var el = $(id);
      for (var i = 0; i < el.options.length; i++) if (el.options[i].textContent === text) el.value = el.options[i].value;
    });
  }
  box("q7", "q7-beds");
  box("q8min", "q8-min"); box("q8max", "q8-max");
  list("q9city", "q9-city"); list("q9year", "q9-year");
  list("q10campus", "q10-campus"); box("q10budget", "q10-budget"); box("q10beds", "q10-beds");

  // ----- theme (applied by js/theme.js before the page draws; only written here) -----
  add("theme", function () { return Theme.chosen(); }, function () {});

  // ----- write -----
  function address() {
    var q = new URLSearchParams();
    params.forEach(function (p) {
      var v = p.get();
      if (v !== null && v !== undefined) q.set(p.key, v);
    });
    var text = q.toString();
    return window.location.pathname + (text ? "?" + text : "") + window.location.hash;
  }
  function write() {
    try { window.history.replaceState(null, "", address()); } catch (e) { /* some embedded viewers block this */ }
  }

  // ----- read: once, after the lists are filled and before the first drawing -----
  App.onReady(function () {
    ds = App.ds;
    ["q9-city", "q9-year", "q10-campus"].forEach(function (id) { listDefault[id] = $(id).value; });
    var q;
    try { q = new URLSearchParams(window.location.search); } catch (e) { return; }
    params.forEach(function (p) {
      if (!q.has(p.key)) return;
      try { p.set(q.get(p.key)); } catch (e) { /* a value that cannot be used is ignored */ }
    });
    // A selected place decides which kind of marker the map shows.
    if (patch.loc) Explore.mapMode = patch.loc.type;
    Explore.load(patch);
    App.onStateChange(write);
    write();   // tidies the address: unknown names and unusable values drop out

    var btn = $("copy-link"), status = $("copy-status");
    btn.addEventListener("click", function () {
      var link = window.location.origin + address();
      var done = function () { status.textContent = "Link copied. Anyone who opens it sees this same view."; };
      var failed = function () { status.textContent = "Could not copy automatically. Copy the address from your browser's address bar instead."; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, failed);
      else failed();
      window.setTimeout(function () { status.textContent = ""; }, 6000);
    });
  });
  App.address = address;
})();
