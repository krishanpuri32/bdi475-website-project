/* explore-features.js: Feature 4, the home feature filter (garage, basement, fireplace).
   Each has Any, Yes, No and Unknown. A blank in the data is Unknown, never No.
   The number beside each choice is how many sales it would give with the other filters as they are. */
(function () {
  "use strict";
  var $ = App.$, fmt = App.fmt, Explore = App.explore;
  var CHOICES = [["any", "Any"], ["yes", "Yes"], ["no", "No"], ["unknown", "Unknown"]];

  // Each feature is a row of four buttons (radio buttons underneath, so the arrow keys move between them).
  App.onReady(function () {
    $("ex-features").innerHTML = Compute.FEATURES.map(function (k) {
      var name = k.charAt(0).toUpperCase() + k.slice(1);
      return '<fieldset class="seg-field"><legend>' + name + '</legend><div class="seg" id="ex-' + k + '">' +
        CHOICES.map(function (c) {
          return '<label class="seg-item"><input type="radio" name="ex-' + k + '" value="' + c[0] + '">' +
            '<span class="seg-face"><span class="seg-name">' + c[1] + '</span><span class="seg-count"></span></span></label>';
        }).join("") + "</div></fieldset>";
    }).join("");
    Compute.FEATURES.forEach(function (k) {
      $("ex-" + k).addEventListener("change", function (ev) {
        var patch = {};
        patch[k] = ev.target.value;
        Explore.set(patch);
      });
    });
  });

  Explore.addPart(function () {
    var counts = Compute.featureCounts(App.ds, Explore.state), facts = Compute.exploreFacts(App.ds);
    Compute.FEATURES.forEach(function (k) {
      var items = $("ex-" + k).querySelectorAll(".seg-item");
      CHOICES.forEach(function (c, i) {
        var input = items[i].querySelector("input");
        input.checked = Explore.state[k] === c[0];
        items[i].querySelector(".seg-count").textContent = fmt.num(counts[k][c[0]]);
        input.setAttribute("aria-label", c[1] + ", " + fmt.sales(counts[k][c[0]]));
      });
    });
    var parts = Compute.FEATURES.map(function (k) {
      return facts[k].blank ? fmt.num(facts[k].blank) + " for " + k : "none for " + k;
    });
    $("ex-feature-note").textContent = "Unknown means the listing did not say. It is kept apart from No. " +
      "Sales with a valid price where the feature is not reported: " + parts.join(", ") + ".";
  });
})();
