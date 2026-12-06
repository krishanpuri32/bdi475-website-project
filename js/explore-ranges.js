/* explore-ranges.js: Feature 3, range filters with a two-handle slider and number boxes that stay in sync.
   Living area, year built and distance to campus.

   How a range maps to the filter (see filterRows in js/compute.js):
   - A handle at the end of the slider, or an empty box, means "no limit on that side".
   - With no limit on either side, sales where the value is blank are kept.
     As soon as either side has a limit, they are left out.
   - The boxes accept any amount. The living-area slider stops at a working top value,
     because a few listings report impossible sizes; a larger maximum can be typed. */
(function () {
  "use strict";
  var $ = App.$, fmt = App.fmt, Explore = App.explore;

  // top: where the slider stops. For living area this is below the largest value in the data.
  var RANGES = [
    { key: "sqft", label: "Living area", unit: " sq ft", step: 100, top: 8000, format: fmt.num, what: "living area" },
    { key: "built", label: "Year built", unit: "", step: 1, format: String, what: "year built" },
    { key: "miles", label: "Distance to campus", unit: " miles", step: 0.5, format: fmt.dec, what: "distance to campus" }
  ];
  Explore.ranges = RANGES;

  function build(r) {
    var facts = Compute.exploreFacts(App.ds)[r.key];
    r.dataMin = facts.min; r.dataMax = facts.max; r.blank = facts.blank;
    // The slider runs over whole steps that cover the data, or stops early at r.top.
    r.sMin = Math.floor(facts.min / r.step) * r.step;
    r.sMax = r.top && r.top < facts.max ? r.top : Math.ceil(facts.max / r.step) * r.step;
    r.capped = r.sMax < facts.max;
    r.minKey = r.key + "Min"; r.maxKey = r.key + "Max";
    var id = "ex-" + r.key;
    var box = document.createElement("fieldset");
    box.className = "range";
    box.innerHTML =
      "<legend>" + App.esc(r.label + (r.unit ? " (" + r.unit.trim() + ")" : "")) + "</legend>" +
      '<div class="dual">' +
        '<div class="dual-track"><div class="dual-fill" id="' + id + '-fill"></div></div>' +
        '<input type="range" id="' + id + '-lo" aria-label="' + r.label + ', minimum" min="' + r.sMin + '" max="' + r.sMax + '" step="' + r.step + '">' +
        '<input type="range" id="' + id + '-hi" aria-label="' + r.label + ', maximum" min="' + r.sMin + '" max="' + r.sMax + '" step="' + r.step + '">' +
      "</div>" +
      '<div class="range-ends"><span>' + r.format(r.sMin) + "</span><span>" + r.format(r.sMax) + (r.capped ? " or more" : "") + "</span></div>" +
      '<div class="range-boxes">' +
        '<label for="' + id + '-min">Minimum<input type="number" id="' + id + '-min" step="' + r.step + '" placeholder="Any" inputmode="decimal"></label>' +
        '<label for="' + id + '-max">Maximum<input type="number" id="' + id + '-max" step="' + r.step + '" placeholder="Any" inputmode="decimal"></label>' +
      "</div>" +
      '<p class="range-read" id="' + id + '-read"></p>' +
      '<p class="note range-note" id="' + id + '-note" aria-live="polite"></p>';
    $("ex-range-" + r.key).appendChild(box);

    var lo = $(id + "-lo"), hi = $(id + "-hi");
    var setNote = function (text) { r.note = text || ""; };

    // Dragging a handle (or moving it with the arrow keys) updates the filter and so the boxes.
    lo.addEventListener("input", function () {
      var v = Math.min(+lo.value, +hi.value);
      setNote("");
      var patch = {};
      patch[r.minKey] = v <= r.sMin ? null : v;
      Explore.set(patch);
    });
    hi.addEventListener("input", function () {
      var v = Math.max(+hi.value, +lo.value);
      setNote("");
      var patch = {};
      patch[r.maxKey] = v >= r.sMax ? null : v;
      Explore.set(patch);
    });

    // Typing in a box updates the filter and so the handles. Entries that cannot apply are corrected, with a note.
    var typed = function () {
      var a = App.readNumber(id + "-min"), b = App.readNumber(id + "-max"), notes = [];
      if (a !== null && a <= r.dataMin) {
        notes.push(r.format(a) + " is at or below the lowest " + r.what + " in the data (" + r.format(r.dataMin) + "), so no minimum is applied.");
        a = null;
      }
      if (b !== null && b >= r.dataMax) {
        notes.push(r.format(b) + " is at or above the highest " + r.what + " in the data (" + r.format(r.dataMax) + "), so no maximum is applied.");
        b = null;
      }
      if (a !== null && a > r.dataMax) {
        notes.push("The minimum was above the highest " + r.what + " in the data (" + r.format(r.dataMax) + "), so it was cleared.");
        a = null;
      }
      if (b !== null && b < r.dataMin) {
        notes.push("The maximum was below the lowest " + r.what + " in the data (" + r.format(r.dataMin) + "), so it was cleared.");
        b = null;
      }
      if (a !== null && b !== null && a > b) {
        notes.push("The minimum was above the maximum, so the two were swapped.");
        var swap = a; a = b; b = swap;
      }
      setNote(notes.join(" "));
      var patch = {};
      patch[r.minKey] = a; patch[r.maxKey] = b;
      Explore.set(patch);
      // The boxes show the corrected values even though one of them still has the keyboard focus.
      $(id + "-min").value = a === null ? "" : a;
      $(id + "-max").value = b === null ? "" : b;
    };
    $(id + "-min").addEventListener("change", typed);
    $(id + "-max").addEventListener("change", typed);
  }

  App.onReady(function () { RANGES.forEach(build); });

  // Handles, boxes and the text under them follow the filter state.
  Explore.addPart(function () {
    var s = Explore.state;
    RANGES.forEach(function (r) {
      var id = "ex-" + r.key, a = s[r.minKey], b = s[r.maxKey];
      var clamp = function (v) { return Math.max(r.sMin, Math.min(r.sMax, v)); };
      var loPos = a === null ? r.sMin : clamp(a), hiPos = b === null ? r.sMax : clamp(b);
      var lo = $(id + "-lo"), hi = $(id + "-hi");
      lo.value = loPos; hi.value = hiPos;
      // When both handles sit in the upper half, the lower one goes on top so it can still be grabbed.
      lo.style.zIndex = loPos > (r.sMin + r.sMax) / 2 ? 3 : 1;
      var span = r.sMax - r.sMin;
      $(id + "-fill").style.left = (loPos - r.sMin) / span * 100 + "%";
      $(id + "-fill").style.right = (r.sMax - hiPos) / span * 100 + "%";
      Explore.show(id + "-min", a);
      Explore.show(id + "-max", b);
      lo.setAttribute("aria-valuetext", a === null ? "no minimum" : r.format(a) + r.unit);
      hi.setAttribute("aria-valuetext", b === null ? "no maximum" : r.format(b) + r.unit);
      var open = a === null && b === null;
      var words = open ? "Any " + r.what
        : (a !== null && b !== null ? r.format(a) + " to " + r.format(b) : a !== null ? r.format(a) + " or more" : "Up to " + r.format(b)) + r.unit;
      var blanks = r.blank === 0 ? "Every sale has a " + r.what + "."
        : fmt.sales(r.blank) + (r.blank === 1 ? " has" : " have") + " no " + r.what + " on record; " +
          (open ? (r.blank === 1 ? "it is" : "they are") + " included until this range is narrowed."
                : (r.blank === 1 ? "it is" : "they are") + " left out while this range is narrowed.");
      $(id + "-read").innerHTML = App.strong(words) + ". " + App.esc(blanks);
      var note = r.note || "";
      if (b !== null && b > r.sMax) note += (note ? " " : "") + "The slider stops at " + r.format(r.sMax) + "; the typed maximum of " + r.format(b) + " is used.";
      if (a !== null && a > r.sMax) note += (note ? " " : "") + "The slider stops at " + r.format(r.sMax) + "; the typed minimum of " + r.format(a) + " is used.";
      $(id + "-note").textContent = note;
    });
  });
  // A reset also clears the correction notes.
  var plainReset = Explore.reset;
  Explore.reset = function () { RANGES.forEach(function (r) { r.note = ""; }); plainReset(); };
})();
