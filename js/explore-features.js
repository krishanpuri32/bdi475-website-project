/* explore-features.js: Feature 4, the home feature filter (garage, basement, fireplace).
   Each has Any, Yes, No and Unknown. A blank in the data is Unknown, never No.
   The number beside each choice is how many sales it would give with the other filters as they are. */
(function () {
  "use strict";
  var $ = App.$, fmt = App.fmt, Explore = App.explore;
  var CHOICES = [["any", "Any"], ["yes", "Yes"], ["no", "No"], ["unknown", "Unknown"]];

  App.onReady(function () {
    Compute.FEATURES.forEach(function (k) {
      var el = $("ex-" + k);
      CHOICES.forEach(function (c) {
        var o = document.createElement("option");
        o.value = c[0]; o.textContent = c[1];
        el.appendChild(o);
      });
      el.addEventListener("change", function () {
        var patch = {};
        patch[k] = this.value;
        Explore.set(patch);
      });
    });
  });

  Explore.addPart(function () {
    var counts = Compute.featureCounts(App.ds, Explore.state), facts = Compute.exploreFacts(App.ds);
    Compute.FEATURES.forEach(function (k) {
      var el = $("ex-" + k);
      CHOICES.forEach(function (c, i) { el.options[i].textContent = c[1] + " (" + fmt.num(counts[k][c[0]]) + ")"; });
      Explore.show("ex-" + k, Explore.state[k]);
    });
    var parts = Compute.FEATURES.map(function (k) {
      return facts[k].blank ? fmt.num(facts[k].blank) + " for " + k : "none for " + k;
    });
    $("ex-feature-note").textContent = "Unknown means the listing did not say. It is kept apart from No. " +
      "Sales with a valid price where the feature is not reported: " + parts.join(", ") + ".";
  });
})();
