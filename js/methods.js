/* methods.js: the Data and methods section. The rules are written out in index.html;
   this file fills in the counts, which come from js/compute.js and site_data/check.json. */
(function () {
  "use strict";
  var $ = App.$, fmt = App.fmt, esc = App.esc;

  App.register(function () {
    var ds = App.ds, f = App.facts, m = Compute.methodsFacts(ds), ef = Compute.exploreFacts(ds);
    var put = function (id, text) { $(id).textContent = text; };

    put("m-price", "A valid price is a sale price from " + fmt.usd(f.priceMin) + " to " + fmt.usd(f.priceMax) + ", both ends included. " +
      "Of the " + fmt.num(f.rows.all) + " rows, " + fmt.num(f.rows.validPrice) + " have a valid price; the rule leaves out " +
      fmt.num(f.rows.below) + " below the range and " + fmt.num(f.rows.above) + " above it. " +
      "It is a rule about scope: it removes clear errors and a few very high sales, some of which may be real. " +
      "Q2, Q3 and Q9 use all rows, as those questions say. Everything else, including the whole Explore section, uses valid prices only. " +
      "In Q7, Q8, Q10 and the Explore price filter, any amount can be typed, and the calculation keeps it inside the valid range.");
    put("m-places", "A city is the city and state together, such as Champaign, IL (" + f.cities + " cities). " +
      "A campus area is the dataset’s university column, the nearest campus by straight-line distance (" + f.campusAreas + " campus areas). " +
      "Every city in this data falls inside one campus area.");
    put("m-dom", "Days on market is the contract date minus the list date, in days. It is computed only for rows that have both dates: " +
      fmt.num(m.domAll) + " of all rows, and " + fmt.num(m.domValid) + " of the rows with a valid price. " +
      "A row missing either date has no days on market; it is never counted as zero. Year and month always come from the sale date; " +
      fmt.num(m.blanks.year.all) + " rows have no sale date and are left out of anything by year or month.");
    put("m-missing", "A blank is unknown. It is never turned into zero or into “No”. " +
      "Each median uses the rows that have that value: living area is blank on " + fmt.num(m.blanks.sqft.valid) + " valid-price sales, " +
      "and price per square foot also leaves out the " + fmt.num(m.zeroSqft) + " rows whose living area is recorded as 0. " +
      "In the home feature filter, Unknown is its own choice: basement is not reported on " + fmt.num(ef.basement.blank) +
      " valid-price sales and fireplace on " + fmt.num(ef.fireplace.blank) + "; garage is always reported. " +
      "A range filter (living area, year built, distance) with no limit keeps sales where the value is blank; once it is narrowed, those sales are left out, " +
      "and the text under each slider gives the count.");
    put("m-median", "The median is used unless a question asks for the mean. With an even number of sales, the median is the average of the two middle values, " +
      "which is why a median can end in 50 cents. When cities or campus areas tie, all of them are reported, and ties are tested on unrounded values.");
    put("m-dedupe", "Rows are never removed for sharing a street address. The listing id is the key, and all " + fmt.num(m.uniqueIds) +
      " ids are different. Rows that share an address are mostly separate units in the same building, so removing them would delete real sales.");
    var tax = Compute.q6(ds);
    put("m-tax", "Q6 adds up the annual tax and the sale price in each campus area and divides the first total by the second. It uses the " +
      fmt.num(tax.rowsUsed) + " rows with a valid price and a tax amount above $0 and below 10% of the sale price. " +
      "That leaves out blank tax amounts (" + fmt.num(m.blanks.tax.valid) + " valid-price sales) and a few amounts that are plainly errors.");
    // The cities named in the data sheet's own table of medians (docs/data_description_sheet.md).
    var SHEET_CITIES = ["Gainesville, FL", "Madison, WI", "Lafayette, IN", "Ann Arbor, MI", "Athens, GA", "Charlottesville, VA",
      "Chapel Hill, NC", "Champaign, IL", "Iowa City, IA", "West Lafayette, IN", "State College, PA", "Urbana, IL", "Davis, CA", "Middleton, WI"];
    var diff = Compute.floorMedians(ds, 1000).filter(function (r) { return r.differs && SHEET_CITIES.indexOf(r.name) !== -1; });
    put("m-sheet", "The data description sheet lists medians for " + SHEET_CITIES.length + " cities, computed with a different rule (sales of $1,000 or more, with no upper limit). " +
      "Under that rule " + diff.length + (diff.length === 1 ? " city has" : " cities have") + " a slightly different median from Q1: " +
      diff.map(function (r) { return r.name + " (" + fmt.usd(r.floorMedian) + " there, " + fmt.usd(r.validMedian) + " here)"; }).join("; ") + ".");
    $("m-cite").textContent = ds.meta.citation;

    var c = App.check, text;
    if (c && c.by_group && c.failed === 0) {
      var keyCount = 0;
      Object.keys(c.by_group).forEach(function (g) { if (g !== "Explore") keyCount += c.by_group[g].pass; });
      text = "The last run made " + fmt.num(c.comparisons) + " comparisons and all of them passed: " + fmt.num(keyCount) +
        " values for Q1 to Q10 against the answer key, and " + fmt.num(c.comparisons - keyCount) + " checks of the Explore calculations.";
    } else {
      text = "The result of the last run is recorded in the session record.";
    }
    put("m-check-count", text);
  });
})();
