Model: Claude Fable 5.2 (model ID `claude-fable-5-2`), running in Claude Code on Krishan's own computer (local).

# S4 output: site data, page scaffold, Q1 to Q10, number check

## DATE | GOAL | MODEL

- **Date:** 2026-12-05
- **Goal:** Build the site data file, the new main page and Q1 to Q10 with charts, and check every number against the pandas answer key.
- **Model:** Claude Fable 5.2 (`claude-fable-5-2`), Claude Code, local.
- **Result:** Done. All 832 comparisons with the answer key pass. Nothing under `data/` was touched.

## COMMANDS RUN

All from the repository root.

| Command | Why |
|---|---|
| `.venv/bin/python scripts/build_site_data.py` | Writes `site_data/sales.json`. Run several times; the output was byte-identical each time (`git status` clean after the reruns). |
| `node scripts/check_answers.js` | The number check. Run after every group of questions. Final result: 832 passed, 0 failed. |
| `.venv/bin/python scripts/answer_key.py` | Reran Cowork's answer key script to confirm `docs/answer_key.json` is what the script produces. It rewrote the file with no change (`git status` clean). |
| `git diff --stat 7bb60ef -- site_data/model.json site_data/comps.json` | Confirms the two estimator files are unchanged. No output, so no difference. |
| A local test server and headless Chrome, driven by a throwaway script kept outside the repository | To load `index.html` and `estimator.html` at 1100, 768 and 375 pixels wide, read the browser console, take screenshots of every chart, and type settings into the Q7 to Q10 controls. Used only for my own checking; nothing from it is in the repository. |
| `curl` of the ECharts file from the CDN, then `openssl dgst -sha384` on the downloaded copy | To confirm the pinned URL works and to compute the integrity hash written in `index.html`. |
| `git add`, `git commit`, `git mv`, `git push`, `gh run list` | One commit per unit of work, one push at the end. |

## OUTPUTS

### Files

| File | Size | What it is |
|---|---:|---|
| `site_data/sales.json` | 3,200,321 bytes (3.20 MB; 948,730 bytes gzipped) | All 35,442 rows, 19 columns, one array per column. Made by `scripts/build_site_data.py`. |
| `scripts/build_site_data.py` | 6,978 bytes | Makes the file above. Standard library only. |
| `js/compute.js` | 16,166 bytes | Every calculation for Q1 to Q10. No page code. Runs in the browser and in Node. |
| `scripts/check_answers.js` | 10,011 bytes | The number check. |
| `index.html` | 11,872 bytes | The new main page. |
| `css/style.css` | about 5 KB | Styles. Colors are custom properties, with dark values already defined. |
| `js/app.js` | about 13 KB | Loading, number formatting, chart helpers, intro text. |
| `js/questions.js` | about 33 KB | The ten question sections: written answer, chart and table of values for each. |
| `estimator.html` | 12,539 bytes | The Part 1 estimator, moved from `index.html`, plus one link back to the main page. |
| `docs/sessions/README.md`, `S4_directive.md`, `S4_output.md` | | The session record. |
| `CLAUDE.md`, `scripts/README.md` | | Updated for the new script, the check and the rules for every number. |

Committed from Cowork without change: `scripts/answer_key.py`, `docs/answer_key.json`, `docs/final_project_assignment.md`.

### Report printed by `scripts/build_site_data.py`

```
Read 35,442 rows from data/college_town_home_sales.csv
Wrote site_data/sales.json: 3,200,321 bytes (3.20 MB)
Cities: 18   Campus areas: 11   Unique listing_id: 35,442
Blank (null) values per column:
  id              0
  city            0
  campus          0
  lat             0
  lon             0
  miles           0
  year            6
  month           6
  day             6
  dom         7,400
  price           0
  beds            0
  baths          14
  sqft          376
  built           1
  garage          0
  basement   14,226
  fireplace  10,007
  tax           597
Days on market computed on 28,042 rows; negative on 0; zero on 384
Prices from 10,000 to 5,000,000: 35,371; below: 40; above: 31
Cities whose sales fall in more than one campus area:
```

The last heading has nothing under it: no city has sales in more than one campus area.

### What is on the page

| Q | Answer shown at the default settings | Chart |
|---|---|---|
| Q1 | Davis, CA, $889,000 across 941 sales. Next Pittsboro, NC $876,985.50 and Chapel Hill, NC $734,000. Lowest Urbana, IL $229,900. | Horizontal bar, 18 cities |
| Q2 | Athens, GA: mean $491,377, median $370,000, gap 32.80%. Next Charlottesville, VA 29.29%. Cause: largest sale $81,510,000 on January 2, 2024, 8.2 times the second largest ($9,937,500). | Dumbbell (mean and median per city) |
| Q3 | 3 cities change rank: Athens, GA down 2 (9 to 11), Madison, WI up 1 (10 to 9), State College, PA up 1 (11 to 10). | Slope chart |
| Q4 | Largest increase: University of Illinois Urbana-Champaign, +7.55% ($245,000 to $263,500). Decreases: UC Davis −1.67%, UNC Chapel Hill −4.63%. | Diverging bar |
| Q5 | Slowest: University of Georgia, 27 days. Fastest: four-way tie at 7 days (Illinois, Michigan, Virginia, Wisconsin-Madison). 28,028 sales used. | Dot plot (lollipop) |
| Q6 | Highest: Illinois 1.93%. Lowest: Purdue 0.63%. 34,683 sales used. | Horizontal bar |
| Q7 (3 bedrooms) | Champaign, IL, $215,000 across 1,106 sales. | Horizontal bar with sale counts |
| Q8 ($200,000 to $400,000) | Three-way tie at 6 days: Champaign, IL; Madison, WI; Savoy, IL. | Horizontal bar with counts used |
| Q9 (Champaign, IL, 2025) | 717 sales; busiest month June with 86. | Column, January to December |
| Q10 (Illinois, $400,000, 3+ bedrooms) | 2,601 sales, median 2.8 miles. | Histogram with the median marked |

Chart types in use, read back from the running page: bar (Q1, Q4, Q6, Q7, Q8, Q9), scatter with a joining line (Q2), line (Q3), bar with scatter (Q5), custom histogram with a marker line (Q10). That is five different chart forms, so the "at least three" requirement is met.

Each section also has a "Table of values" that opens to show every number behind its chart.

### Checks in section ⑤ of the directive

| # | Check | Result |
|---|---|---|
| 1 | Number check passes on every key value | **Pass.** 832 of 832. Full list at the end of this file. |
| 2 | `index.html` loads with no console errors; Q7 to Q10 controls change text and chart | **Pass.** Console clean at 1100, 768 and 375 pixels wide. Settings tried in the browser are listed below. |
| 3 | `estimator.html` gives $250,589 and $164,942 to $355,081 for Champaign defaults; model files unchanged | **Pass.** Read from the page with Champaign, IL selected and the default inputs (1,800 sq ft, 3 beds, 2 baths, built 1990, 3 miles). `git diff` against `7bb60ef` shows no change to `model.json` or `comps.json`. |
| 4 | At least three chart types | **Pass.** Five, listed above. |
| 5 | Nothing under `data/` in `git status`; one commit per unit of work | **Pass.** |
| 6 | Actions run green and live page loads after the push | This file is committed before the push, so it cannot hold the result. The result is reported to Krishan at the end of the session and belongs in the S4 results note. |

Settings typed into the page's controls during check 2, with what the page showed:

| Setting | Page showed | Matches the key |
|---|---|---|
| Q7, 1 bedroom | Urbana, IL $82,500 across 5 sales; 15 of 18 cities have such a sale; Newberry, Pittsboro and Savoy shown as "no sales" | Yes |
| Q7, 8 bedrooms | Urbana, IL $297,000 across 1 sale; 6 of 18 cities | Yes |
| Q7, 17 bedrooms | "No sales with a valid price have exactly 17 bedrooms" and no chart | No key value; correct, since no row has 17 bedrooms |
| Q7, blank and 2.5 | "Enter a whole number of bedrooms to see the answer." | Not in the key |
| Q8, $400,000 to $400,000 | Iowa City, IA, 5 days across 10 sales | Yes |
| Q8, $0 to $150,000 | Two-way tie at 3 days: Chapel Hill, NC and West Lafayette, IN; note that the range used is $10,000 to $150,000 | Yes |
| Q8, $1,000,000 to $9,000,000 | Three-way tie at 7 days: Carrboro, NC; Charlottesville, VA; Madison, WI; note that the range used stops at $5,000,000 | Yes |
| Q8, both boxes blank | Five-way tie at 7 days: Ann Arbor, Carrboro, Champaign, Charlottesville, Madison; 28,028 sales | Yes (same as $10,000 to $5,000,000 in the key) |
| Q8, minimum above maximum | Plain message, no chart | Not in the key |
| Q9, Davis, CA, 2023 | 255 sales, busiest May with 40, January and February shown as 0 | Yes |
| Q9, Madison, WI, 2024 and Pittsboro, NC, 2026 | 1,674 sales, busiest August (195); 4 sales, busiest January (2) | Yes |
| Q10, Illinois, $250,000, 4+ | 329 sales, 2.4 miles | Yes |
| Q10, Michigan, $600,000, 2+ | 1,649 sales, 2.6 miles | Yes |
| Q10, UC Davis, $500,000, 3+ | 19 sales, 2 miles | Yes |
| Q10, UC Davis, $9,000,000, 1+ | 941 sales, 2 miles, with a note that a budget above $5,000,000 changes nothing | Yes |
| Q10, Illinois, $5,000, 1+ | "No sales near ... so there is no median distance" and no chart | Yes (0 sales) |

## DECISIONS

1. **`sales.json` is 3.20 MB, just over the "about 3 MB" aim.** I kept every column the directive listed at full precision, plus the day of the sale date, which Q2 needs to state the date of the largest sale. Getting under 3 MB would have meant rounding latitude and longitude or dropping `listing_id`. GitHub Pages sends the file compressed, at 0.95 MB, so the load is small either way.
2. **`build_site_data.py` uses only Python's standard library**, not pandas, so that the site data and the pandas answer key come from two separate readings of the CSV. If they agree, neither reading is the cause.
3. **The rules are applied in the browser, not in the data file.** The file keeps all rows so the page can answer "all rows" questions (Q2, Q3, Q9) and "valid price" questions from one file.
4. **Q5 uses the price rule** (28,028 rows), following the assignment's general rule. The directive notes the medians are the same either way.
5. **Q7 uses a number box, not a list.** The directive asked to "offer every value in the data (1 to 34)". A box accepts all of them and also any value a grader types that has no sales, which then shows a plain message. The page states the range of bedroom counts in the data.
6. **Blank boxes mean "no limit"** in Q8 and Q10, and the page says so. A blank or fractional bedroom count in Q7 asks for a whole number.
7. **Q8 and Q10 cut amounts to the valid price range inside `compute.js`**, and the page adds a sentence when that changed the range used. The boxes themselves accept any amount.
8. **Q2's cause sentence is computed**, including two things the directive did not ask for: how many times larger the top sale is than the second largest, and what the mean and gap would be without that one row. See DIRECTION CHANGES for what that showed.
9. **Percentages are shown with two decimals** (7.55%, 1.93%) everywhere, text and charts. The assignment grades at one decimal, and two decimals let a grader round for themselves and keep near-ties visibly apart. Medians show cents only when they have them ($876,985.50).
10. **Campus names are shortened on chart axes only** ("Illinois (UIUC)", "UNC Chapel Hill"), because the full names do not fit beside a bar on a phone. Text, tooltips and tables use the full name.
11. **Chart titles are HTML headings above each chart**, not text drawn inside the chart, so they wrap on a phone and follow the page's colors. Axis names are inside the chart.
12. **A "Table of values" under every chart.** Not asked for. It makes each number checkable without hovering, and it is the accessible form of the chart.
13. **Three or more city names are joined with semicolons** ("Champaign, IL; Madison, WI; and Savoy, IL"), because the names contain commas.
14. **ECharts 5.6.0 from jsDelivr, pinned, with an integrity hash**, so the browser refuses the file if it ever changes.
15. **No "Explore" heading yet.** The directive said to leave it out rather than show placeholder text.
16. **The estimator got one added line**, a link back to the main page. Its script and numbers are untouched.
17. **Dark colors are defined in the stylesheet now** under `data-theme="dark"`, and every chart reads its colors from the stylesheet when it draws, so the S5 toggle only has to set one attribute and call `App.renderAll()`.

## DIRECTION CHANGES

None to the plan. One finding that affects what S5 writes:

- **Q2: the $81,510,000 sale is the main cause of Athens' gap but not the whole of it.** Without that one row, Athens' mean would be $462,575 and its gap 25.02%, which is below Charlottesville's 29.29%. So that single row is what puts Athens first. But 25.02% is still large: Athens has other sales above $5,000,000 (its second largest is $9,937,500). The page states all of this from computed values. This is a ready-made example for Insights P1 (the price problem).

## WRONG OR STALE

- **Directive, item 1:** "aim for under about 3 MB". The file is 3.20 MB (decision 1).
- **Directive, reference answers for Q2:** "Cause: one sale recorded at $81,510,000". True but incomplete; see DIRECTION CHANGES.
- **`README.md` line 65** still describes `index.html` as the estimator ("The site: one page, with inline CSS and JavaScript"). Left for the S5 rewrite, as planned.
- **`DECISIONS.md` and `docs/build_plan.md`** refer to `index.html` meaning the estimator. They are Part 1 history; S5 should add a line saying the estimator is now `estimator.html`.
- **Data description sheet, city table:** its medians use sales of $1,000 or more, not the assignment's price rule, so three differ from Q1 (Ann Arbor $571,000 there, $572,000 here; Charlottesville $615,000 there, $613,000 here; Chapel Hill $735,000 there, $734,000 here). Not an error, a different rule. Worth one sentence in the methods section.
- **Assignment, Part 5:** asks for "a link to each coding agent session". Claude Code running locally has no session links; this folder is the substitute, as the directive says.
- Nothing wrong was found in `docs/answer_key.json`. Rerunning `scripts/answer_key.py` reproduced it exactly.

## FILES CHANGED (by commit)

| Commit | Message | Files |
|---|---|---|
| `d0485b6` | Add the S4 session directive to the session record | `docs/sessions/S4_directive.md` |
| `6f545d6` | Add the final project assignment text and the pandas answer key for Q1 to Q10 | `scripts/answer_key.py`, `docs/answer_key.json`, `docs/final_project_assignment.md` |
| `fd172ee` | Update CLAUDE.md for Part 2 | `CLAUDE.md` |
| `ce139b5` | Add scripts/build_site_data.py and its output site_data/sales.json | `scripts/build_site_data.py`, `site_data/sales.json` |
| `4705ce5` | Add js/compute.js | `js/compute.js` |
| `1571b66` | Add scripts/check_answers.js | `scripts/check_answers.js` |
| `503de2c` | Move the Part 1 price estimator from index.html to estimator.html | `index.html` renamed to `estimator.html`, one line added |
| `226e072` | Add the new main page scaffold | `index.html`, `css/style.css`, `js/app.js`, `js/questions.js` |
| `f9790d5` | Add Q1 to Q3 | `index.html`, `css/style.css`, `js/app.js`, `js/questions.js` |
| `79ef734` | Add Q4 to Q6 | same four files |
| `9a8841c` | Add Q7 and Q8 | same four files |
| `7fbf5a4` | Add Q9 and Q10 | same four files |
| `03d547b` | Update scripts/README.md | `scripts/README.md` |
| the commit that adds this file | Add the S4 session output and the session record index | `docs/sessions/S4_output.md`, `docs/sessions/README.md` |

## MISTAKES CAUGHT

1. **Typed-in counts in the first draft of the page.** My first `index.html` had "18 college towns" in the heading, "11 university campuses in 18 college towns" in the page description and "any of the 18 cities" in the estimator paragraph. The guardrail is no typed-in figures. I noticed on rereading the file before the first browser test and reworded all three; the counts in the intro come from the data.
2. **Wrong message for a Q8 maximum below $10,000.** With the minimum blank and the maximum at $5,000, the page said "the minimum price is above the maximum price", which is not what the visitor typed. I saw it in the text captured from the browser test. It now says the maximum is below the lowest price the rule allows.
3. **Phone-style labels on a desktop chart.** After a Q7 setting with no sales hid the chart, the next setting drew it with the short phone labels, because I measured the width of the hidden chart (zero). Seen in a screenshot. The width is now measured on the chart's container.
4. **Sideways scrolling on a phone.** At 375 pixels the Q10 campus list was wider than the screen (page width 380 against 375). Caught by a width comparison I print on every test load. The list now shrinks to fit.
5. **Axis names cut off.** The vertical axis names on Q9 and Q10 ("Sales recorded", "Sales") were drawn off the left edge, and Q10's top tick showed an odd number (537). Seen in screenshots. The names now sit above the axis and the axis picks its own round maximum.
6. **Chart label collisions** on Q2 (the "City" axis name under the legend; a clipped city name and crowded price ticks on a phone) and faded value labels on Q4. Seen in screenshots and fixed before each commit.
7. **A wrong test, not a wrong page.** My text check for Q5 expected the four tied campus names joined with semicolons; the page correctly uses commas because those names contain none. The page was right and I left it.
8. **A failed commit command.** After moving `index.html` to `estimator.html` with git, I ran the staging command on the old name, which no longer existed, so the command stopped before committing. I reran it with the right path. Nothing was lost.
9. **A quoting slip while writing this report, which ran commands I did not mean to run.** My first attempt to write this file passed its text through the shell in a way that made the shell run anything written between backticks. Before it stalled, it reran the site data script, the number check, the answer key script and the `git diff` on the model files. All four only rewrite files with the same content or change nothing. It then stalled on an `openssl` command waiting for input, and I stopped it there. The text further down contained `git mv` and `git push`; it never reached them. I checked afterwards: `git status` showed only the new, uncommitted session index, nothing under `data/`, and `origin/main` was still at `7bb60ef`, so nothing had been pushed. I then wrote this file with the file-writing tool instead, which does not go through the shell. No harm was done, but it could have pushed early, so it is recorded here.

I also checked that the number check can fail: in a scratch copy outside the repository I changed the price floor to $1,000 (97 comparisons failed) and then made the median take the upper middle value instead of averaging (82 failed). The repository copy was never changed for this.

## NEXT STEPS

For S5, in the directive's order:

1. The ten required features. The page is ready for them: all rows are in `sales.json` with latitude, longitude, year built, living area, the three home features (with blanks kept as blanks), and one map point per city and per campus area; colors are custom properties with dark values defined; `App.renderAll()` redraws every chart.
2. Q7 to Q10 currently have their own controls. S5 should decide whether the site-wide filters also feed them. Q1 to Q6 must stay on the full dataset.
3. Insights P1 can use the Q2 and Q3 results directly (the effect of the price rule on Athens' mean and rank, with the numbers already on the page).
4. Rewrite `README.md`, link `docs/sessions/README.md` from it, and note in `DECISIONS.md` that the estimator moved.
5. Methods section: state the price rule, the days-on-market rule, blank handling, the even-count median, and that the data sheet's own city medians use a different price floor.
6. Design rounds S6 to S8: a real font, control styling, and a second look at the phone versions of the Q2 and Q3 charts, which are readable but tight.

## APPENDIX: every comparison in the number check

Output of `node scripts/check_answers.js`, in full. "site" is the value from `js/compute.js` over `site_data/sales.json`; "key" is the pandas value in `docs/answer_key.json`.

```
PASS  rows  all rows: site 35442 | key 35442
PASS  rows  rows with a valid price: site 35371 | key 35371
PASS  rows  rows below 10,000: site 40 | key 40
PASS  rows  rows above 5,000,000: site 31 | key 31
PASS  rows  number of cities: site 18 | key 18
PASS  rows  number of campus areas: site 11 | key 11
PASS  facts  first and last sale date: site ["2023-03-27","2026-03-25"] | key ["2023-03-27","2026-03-25"]
PASS  facts  rows with no sale date: site 6 | key 6
PASS  facts  sales in 2023: site 9598 | key 9598
PASS  facts  sales in 2024: site 11652 | key 11652
PASS  facts  sales in 2025: site 12312 | key 12312
PASS  facts  sales in 2026: site 1874 | key 1874
PASS  facts  bedroom values in the data: site [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,30,31,34] | key [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,30,31,34]
PASS  facts  rows with 1 bedrooms: site 201 | key 201
PASS  facts  rows with 2 bedrooms: site 3105 | key 3105
PASS  facts  rows with 3 bedrooms: site 17056 | key 17056
PASS  facts  rows with 4 bedrooms: site 11230 | key 11230
PASS  facts  rows with 5 bedrooms: site 3255 | key 3255
PASS  facts  rows with 6 bedrooms: site 490 | key 490
PASS  facts  rows with 7 bedrooms: site 66 | key 66
PASS  facts  rows with 8 bedrooms: site 17 | key 17
PASS  facts  rows with 9 bedrooms: site 8 | key 8
PASS  facts  rows with 10 bedrooms: site 2 | key 2
PASS  facts  rows with 11 bedrooms: site 1 | key 1
PASS  facts  rows with 12 bedrooms: site 4 | key 4
PASS  facts  rows with 13 bedrooms: site 1 | key 1
PASS  facts  rows with 14 bedrooms: site 1 | key 1
PASS  facts  rows with 15 bedrooms: site 1 | key 1
PASS  facts  rows with 16 bedrooms: site 1 | key 1
PASS  facts  rows with 30 bedrooms: site 1 | key 1
PASS  facts  rows with 31 bedrooms: site 1 | key 1
PASS  facts  rows with 34 bedrooms: site 1 | key 1
PASS  facts  largest miles to campus: site 15.1 | key 15.1
PASS  Q1  city with the highest median: site ["Davis, CA"] | key ["Davis, CA"]
PASS  Q1  number of cities in the table: site 18 | key 18
PASS  Q1  Davis, CA median price: site 889000 | key 889000
PASS  Q1  Davis, CA sales: site 941 | key 941
PASS  Q1  Pittsboro, NC median price: site 876985.5 | key 876985.5
PASS  Q1  Pittsboro, NC sales: site 92 | key 92
PASS  Q1  Chapel Hill, NC median price: site 734000 | key 734000
PASS  Q1  Chapel Hill, NC sales: site 2705 | key 2705
PASS  Q1  Charlottesville, VA median price: site 613000 | key 613000
PASS  Q1  Charlottesville, VA sales: site 2759 | key 2759
PASS  Q1  Middleton, WI median price: site 611000 | key 611000
PASS  Q1  Middleton, WI sales: site 645 | key 645
PASS  Q1  Carrboro, NC median price: site 605000 | key 605000
PASS  Q1  Carrboro, NC sales: site 205 | key 205
PASS  Q1  Ann Arbor, MI median price: site 572000 | key 572000
PASS  Q1  Ann Arbor, MI sales: site 3007 | key 3007
PASS  Q1  Newberry, FL median price: site 439995 | key 439995
PASS  Q1  Newberry, FL sales: site 152 | key 152
PASS  Q1  State College, PA median price: site 430000 | key 430000
PASS  Q1  State College, PA sales: site 1348 | key 1348
PASS  Q1  Madison, WI median price: site 421000 | key 421000
PASS  Q1  Madison, WI sales: site 5061 | key 5061
PASS  Q1  Savoy, IL median price: site 402700 | key 402700
PASS  Q1  Savoy, IL sales: site 247 | key 247
PASS  Q1  West Lafayette, IN median price: site 379900 | key 379900
PASS  Q1  West Lafayette, IN sales: site 1559 | key 1559
PASS  Q1  Athens, GA median price: site 370000 | key 370000
PASS  Q1  Athens, GA sales: site 2805 | key 2805
PASS  Q1  Gainesville, FL median price: site 350000 | key 350000
PASS  Q1  Gainesville, FL sales: site 5467 | key 5467
PASS  Q1  Iowa City, IA median price: site 342000 | key 342000
PASS  Q1  Iowa City, IA sales: site 1909 | key 1909
PASS  Q1  Lafayette, IN median price: site 260000 | key 260000
PASS  Q1  Lafayette, IN sales: site 3053 | key 3053
PASS  Q1  Champaign, IL median price: site 240000 | key 240000
PASS  Q1  Champaign, IL sales: site 2285 | key 2285
PASS  Q1  Urbana, IL median price: site 229900 | key 229900
PASS  Q1  Urbana, IL sales: site 1131 | key 1131
PASS  Q2  city with the largest gap: site ["Athens, GA"] | key ["Athens, GA"]
PASS  Q2  number of cities in the table: site 18 | key 18
PASS  Q2  Athens, GA mean price: site 491376.8958777541 | key 491376.8958777541
PASS  Q2  Athens, GA median price: site 370000 | key 370000
PASS  Q2  Athens, GA sales: site 2814 | key 2814
PASS  Q2  Athens, GA largest sale: site 81510000 | key 81510000
PASS  Q2  Athens, GA gap percent: site 32.80456645344705 | key 32.80456645344705
PASS  Q2  Charlottesville, VA mean price: site 795161.4504504504 | key 795161.4504504504
PASS  Q2  Charlottesville, VA median price: site 615000 | key 615000
PASS  Q2  Charlottesville, VA sales: site 2775 | key 2775
PASS  Q2  Charlottesville, VA largest sale: site 10000000 | key 10000000
PASS  Q2  Charlottesville, VA gap percent: site 29.294544788691123 | key 29.294544788691123
PASS  Q2  Middleton, WI mean price: site 709295.4046511628 | key 709295.4046511628
PASS  Q2  Middleton, WI median price: site 611000 | key 611000
PASS  Q2  Middleton, WI sales: site 645 | key 645
PASS  Q2  Middleton, WI largest sale: site 4750000 | key 4750000
PASS  Q2  Middleton, WI gap percent: site 16.087627602481636 | key 16.087627602481636
PASS  Q2  Champaign, IL mean price: site 277275.69947506563 | key 277275.69947506563
PASS  Q2  Champaign, IL median price: site 240000 | key 240000
PASS  Q2  Champaign, IL sales: site 2286 | key 2286
PASS  Q2  Champaign, IL largest sale: site 4500000 | key 4500000
PASS  Q2  Champaign, IL gap percent: site 15.531541447944013 | key 15.531541447944013
PASS  Q2  Gainesville, FL mean price: site 403359.0887347088 | key 403359.0887347088
PASS  Q2  Gainesville, FL median price: site 350000 | key 350000
PASS  Q2  Gainesville, FL sales: site 5477 | key 5477
PASS  Q2  Gainesville, FL largest sale: site 39502000 | key 39502000
PASS  Q2  Gainesville, FL gap percent: site 15.24545392420251 | key 15.24545392420251
PASS  Q2  Ann Arbor, MI mean price: site 656991.9867593512 | key 656991.9867593512
PASS  Q2  Ann Arbor, MI median price: site 571000 | key 571000
PASS  Q2  Ann Arbor, MI sales: site 3021 | key 3021
PASS  Q2  Ann Arbor, MI largest sale: site 12800000 | key 12800000
PASS  Q2  Ann Arbor, MI gap percent: site 15.059892602338218 | key 15.059892602338218
PASS  Q2  Iowa City, IA mean price: site 389733.9916186485 | key 389733.9916186485
PASS  Q2  Iowa City, IA median price: site 342000 | key 342000
PASS  Q2  Iowa City, IA sales: site 1909 | key 1909
PASS  Q2  Iowa City, IA largest sale: site 1900000 | key 1900000
PASS  Q2  Iowa City, IA gap percent: site 13.957307490832902 | key 13.957307490832902
PASS  Q2  Chapel Hill, NC mean price: site 837117.0795287187 | key 837117.0795287187
PASS  Q2  Chapel Hill, NC median price: site 735000 | key 735000
PASS  Q2  Chapel Hill, NC sales: site 2716 | key 2716
PASS  Q2  Chapel Hill, NC largest sale: site 6625000 | key 6625000
PASS  Q2  Chapel Hill, NC gap percent: site 13.893480207988942 | key 13.893480207988942
PASS  Q2  Madison, WI mean price: site 477144.4426002766 | key 477144.4426002766
PASS  Q2  Madison, WI median price: site 421000 | key 421000
PASS  Q2  Madison, WI sales: site 5061 | key 5061
PASS  Q2  Madison, WI largest sale: site 3869500 | key 3869500
PASS  Q2  Madison, WI gap percent: site 13.335972114079956 | key 13.335972114079956
PASS  Q2  Newberry, FL mean price: site 497059.6118421053 | key 497059.6118421053
PASS  Q2  Newberry, FL median price: site 439995 | key 439995
PASS  Q2  Newberry, FL sales: site 152 | key 152
PASS  Q2  Newberry, FL largest sale: site 1903431 | key 1903431
PASS  Q2  Newberry, FL gap percent: site 12.96937734340283 | key 12.96937734340283
PASS  Q2  State College, PA mean price: site 473504.1547002221 | key 473504.1547002221
PASS  Q2  State College, PA median price: site 430000 | key 430000
PASS  Q2  State College, PA sales: site 1351 | key 1351
PASS  Q2  State College, PA largest sale: site 3500000 | key 3500000
PASS  Q2  State College, PA gap percent: site 10.117245279121413 | key 10.117245279121413
PASS  Q2  Davis, CA mean price: site 976896.1424017004 | key 976896.1424017004
PASS  Q2  Davis, CA median price: site 889000 | key 889000
PASS  Q2  Davis, CA sales: site 941 | key 941
PASS  Q2  Davis, CA largest sale: site 4120000 | key 4120000
PASS  Q2  Davis, CA gap percent: site 9.887080135174395 | key 9.887080135174395
PASS  Q2  West Lafayette, IN mean price: site 416652.0936497755 | key 416652.0936497755
PASS  Q2  West Lafayette, IN median price: site 379900 | key 379900
PASS  Q2  West Lafayette, IN sales: site 1559 | key 1559
PASS  Q2  West Lafayette, IN largest sale: site 4200000 | key 4200000
PASS  Q2  West Lafayette, IN gap percent: site 9.67414942084114 | key 9.67414942084114
PASS  Q2  Pittsboro, NC mean price: site 954456.8478260869 | key 954456.8478260869
PASS  Q2  Pittsboro, NC median price: site 876985.5 | key 876985.5
PASS  Q2  Pittsboro, NC sales: site 92 | key 92
PASS  Q2  Pittsboro, NC largest sale: site 1793931 | key 1793931
PASS  Q2  Pittsboro, NC gap percent: site 8.83382311635562 | key 8.83382311635562
PASS  Q2  Lafayette, IN mean price: site 282796.6627412496 | key 282796.6627412496
PASS  Q2  Lafayette, IN median price: site 260000 | key 260000
PASS  Q2  Lafayette, IN sales: site 3057 | key 3057
PASS  Q2  Lafayette, IN largest sale: site 1350000 | key 1350000
PASS  Q2  Lafayette, IN gap percent: site 8.767947208172924 | key 8.767947208172924
PASS  Q2  Urbana, IL mean price: site 246548.81167108755 | key 246548.81167108755
PASS  Q2  Urbana, IL median price: site 229900 | key 229900
PASS  Q2  Urbana, IL sales: site 1131 | key 1131
PASS  Q2  Urbana, IL largest sale: site 2400000 | key 2400000
PASS  Q2  Urbana, IL gap percent: site 7.241762362369529 | key 7.241762362369529
PASS  Q2  Savoy, IL mean price: site 420053.16194331984 | key 420053.16194331984
PASS  Q2  Savoy, IL median price: site 402700 | key 402700
PASS  Q2  Savoy, IL sales: site 247 | key 247
PASS  Q2  Savoy, IL largest sale: site 1175000 | key 1175000
PASS  Q2  Savoy, IL gap percent: site 4.309203363128839 | key 4.309203363128839
PASS  Q2  Carrboro, NC mean price: site 612494.6586538461 | key 612494.6586538461
PASS  Q2  Carrboro, NC median price: site 601250 | key 601250
PASS  Q2  Carrboro, NC sales: site 208 | key 208
PASS  Q2  Carrboro, NC largest sale: site 2400000 | key 2400000
PASS  Q2  Carrboro, NC gap percent: site 1.8702134975211855 | key 1.8702134975211855
PASS  Q2  five largest sales in the answer city, prices: site [81510000,9937500,7400000,5800000,3950000] | key [81510000,9937500,7400000,5800000,3950000]
PASS  Q2  five largest sales in the answer city, dates: site ["2024-01-02","2024-07-01","2025-04-30","2025-09-26","2024-06-21"] | key ["2024-01-02","2024-07-01","2025-04-30","2025-09-26","2024-06-21"]
PASS  Q2  five largest sales in the answer city, listing ids: site ["0ed97f79fade","5c780093e047","6fedc1cf140b","aaf3e72c464f","ed4ca7fdf757"] | key ["0ed97f79fade","5c780093e047","6fedc1cf140b","aaf3e72c464f","ed4ca7fdf757"]
PASS  Q3  cities that change rank: site ["Athens, GA","Madison, WI","State College, PA"] | key ["Athens, GA","Madison, WI","State College, PA"]
PASS  Q3  Davis, CA mean, all rows: site 976896.1424017004 | key 976896.1424017004
PASS  Q3  Davis, CA mean, valid prices: site 976896.1424017004 | key 976896.1424017004
PASS  Q3  Davis, CA rank, all rows: site 1 | key 1
PASS  Q3  Davis, CA rank, valid prices: site 1 | key 1
PASS  Q3  Davis, CA positions moved: site 0 | key 0
PASS  Q3  Pittsboro, NC mean, all rows: site 954456.8478260869 | key 954456.8478260869
PASS  Q3  Pittsboro, NC mean, valid prices: site 954456.8478260869 | key 954456.8478260869
PASS  Q3  Pittsboro, NC rank, all rows: site 2 | key 2
PASS  Q3  Pittsboro, NC rank, valid prices: site 2 | key 2
PASS  Q3  Pittsboro, NC positions moved: site 0 | key 0
PASS  Q3  Chapel Hill, NC mean, all rows: site 837117.0795287187 | key 837117.0795287187
PASS  Q3  Chapel Hill, NC mean, valid prices: site 823824.2099815157 | key 823824.2099815157
PASS  Q3  Chapel Hill, NC rank, all rows: site 3 | key 3
PASS  Q3  Chapel Hill, NC rank, valid prices: site 3 | key 3
PASS  Q3  Chapel Hill, NC positions moved: site 0 | key 0
PASS  Q3  Charlottesville, VA mean, all rows: site 795161.4504504504 | key 795161.4504504504
PASS  Q3  Charlottesville, VA mean, valid prices: site 759055.1014860456 | key 759055.1014860456
PASS  Q3  Charlottesville, VA rank, all rows: site 4 | key 4
PASS  Q3  Charlottesville, VA rank, valid prices: site 4 | key 4
PASS  Q3  Charlottesville, VA positions moved: site 0 | key 0
PASS  Q3  Middleton, WI mean, all rows: site 709295.4046511628 | key 709295.4046511628
PASS  Q3  Middleton, WI mean, valid prices: site 709295.4046511628 | key 709295.4046511628
PASS  Q3  Middleton, WI rank, all rows: site 5 | key 5
PASS  Q3  Middleton, WI rank, valid prices: site 5 | key 5
PASS  Q3  Middleton, WI positions moved: site 0 | key 0
PASS  Q3  Ann Arbor, MI mean, all rows: site 656991.9867593512 | key 656991.9867593512
PASS  Q3  Ann Arbor, MI mean, valid prices: site 653387.5610242767 | key 653387.5610242767
PASS  Q3  Ann Arbor, MI rank, all rows: site 6 | key 6
PASS  Q3  Ann Arbor, MI rank, valid prices: site 6 | key 6
PASS  Q3  Ann Arbor, MI positions moved: site 0 | key 0
PASS  Q3  Carrboro, NC mean, all rows: site 612494.6586538461 | key 612494.6586538461
PASS  Q3  Carrboro, NC mean, valid prices: site 621410.1463414634 | key 621410.1463414634
PASS  Q3  Carrboro, NC rank, all rows: site 7 | key 7
PASS  Q3  Carrboro, NC rank, valid prices: site 7 | key 7
PASS  Q3  Carrboro, NC positions moved: site 0 | key 0
PASS  Q3  Newberry, FL mean, all rows: site 497059.6118421053 | key 497059.6118421053
PASS  Q3  Newberry, FL mean, valid prices: site 497059.6118421053 | key 497059.6118421053
PASS  Q3  Newberry, FL rank, all rows: site 8 | key 8
PASS  Q3  Newberry, FL rank, valid prices: site 8 | key 8
PASS  Q3  Newberry, FL positions moved: site 0 | key 0
PASS  Q3  Athens, GA mean, all rows: site 491376.8958777541 | key 491376.8958777541
PASS  Q3  Athens, GA mean, valid prices: site 455638.72442067735 | key 455638.72442067735
PASS  Q3  Athens, GA rank, all rows: site 9 | key 9
PASS  Q3  Athens, GA rank, valid prices: site 11 | key 11
PASS  Q3  Athens, GA positions moved: site -2 | key -2
PASS  Q3  Madison, WI mean, all rows: site 477144.4426002766 | key 477144.4426002766
PASS  Q3  Madison, WI mean, valid prices: site 477144.4426002766 | key 477144.4426002766
PASS  Q3  Madison, WI rank, all rows: site 10 | key 10
PASS  Q3  Madison, WI rank, valid prices: site 9 | key 9
PASS  Q3  Madison, WI positions moved: site 1 | key 1
PASS  Q3  State College, PA mean, all rows: site 473504.1547002221 | key 473504.1547002221
PASS  Q3  State College, PA mean, valid prices: site 474550.1580118694 | key 474550.1580118694
PASS  Q3  State College, PA rank, all rows: site 11 | key 11
PASS  Q3  State College, PA rank, valid prices: site 10 | key 10
PASS  Q3  State College, PA positions moved: site 1 | key 1
PASS  Q3  Savoy, IL mean, all rows: site 420053.16194331984 | key 420053.16194331984
PASS  Q3  Savoy, IL mean, valid prices: site 420053.16194331984 | key 420053.16194331984
PASS  Q3  Savoy, IL rank, all rows: site 12 | key 12
PASS  Q3  Savoy, IL rank, valid prices: site 12 | key 12
PASS  Q3  Savoy, IL positions moved: site 0 | key 0
PASS  Q3  West Lafayette, IN mean, all rows: site 416652.0936497755 | key 416652.0936497755
PASS  Q3  West Lafayette, IN mean, valid prices: site 416652.0936497755 | key 416652.0936497755
PASS  Q3  West Lafayette, IN rank, all rows: site 13 | key 13
PASS  Q3  West Lafayette, IN rank, valid prices: site 13 | key 13
PASS  Q3  West Lafayette, IN positions moved: site 0 | key 0
PASS  Q3  Gainesville, FL mean, all rows: site 403359.0887347088 | key 403359.0887347088
PASS  Q3  Gainesville, FL mean, valid prices: site 394709.4216206329 | key 394709.4216206329
PASS  Q3  Gainesville, FL rank, all rows: site 14 | key 14
PASS  Q3  Gainesville, FL rank, valid prices: site 14 | key 14
PASS  Q3  Gainesville, FL positions moved: site 0 | key 0
PASS  Q3  Iowa City, IA mean, all rows: site 389733.9916186485 | key 389733.9916186485
PASS  Q3  Iowa City, IA mean, valid prices: site 389733.9916186485 | key 389733.9916186485
PASS  Q3  Iowa City, IA rank, all rows: site 15 | key 15
PASS  Q3  Iowa City, IA rank, valid prices: site 15 | key 15
PASS  Q3  Iowa City, IA positions moved: site 0 | key 0
PASS  Q3  Lafayette, IN mean, all rows: site 282796.6627412496 | key 282796.6627412496
PASS  Q3  Lafayette, IN mean, valid prices: site 283162.2495905667 | key 283162.2495905667
PASS  Q3  Lafayette, IN rank, all rows: site 16 | key 16
PASS  Q3  Lafayette, IN rank, valid prices: site 16 | key 16
PASS  Q3  Lafayette, IN positions moved: site 0 | key 0
PASS  Q3  Champaign, IL mean, all rows: site 277275.69947506563 | key 277275.69947506563
PASS  Q3  Champaign, IL mean, valid prices: site 277393.76323851204 | key 277393.76323851204
PASS  Q3  Champaign, IL rank, all rows: site 17 | key 17
PASS  Q3  Champaign, IL rank, valid prices: site 17 | key 17
PASS  Q3  Champaign, IL positions moved: site 0 | key 0
PASS  Q3  Urbana, IL mean, all rows: site 246548.81167108755 | key 246548.81167108755
PASS  Q3  Urbana, IL mean, valid prices: site 246548.81167108755 | key 246548.81167108755
PASS  Q3  Urbana, IL rank, all rows: site 18 | key 18
PASS  Q3  Urbana, IL rank, valid prices: site 18 | key 18
PASS  Q3  Urbana, IL positions moved: site 0 | key 0
PASS  Q4  largest increase: site ["University of Illinois Urbana-Champaign"] | key ["University of Illinois Urbana-Champaign"]
PASS  Q4  campus areas with a decrease: site ["The University of North Carolina at Chapel Hill","University of California, Davis"] | key ["The University of North Carolina at Chapel Hill","University of California, Davis"]
PASS  Q4  University of Illinois Urbana-Champaign median 2024: site 245000 | key 245000
PASS  Q4  University of Illinois Urbana-Champaign median 2025: site 263500 | key 263500
PASS  Q4  University of Illinois Urbana-Champaign sales 2024: site 1215 | key 1215
PASS  Q4  University of Illinois Urbana-Champaign sales 2025: site 1179 | key 1179
PASS  Q4  University of Illinois Urbana-Champaign percent change: site 7.551020408163265 | key 7.551020408163265
PASS  Q4  University of Virginia median 2024: site 614923 | key 614923
PASS  Q4  University of Virginia median 2025: site 650000 | key 650000
PASS  Q4  University of Virginia sales 2024: site 963 | key 963
PASS  Q4  University of Virginia sales 2025: site 951 | key 951
PASS  Q4  University of Virginia percent change: site 5.7042914316101365 | key 5.7042914316101365
PASS  Q4  University of Wisconsin-Madison median 2024: site 430000 | key 430000
PASS  Q4  University of Wisconsin-Madison median 2025: site 450000 | key 450000
PASS  Q4  University of Wisconsin-Madison sales 2024: site 1893 | key 1893
PASS  Q4  University of Wisconsin-Madison sales 2025: site 1996 | key 1996
PASS  Q4  University of Wisconsin-Madison percent change: site 4.651162790697675 | key 4.651162790697675
PASS  Q4  The Pennsylvania State University median 2024: site 425000 | key 425000
PASS  Q4  The Pennsylvania State University median 2025: site 439000 | key 439000
PASS  Q4  The Pennsylvania State University sales 2024: site 432 | key 432
PASS  Q4  The Pennsylvania State University sales 2025: site 459 | key 459
PASS  Q4  The Pennsylvania State University percent change: site 3.294117647058824 | key 3.294117647058824
PASS  Q4  The University of Iowa median 2024: site 345000 | key 345000
PASS  Q4  The University of Iowa median 2025: site 355000 | key 355000
PASS  Q4  The University of Iowa sales 2024: site 590 | key 590
PASS  Q4  The University of Iowa sales 2025: site 706 | key 706
PASS  Q4  The University of Iowa percent change: site 2.898550724637681 | key 2.898550724637681
PASS  Q4  University of Michigan median 2024: site 571000 | key 571000
PASS  Q4  University of Michigan median 2025: site 585000 | key 585000
PASS  Q4  University of Michigan sales 2024: site 907 | key 907
PASS  Q4  University of Michigan sales 2025: site 1047 | key 1047
PASS  Q4  University of Michigan percent change: site 2.4518388791593697 | key 2.4518388791593697
PASS  Q4  Purdue University median 2024: site 301000 | key 301000
PASS  Q4  Purdue University median 2025: site 307000 | key 307000
PASS  Q4  Purdue University sales 2024: site 1520 | key 1520
PASS  Q4  Purdue University sales 2025: site 1635 | key 1635
PASS  Q4  Purdue University percent change: site 1.9933554817275747 | key 1.9933554817275747
PASS  Q4  University of Florida median 2024: site 355000 | key 355000
PASS  Q4  University of Florida median 2025: site 360000 | key 360000
PASS  Q4  University of Florida sales 2024: site 1862 | key 1862
PASS  Q4  University of Florida sales 2025: site 1950 | key 1950
PASS  Q4  University of Florida percent change: site 1.4084507042253522 | key 1.4084507042253522
PASS  Q4  University of Georgia median 2024: site 370950 | key 370950
PASS  Q4  University of Georgia median 2025: site 374950 | key 374950
PASS  Q4  University of Georgia sales 2024: site 990 | key 990
PASS  Q4  University of Georgia sales 2025: site 948 | key 948
PASS  Q4  University of Georgia percent change: site 1.0783124410297884 | key 1.0783124410297884
PASS  Q4  University of California, Davis median 2024: site 900000 | key 900000
PASS  Q4  University of California, Davis median 2025: site 885000 | key 885000
PASS  Q4  University of California, Davis sales 2024: site 295 | key 295
PASS  Q4  University of California, Davis sales 2025: site 347 | key 347
PASS  Q4  University of California, Davis percent change: site -1.6666666666666667 | key -1.6666666666666667
PASS  Q4  The University of North Carolina at Chapel Hill median 2024: site 745000 | key 745000
PASS  Q4  The University of North Carolina at Chapel Hill median 2025: site 710500 | key 710500
PASS  Q4  The University of North Carolina at Chapel Hill sales 2024: site 965 | key 965
PASS  Q4  The University of North Carolina at Chapel Hill sales 2025: site 1060 | key 1060
PASS  Q4  The University of North Carolina at Chapel Hill percent change: site -4.630872483221476 | key -4.630872483221476
PASS  Q5  slowest campus area: site ["University of Georgia"] | key ["University of Georgia"]
PASS  Q5  fastest campus areas: site ["University of Illinois Urbana-Champaign","University of Michigan","University of Virginia","University of Wisconsin-Madison"] | key ["University of Illinois Urbana-Champaign","University of Michigan","University of Virginia","University of Wisconsin-Madison"]
PASS  Q5  rows used: site 28028 | key 28028
PASS  Q5  University of Georgia median days on market: site 27 | key 27
PASS  Q5  University of Georgia sales: site 2278 | key 2278
PASS  Q5  University of Florida median days on market: site 25 | key 25
PASS  Q5  University of Florida sales: site 4505 | key 4505
PASS  Q5  The University of Iowa median days on market: site 23.5 | key 23.5
PASS  Q5  The University of Iowa sales: site 1248 | key 1248
PASS  Q5  University of California, Davis median days on market: site 11 | key 11
PASS  Q5  University of California, Davis sales: site 792 | key 792
PASS  Q5  Purdue University median days on market: site 10 | key 10
PASS  Q5  Purdue University sales: site 3896 | key 3896
PASS  Q5  The University of North Carolina at Chapel Hill median days on market: site 10 | key 10
PASS  Q5  The University of North Carolina at Chapel Hill sales: site 2408 | key 2408
PASS  Q5  The Pennsylvania State University median days on market: site 8 | key 8
PASS  Q5  The Pennsylvania State University sales: site 908 | key 908
PASS  Q5  University of Illinois Urbana-Champaign median days on market: site 7 | key 7
PASS  Q5  University of Illinois Urbana-Champaign sales: site 2868 | key 2868
PASS  Q5  University of Michigan median days on market: site 7 | key 7
PASS  Q5  University of Michigan sales: site 2448 | key 2448
PASS  Q5  University of Virginia median days on market: site 7 | key 7
PASS  Q5  University of Virginia sales: site 2049 | key 2049
PASS  Q5  University of Wisconsin-Madison median days on market: site 7 | key 7
PASS  Q5  University of Wisconsin-Madison sales: site 4628 | key 4628
PASS  Q6  highest tax burden: site ["University of Illinois Urbana-Champaign"] | key ["University of Illinois Urbana-Champaign"]
PASS  Q6  lowest tax burden: site ["Purdue University"] | key ["Purdue University"]
PASS  Q6  rows used: site 34683 | key 34683
PASS  Q6  University of Illinois Urbana-Champaign total tax: site 19456633 | key 19456633
PASS  Q6  University of Illinois Urbana-Champaign total price: site 1008225786 | key 1008225786
PASS  Q6  University of Illinois Urbana-Champaign sales: site 3636 | key 3636
PASS  Q6  University of Illinois Urbana-Champaign tax percent: site 1.9297892664689298 | key 1.9297892664689298
PASS  Q6  University of Michigan total tax: site 29238330 | key 29238330
PASS  Q6  University of Michigan total price: site 1930761583 | key 1930761583
PASS  Q6  University of Michigan sales: site 2966 | key 2966
PASS  Q6  University of Michigan tax percent: site 1.5143418150349637 | key 1.5143418150349637
PASS  Q6  University of Wisconsin-Madison total tax: site 40307653 | key 40307653
PASS  Q6  University of Wisconsin-Madison total price: site 2810010038 | key 2810010038
PASS  Q6  University of Wisconsin-Madison sales: site 5582 | key 5582
PASS  Q6  University of Wisconsin-Madison tax percent: site 1.4344309256876753 | key 1.4344309256876753
PASS  Q6  The University of Iowa total tax: site 10136022 | key 10136022
PASS  Q6  The University of Iowa total price: site 743991690 | key 743991690
PASS  Q6  The University of Iowa sales: site 1908 | key 1908
PASS  Q6  The University of Iowa tax percent: site 1.3623837653347983 | key 1.3623837653347983
PASS  Q6  University of Florida total tax: site 26482946 | key 26482946
PASS  Q6  University of Florida total price: site 2194169195 | key 2194169195
PASS  Q6  University of Florida sales: site 5506 | key 5506
PASS  Q6  University of Florida tax percent: site 1.2069691827024305 | key 1.2069691827024305
PASS  Q6  University of California, Davis total tax: site 10084922 | key 10084922
PASS  Q6  University of California, Davis total price: site 901766620 | key 901766620
PASS  Q6  University of California, Davis sales: site 925 | key 925
PASS  Q6  University of California, Davis tax percent: site 1.1183516639815299 | key 1.1183516639815299
PASS  Q6  The Pennsylvania State University total tax: site 6795791 | key 6795791
PASS  Q6  The Pennsylvania State University total price: site 632902325 | key 632902325
PASS  Q6  The Pennsylvania State University sales: site 1335 | key 1335
PASS  Q6  The Pennsylvania State University tax percent: site 1.073750361084548 | key 1.073750361084548
PASS  Q6  University of Georgia total tax: site 10514026 | key 10514026
PASS  Q6  University of Georgia total price: site 1271822826 | key 1271822826
PASS  Q6  University of Georgia sales: site 2789 | key 2789
PASS  Q6  University of Georgia tax percent: site 0.8266895187805036 | key 0.8266895187805036
PASS  Q6  The University of North Carolina at Chapel Hill total tax: site 18572061 | key 18572061
PASS  Q6  The University of North Carolina at Chapel Hill total price: site 2380212954 | key 2380212954
PASS  Q6  The University of North Carolina at Chapel Hill sales: site 2921 | key 2921
PASS  Q6  The University of North Carolina at Chapel Hill tax percent: site 0.7802688817733406 | key 0.7802688817733406
PASS  Q6  University of Virginia total tax: site 15771539 | key 15771539
PASS  Q6  University of Virginia total price: site 2054803788 | key 2054803788
PASS  Q6  University of Virginia sales: site 2710 | key 2710
PASS  Q6  University of Virginia tax percent: site 0.7675447695836154 | key 0.7675447695836154
PASS  Q6  Purdue University total tax: site 8969536 | key 8969536
PASS  Q6  Purdue University total price: site 1423523850 | key 1423523850
PASS  Q6  Purdue University sales: site 4405 | key 4405
PASS  Q6  Purdue University tax percent: site 0.6300938336930568 | key 0.6300938336930568
PASS  Q7  [1 beds] city with the lowest median: site ["Urbana, IL"] | key ["Urbana, IL"]
PASS  Q7  [1 beds] cities with a sale: site 15 | key 15
PASS  Q7  [1 beds] Urbana, IL median price: site 82500 | key 82500
PASS  Q7  [1 beds] Urbana, IL sales: site 5 | key 5
PASS  Q7  [1 beds] Lafayette, IN median price: site 109000 | key 109000
PASS  Q7  [1 beds] Lafayette, IN sales: site 16 | key 16
PASS  Q7  [1 beds] Champaign, IL median price: site 111250 | key 111250
PASS  Q7  [1 beds] Champaign, IL sales: site 12 | key 12
PASS  Q7  [1 beds] Gainesville, FL median price: site 160000 | key 160000
PASS  Q7  [1 beds] Gainesville, FL sales: site 15 | key 15
PASS  Q7  [1 beds] Iowa City, IA median price: site 202000 | key 202000
PASS  Q7  [1 beds] Iowa City, IA sales: site 19 | key 19
PASS  Q7  [1 beds] State College, PA median price: site 228000 | key 228000
PASS  Q7  [1 beds] State College, PA sales: site 34 | key 34
PASS  Q7  [1 beds] Athens, GA median price: site 230000 | key 230000
PASS  Q7  [1 beds] Athens, GA sales: site 21 | key 21
PASS  Q7  [1 beds] West Lafayette, IN median price: site 230000 | key 230000
PASS  Q7  [1 beds] West Lafayette, IN sales: site 1 | key 1
PASS  Q7  [1 beds] Madison, WI median price: site 263750 | key 263750
PASS  Q7  [1 beds] Madison, WI sales: site 34 | key 34
PASS  Q7  [1 beds] Charlottesville, VA median price: site 313000 | key 313000
PASS  Q7  [1 beds] Charlottesville, VA sales: site 6 | key 6
PASS  Q7  [1 beds] Ann Arbor, MI median price: site 375000 | key 375000
PASS  Q7  [1 beds] Ann Arbor, MI sales: site 17 | key 17
PASS  Q7  [1 beds] Chapel Hill, NC median price: site 390000 | key 390000
PASS  Q7  [1 beds] Chapel Hill, NC sales: site 16 | key 16
PASS  Q7  [1 beds] Davis, CA median price: site 699000 | key 699000
PASS  Q7  [1 beds] Davis, CA sales: site 1 | key 1
PASS  Q7  [1 beds] Middleton, WI median price: site 779950 | key 779950
PASS  Q7  [1 beds] Middleton, WI sales: site 2 | key 2
PASS  Q7  [1 beds] Carrboro, NC median price: site 875000 | key 875000
PASS  Q7  [1 beds] Carrboro, NC sales: site 1 | key 1
PASS  Q7  [1 beds] cities shown as having no sales: site ["Newberry, FL","Pittsboro, NC","Savoy, IL"] | key ["Newberry, FL","Pittsboro, NC","Savoy, IL"]
PASS  Q7  [2 beds] city with the lowest median: site ["Urbana, IL"] | key ["Urbana, IL"]
PASS  Q7  [2 beds] cities with a sale: site 18 | key 18
PASS  Q7  [2 beds] Urbana, IL median price: site 135500 | key 135500
PASS  Q7  [2 beds] Urbana, IL sales: site 152 | key 152
PASS  Q7  [2 beds] Savoy, IL median price: site 137000 | key 137000
PASS  Q7  [2 beds] Savoy, IL sales: site 2 | key 2
PASS  Q7  [2 beds] Champaign, IL median price: site 150000 | key 150000
PASS  Q7  [2 beds] Champaign, IL sales: site 282 | key 282
PASS  Q7  [2 beds] Lafayette, IN median price: site 168750 | key 168750
PASS  Q7  [2 beds] Lafayette, IN sales: site 306 | key 306
PASS  Q7  [2 beds] Gainesville, FL median price: site 200553.5 | key 200553.5
PASS  Q7  [2 beds] Gainesville, FL sales: site 570 | key 570
PASS  Q7  [2 beds] Iowa City, IA median price: site 225000 | key 225000
PASS  Q7  [2 beds] Iowa City, IA sales: site 179 | key 179
PASS  Q7  [2 beds] Newberry, FL median price: site 235000 | key 235000
PASS  Q7  [2 beds] Newberry, FL sales: site 1 | key 1
PASS  Q7  [2 beds] Athens, GA median price: site 275000 | key 275000
PASS  Q7  [2 beds] Athens, GA sales: site 250 | key 250
PASS  Q7  [2 beds] State College, PA median price: site 324500 | key 324500
PASS  Q7  [2 beds] State College, PA sales: site 110 | key 110
PASS  Q7  [2 beds] Madison, WI median price: site 335950 | key 335950
PASS  Q7  [2 beds] Madison, WI sales: site 548 | key 548
PASS  Q7  [2 beds] West Lafayette, IN median price: site 359900 | key 359900
PASS  Q7  [2 beds] West Lafayette, IN sales: site 69 | key 69
PASS  Q7  [2 beds] Ann Arbor, MI median price: site 388285 | key 388285
PASS  Q7  [2 beds] Ann Arbor, MI sales: site 199 | key 199
PASS  Q7  [2 beds] Charlottesville, VA median price: site 395000 | key 395000
PASS  Q7  [2 beds] Charlottesville, VA sales: site 187 | key 187
PASS  Q7  [2 beds] Chapel Hill, NC median price: site 395000 | key 395000
PASS  Q7  [2 beds] Chapel Hill, NC sales: site 140 | key 140
PASS  Q7  [2 beds] Middleton, WI median price: site 399900 | key 399900
PASS  Q7  [2 beds] Middleton, WI sales: site 27 | key 27
PASS  Q7  [2 beds] Carrboro, NC median price: site 415000 | key 415000
PASS  Q7  [2 beds] Carrboro, NC sales: site 25 | key 25
PASS  Q7  [2 beds] Pittsboro, NC median price: site 617000 | key 617000
PASS  Q7  [2 beds] Pittsboro, NC sales: site 8 | key 8
PASS  Q7  [2 beds] Davis, CA median price: site 660000 | key 660000
PASS  Q7  [2 beds] Davis, CA sales: site 46 | key 46
PASS  Q7  [2 beds] cities shown as having no sales: site [] | key []
PASS  Q7  [3 beds] city with the lowest median: site ["Champaign, IL"] | key ["Champaign, IL"]
PASS  Q7  [3 beds] cities with a sale: site 18 | key 18
PASS  Q7  [3 beds] Champaign, IL median price: site 215000 | key 215000
PASS  Q7  [3 beds] Champaign, IL sales: site 1106 | key 1106
PASS  Q7  [3 beds] Urbana, IL median price: site 225000 | key 225000
PASS  Q7  [3 beds] Urbana, IL sales: site 638 | key 638
PASS  Q7  [3 beds] Lafayette, IN median price: site 250000 | key 250000
PASS  Q7  [3 beds] Lafayette, IN sales: site 1882 | key 1882
PASS  Q7  [3 beds] Iowa City, IA median price: site 285000 | key 285000
PASS  Q7  [3 beds] Iowa City, IA sales: site 707 | key 707
PASS  Q7  [3 beds] Gainesville, FL median price: site 315000 | key 315000
PASS  Q7  [3 beds] Gainesville, FL sales: site 2859 | key 2859
PASS  Q7  [3 beds] Savoy, IL median price: site 318500 | key 318500
PASS  Q7  [3 beds] Savoy, IL sales: site 55 | key 55
PASS  Q7  [3 beds] West Lafayette, IN median price: site 322500 | key 322500
PASS  Q7  [3 beds] West Lafayette, IN sales: site 748 | key 748
PASS  Q7  [3 beds] Athens, GA median price: site 332750 | key 332750
PASS  Q7  [3 beds] Athens, GA sales: site 1314 | key 1314
PASS  Q7  [3 beds] Newberry, FL median price: site 365000 | key 365000
PASS  Q7  [3 beds] Newberry, FL sales: site 32 | key 32
PASS  Q7  [3 beds] State College, PA median price: site 379000 | key 379000
PASS  Q7  [3 beds] State College, PA sales: site 547 | key 547
PASS  Q7  [3 beds] Madison, WI median price: site 406000 | key 406000
PASS  Q7  [3 beds] Madison, WI sales: site 3001 | key 3001
PASS  Q7  [3 beds] Ann Arbor, MI median price: site 474995 | key 474995
PASS  Q7  [3 beds] Ann Arbor, MI sales: site 1234 | key 1234
PASS  Q7  [3 beds] Middleton, WI median price: site 499900 | key 499900
PASS  Q7  [3 beds] Middleton, WI sales: site 277 | key 277
PASS  Q7  [3 beds] Charlottesville, VA median price: site 525000 | key 525000
PASS  Q7  [3 beds] Charlottesville, VA sales: site 1035 | key 1035
PASS  Q7  [3 beds] Carrboro, NC median price: site 550000 | key 550000
PASS  Q7  [3 beds] Carrboro, NC sales: site 95 | key 95
PASS  Q7  [3 beds] Chapel Hill, NC median price: site 566500 | key 566500
PASS  Q7  [3 beds] Chapel Hill, NC sales: site 1035 | key 1035
PASS  Q7  [3 beds] Pittsboro, NC median price: site 689000 | key 689000
PASS  Q7  [3 beds] Pittsboro, NC sales: site 39 | key 39
PASS  Q7  [3 beds] Davis, CA median price: site 780000 | key 780000
PASS  Q7  [3 beds] Davis, CA sales: site 424 | key 424
PASS  Q7  [3 beds] cities shown as having no sales: site [] | key []
PASS  Q7  [4 beds] city with the lowest median: site ["Urbana, IL"] | key ["Urbana, IL"]
PASS  Q7  [4 beds] cities with a sale: site 18 | key 18
PASS  Q7  [4 beds] Urbana, IL median price: site 270000 | key 270000
PASS  Q7  [4 beds] Urbana, IL sales: site 263 | key 263
PASS  Q7  [4 beds] Lafayette, IN median price: site 334000 | key 334000
PASS  Q7  [4 beds] Lafayette, IN sales: site 719 | key 719
PASS  Q7  [4 beds] Champaign, IL median price: site 337000 | key 337000
PASS  Q7  [4 beds] Champaign, IL sales: site 628 | key 628
PASS  Q7  [4 beds] Iowa City, IA median price: site 385000 | key 385000
PASS  Q7  [4 beds] Iowa City, IA sales: site 636 | key 636
PASS  Q7  [4 beds] Savoy, IL median price: site 400000 | key 400000
PASS  Q7  [4 beds] Savoy, IL sales: site 112 | key 112
PASS  Q7  [4 beds] Athens, GA median price: site 410000 | key 410000
PASS  Q7  [4 beds] Athens, GA sales: site 945 | key 945
PASS  Q7  [4 beds] West Lafayette, IN median price: site 420000 | key 420000
PASS  Q7  [4 beds] West Lafayette, IN sales: site 556 | key 556
PASS  Q7  [4 beds] Gainesville, FL median price: site 444900 | key 444900
PASS  Q7  [4 beds] Gainesville, FL sales: site 1675 | key 1675
PASS  Q7  [4 beds] Newberry, FL median price: site 451430 | key 451430
PASS  Q7  [4 beds] Newberry, FL sales: site 98 | key 98
PASS  Q7  [4 beds] Madison, WI median price: site 505500 | key 505500
PASS  Q7  [4 beds] Madison, WI sales: site 1194 | key 1194
PASS  Q7  [4 beds] State College, PA median price: site 518000 | key 518000
PASS  Q7  [4 beds] State College, PA sales: site 485 | key 485
PASS  Q7  [4 beds] Ann Arbor, MI median price: site 638250 | key 638250
PASS  Q7  [4 beds] Ann Arbor, MI sales: site 1138 | key 1138
PASS  Q7  [4 beds] Charlottesville, VA median price: site 659500 | key 659500
PASS  Q7  [4 beds] Charlottesville, VA sales: site 1078 | key 1078
PASS  Q7  [4 beds] Carrboro, NC median price: site 686250 | key 686250
PASS  Q7  [4 beds] Carrboro, NC sales: site 69 | key 69
PASS  Q7  [4 beds] Middleton, WI median price: site 700000 | key 700000
PASS  Q7  [4 beds] Middleton, WI sales: site 237 | key 237
PASS  Q7  [4 beds] Chapel Hill, NC median price: site 824500 | key 824500
PASS  Q7  [4 beds] Chapel Hill, NC sales: site 976 | key 976
PASS  Q7  [4 beds] Davis, CA median price: site 1000000 | key 1000000
PASS  Q7  [4 beds] Davis, CA sales: site 360 | key 360
PASS  Q7  [4 beds] Pittsboro, NC median price: site 1231250 | key 1231250
PASS  Q7  [4 beds] Pittsboro, NC sales: site 42 | key 42
PASS  Q7  [4 beds] cities shown as having no sales: site [] | key []
PASS  Q7  [5 beds] city with the lowest median: site ["Urbana, IL"] | key ["Urbana, IL"]
PASS  Q7  [5 beds] cities with a sale: site 18 | key 18
PASS  Q7  [5 beds] Urbana, IL median price: site 405000 | key 405000
PASS  Q7  [5 beds] Urbana, IL sales: site 57 | key 57
PASS  Q7  [5 beds] Lafayette, IN median price: site 444000 | key 444000
PASS  Q7  [5 beds] Lafayette, IN sales: site 115 | key 115
PASS  Q7  [5 beds] Newberry, FL median price: site 453700 | key 453700
PASS  Q7  [5 beds] Newberry, FL sales: site 21 | key 21
PASS  Q7  [5 beds] Champaign, IL median price: site 460000 | key 460000
PASS  Q7  [5 beds] Champaign, IL sales: site 221 | key 221
PASS  Q7  [5 beds] Savoy, IL median price: site 464500 | key 464500
PASS  Q7  [5 beds] Savoy, IL sales: site 73 | key 73
PASS  Q7  [5 beds] Iowa City, IA median price: site 519900 | key 519900
PASS  Q7  [5 beds] Iowa City, IA sales: site 327 | key 327
PASS  Q7  [5 beds] West Lafayette, IN median price: site 569950 | key 569950
PASS  Q7  [5 beds] West Lafayette, IN sales: site 154 | key 154
PASS  Q7  [5 beds] Madison, WI median price: site 600000 | key 600000
PASS  Q7  [5 beds] Madison, WI sales: site 211 | key 211
PASS  Q7  [5 beds] Gainesville, FL median price: site 625000 | key 625000
PASS  Q7  [5 beds] Gainesville, FL sales: site 310 | key 310
PASS  Q7  [5 beds] State College, PA median price: site 627700 | key 627700
PASS  Q7  [5 beds] State College, PA sales: site 136 | key 136
PASS  Q7  [5 beds] Athens, GA median price: site 628992 | key 628992
PASS  Q7  [5 beds] Athens, GA sales: site 233 | key 233
PASS  Q7  [5 beds] Ann Arbor, MI median price: site 825500 | key 825500
PASS  Q7  [5 beds] Ann Arbor, MI sales: site 344 | key 344
PASS  Q7  [5 beds] Charlottesville, VA median price: site 885000 | key 885000
PASS  Q7  [5 beds] Charlottesville, VA sales: site 373 | key 373
PASS  Q7  [5 beds] Middleton, WI median price: site 900000 | key 900000
PASS  Q7  [5 beds] Middleton, WI sales: site 91 | key 91
PASS  Q7  [5 beds] Carrboro, NC median price: site 905000 | key 905000
PASS  Q7  [5 beds] Carrboro, NC sales: site 13 | key 13
PASS  Q7  [5 beds] Chapel Hill, NC median price: site 978750 | key 978750
PASS  Q7  [5 beds] Chapel Hill, NC sales: site 464 | key 464
PASS  Q7  [5 beds] Pittsboro, NC median price: site 1281388 | key 1281388
PASS  Q7  [5 beds] Pittsboro, NC sales: site 3 | key 3
PASS  Q7  [5 beds] Davis, CA median price: site 1400000 | key 1400000
PASS  Q7  [5 beds] Davis, CA sales: site 98 | key 98
PASS  Q7  [5 beds] cities shown as having no sales: site [] | key []
PASS  Q7  [6 beds] city with the lowest median: site ["Urbana, IL"] | key ["Urbana, IL"]
PASS  Q7  [6 beds] cities with a sale: site 16 | key 16
PASS  Q7  [6 beds] Urbana, IL median price: site 310000 | key 310000
PASS  Q7  [6 beds] Urbana, IL sales: site 11 | key 11
PASS  Q7  [6 beds] Lafayette, IN median price: site 380000 | key 380000
PASS  Q7  [6 beds] Lafayette, IN sales: site 13 | key 13
PASS  Q7  [6 beds] Madison, WI median price: site 539000 | key 539000
PASS  Q7  [6 beds] Madison, WI sales: site 54 | key 54
PASS  Q7  [6 beds] State College, PA median price: site 575000 | key 575000
PASS  Q7  [6 beds] State College, PA sales: site 31 | key 31
PASS  Q7  [6 beds] Champaign, IL median price: site 602500 | key 602500
PASS  Q7  [6 beds] Champaign, IL sales: site 32 | key 32
PASS  Q7  [6 beds] Iowa City, IA median price: site 615000 | key 615000
PASS  Q7  [6 beds] Iowa City, IA sales: site 35 | key 35
PASS  Q7  [6 beds] Savoy, IL median price: site 647500 | key 647500
PASS  Q7  [6 beds] Savoy, IL sales: site 4 | key 4
PASS  Q7  [6 beds] West Lafayette, IN median price: site 694000 | key 694000
PASS  Q7  [6 beds] West Lafayette, IN sales: site 28 | key 28
PASS  Q7  [6 beds] Athens, GA median price: site 825000 | key 825000
PASS  Q7  [6 beds] Athens, GA sales: site 32 | key 32
PASS  Q7  [6 beds] Gainesville, FL median price: site 900000 | key 900000
PASS  Q7  [6 beds] Gainesville, FL sales: site 30 | key 30
PASS  Q7  [6 beds] Ann Arbor, MI median price: site 1137500 | key 1137500
PASS  Q7  [6 beds] Ann Arbor, MI sales: site 62 | key 62
PASS  Q7  [6 beds] Charlottesville, VA median price: site 1137500 | key 1137500
PASS  Q7  [6 beds] Charlottesville, VA sales: site 66 | key 66
PASS  Q7  [6 beds] Middleton, WI median price: site 1150000 | key 1150000
PASS  Q7  [6 beds] Middleton, WI sales: site 11 | key 11
PASS  Q7  [6 beds] Chapel Hill, NC median price: site 1297500 | key 1297500
PASS  Q7  [6 beds] Chapel Hill, NC sales: site 66 | key 66
PASS  Q7  [6 beds] Davis, CA median price: site 1550000 | key 1550000
PASS  Q7  [6 beds] Davis, CA sales: site 9 | key 9
PASS  Q7  [6 beds] Carrboro, NC median price: site 1637500 | key 1637500
PASS  Q7  [6 beds] Carrboro, NC sales: site 2 | key 2
PASS  Q7  [6 beds] cities shown as having no sales: site ["Newberry, FL","Pittsboro, NC"] | key ["Newberry, FL","Pittsboro, NC"]
PASS  Q7  [8 beds] city with the lowest median: site ["Urbana, IL"] | key ["Urbana, IL"]
PASS  Q7  [8 beds] cities with a sale: site 6 | key 6
PASS  Q7  [8 beds] Urbana, IL median price: site 297000 | key 297000
PASS  Q7  [8 beds] Urbana, IL sales: site 1 | key 1
PASS  Q7  [8 beds] Iowa City, IA median price: site 426625 | key 426625
PASS  Q7  [8 beds] Iowa City, IA sales: site 2 | key 2
PASS  Q7  [8 beds] Gainesville, FL median price: site 547500 | key 547500
PASS  Q7  [8 beds] Gainesville, FL sales: site 2 | key 2
PASS  Q7  [8 beds] Madison, WI median price: site 656200 | key 656200
PASS  Q7  [8 beds] Madison, WI sales: site 9 | key 9
PASS  Q7  [8 beds] Athens, GA median price: site 848000 | key 848000
PASS  Q7  [8 beds] Athens, GA sales: site 1 | key 1
PASS  Q7  [8 beds] Charlottesville, VA median price: site 1593000 | key 1593000
PASS  Q7  [8 beds] Charlottesville, VA sales: site 2 | key 2
PASS  Q7  [8 beds] cities shown as having no sales: site ["Ann Arbor, MI","Carrboro, NC","Champaign, IL","Chapel Hill, NC","Davis, CA","Lafayette, IN","Middleton, WI","Newberry, FL","Pittsboro, NC","Savoy, IL","State College, PA","West Lafayette, IN"] | key ["Ann Arbor, MI","Carrboro, NC","Champaign, IL","Chapel Hill, NC","Davis, CA","Lafayette, IN","Middleton, WI","Newberry, FL","Pittsboro, NC","Savoy, IL","State College, PA","West Lafayette, IN"]
PASS  Q8  [10000 to 5000000] city with the shortest median days: site ["Ann Arbor, MI","Carrboro, NC","Champaign, IL","Charlottesville, VA","Madison, WI"] | key ["Ann Arbor, MI","Carrboro, NC","Champaign, IL","Charlottesville, VA","Madison, WI"]
PASS  Q8  [10000 to 5000000] cities with a sale: site 18 | key 18
PASS  Q8  [10000 to 5000000] Ann Arbor, MI median days on market: site 7 | key 7
PASS  Q8  [10000 to 5000000] Ann Arbor, MI sales used: site 2448 | key 2448
PASS  Q8  [10000 to 5000000] Carrboro, NC median days on market: site 7 | key 7
PASS  Q8  [10000 to 5000000] Carrboro, NC sales used: site 149 | key 149
PASS  Q8  [10000 to 5000000] Champaign, IL median days on market: site 7 | key 7
PASS  Q8  [10000 to 5000000] Champaign, IL sales used: site 1784 | key 1784
PASS  Q8  [10000 to 5000000] Charlottesville, VA median days on market: site 7 | key 7
PASS  Q8  [10000 to 5000000] Charlottesville, VA sales used: site 2049 | key 2049
PASS  Q8  [10000 to 5000000] Madison, WI median days on market: site 7 | key 7
PASS  Q8  [10000 to 5000000] Madison, WI sales used: site 4068 | key 4068
PASS  Q8  [10000 to 5000000] State College, PA median days on market: site 8 | key 8
PASS  Q8  [10000 to 5000000] State College, PA sales used: site 908 | key 908
PASS  Q8  [10000 to 5000000] Middleton, WI median days on market: site 8 | key 8
PASS  Q8  [10000 to 5000000] Middleton, WI sales used: site 560 | key 560
PASS  Q8  [10000 to 5000000] Urbana, IL median days on market: site 8 | key 8
PASS  Q8  [10000 to 5000000] Urbana, IL sales used: site 872 | key 872
PASS  Q8  [10000 to 5000000] Lafayette, IN median days on market: site 9 | key 9
PASS  Q8  [10000 to 5000000] Lafayette, IN sales used: site 2603 | key 2603
PASS  Q8  [10000 to 5000000] Chapel Hill, NC median days on market: site 10 | key 10
PASS  Q8  [10000 to 5000000] Chapel Hill, NC sales used: site 2202 | key 2202
PASS  Q8  [10000 to 5000000] Savoy, IL median days on market: site 10.5 | key 10.5
PASS  Q8  [10000 to 5000000] Savoy, IL sales used: site 212 | key 212
PASS  Q8  [10000 to 5000000] West Lafayette, IN median days on market: site 11 | key 11
PASS  Q8  [10000 to 5000000] West Lafayette, IN sales used: site 1293 | key 1293
PASS  Q8  [10000 to 5000000] Davis, CA median days on market: site 11 | key 11
PASS  Q8  [10000 to 5000000] Davis, CA sales used: site 792 | key 792
PASS  Q8  [10000 to 5000000] Iowa City, IA median days on market: site 23.5 | key 23.5
PASS  Q8  [10000 to 5000000] Iowa City, IA sales used: site 1248 | key 1248
PASS  Q8  [10000 to 5000000] Gainesville, FL median days on market: site 25 | key 25
PASS  Q8  [10000 to 5000000] Gainesville, FL sales used: site 4372 | key 4372
PASS  Q8  [10000 to 5000000] Athens, GA median days on market: site 27 | key 27
PASS  Q8  [10000 to 5000000] Athens, GA sales used: site 2278 | key 2278
PASS  Q8  [10000 to 5000000] Pittsboro, NC median days on market: site 38 | key 38
PASS  Q8  [10000 to 5000000] Pittsboro, NC sales used: site 57 | key 57
PASS  Q8  [10000 to 5000000] Newberry, FL median days on market: site 87 | key 87
PASS  Q8  [10000 to 5000000] Newberry, FL sales used: site 133 | key 133
PASS  Q8  [200000 to 400000] city with the shortest median days: site ["Champaign, IL","Madison, WI","Savoy, IL"] | key ["Champaign, IL","Madison, WI","Savoy, IL"]
PASS  Q8  [200000 to 400000] cities with a sale: site 17 | key 17
PASS  Q8  [200000 to 400000] Savoy, IL median days on market: site 6 | key 6
PASS  Q8  [200000 to 400000] Savoy, IL sales used: site 99 | key 99
PASS  Q8  [200000 to 400000] Champaign, IL median days on market: site 6 | key 6
PASS  Q8  [200000 to 400000] Champaign, IL sales used: site 898 | key 898
PASS  Q8  [200000 to 400000] Madison, WI median days on market: site 6 | key 6
PASS  Q8  [200000 to 400000] Madison, WI sales used: site 1583 | key 1583
PASS  Q8  [200000 to 400000] West Lafayette, IN median days on market: site 7 | key 7
PASS  Q8  [200000 to 400000] West Lafayette, IN sales used: site 784 | key 784
PASS  Q8  [200000 to 400000] State College, PA median days on market: site 7 | key 7
PASS  Q8  [200000 to 400000] State College, PA sales used: site 317 | key 317
PASS  Q8  [200000 to 400000] Lafayette, IN median days on market: site 8 | key 8
PASS  Q8  [200000 to 400000] Lafayette, IN sales used: site 1642 | key 1642
PASS  Q8  [200000 to 400000] Ann Arbor, MI median days on market: site 8 | key 8
PASS  Q8  [200000 to 400000] Ann Arbor, MI sales used: site 384 | key 384
PASS  Q8  [200000 to 400000] Urbana, IL median days on market: site 9 | key 9
PASS  Q8  [200000 to 400000] Urbana, IL sales used: site 458 | key 458
PASS  Q8  [200000 to 400000] Charlottesville, VA median days on market: site 11 | key 11
PASS  Q8  [200000 to 400000] Charlottesville, VA sales used: site 220 | key 220
PASS  Q8  [200000 to 400000] Chapel Hill, NC median days on market: site 12 | key 12
PASS  Q8  [200000 to 400000] Chapel Hill, NC sales used: site 102 | key 102
PASS  Q8  [200000 to 400000] Carrboro, NC median days on market: site 12 | key 12
PASS  Q8  [200000 to 400000] Carrboro, NC sales used: site 22 | key 22
PASS  Q8  [200000 to 400000] Davis, CA median days on market: site 13 | key 13
PASS  Q8  [200000 to 400000] Davis, CA sales used: site 2 | key 2
PASS  Q8  [200000 to 400000] Iowa City, IA median days on market: site 17 | key 17
PASS  Q8  [200000 to 400000] Iowa City, IA sales used: site 655 | key 655
PASS  Q8  [200000 to 400000] Gainesville, FL median days on market: site 23 | key 23
PASS  Q8  [200000 to 400000] Gainesville, FL sales used: site 2382 | key 2382
PASS  Q8  [200000 to 400000] Athens, GA median days on market: site 25 | key 25
PASS  Q8  [200000 to 400000] Athens, GA sales used: site 1286 | key 1286
PASS  Q8  [200000 to 400000] Newberry, FL median days on market: site 32.5 | key 32.5
PASS  Q8  [200000 to 400000] Newberry, FL sales used: site 26 | key 26
PASS  Q8  [200000 to 400000] Middleton, WI median days on market: site 44 | key 44
PASS  Q8  [200000 to 400000] Middleton, WI sales used: site 53 | key 53
PASS  Q8  [0 to 150000] city with the shortest median days: site ["Chapel Hill, NC","West Lafayette, IN"] | key ["Chapel Hill, NC","West Lafayette, IN"]
PASS  Q8  [0 to 150000] cities with a sale: site 13 | key 13
PASS  Q8  [0 to 150000] Chapel Hill, NC median days on market: site 3 | key 3
PASS  Q8  [0 to 150000] Chapel Hill, NC sales used: site 1 | key 1
PASS  Q8  [0 to 150000] West Lafayette, IN median days on market: site 3 | key 3
PASS  Q8  [0 to 150000] West Lafayette, IN sales used: site 5 | key 5
PASS  Q8  [0 to 150000] Madison, WI median days on market: site 5 | key 5
PASS  Q8  [0 to 150000] Madison, WI sales used: site 1 | key 1
PASS  Q8  [0 to 150000] Lafayette, IN median days on market: site 5.5 | key 5.5
PASS  Q8  [0 to 150000] Lafayette, IN sales used: site 182 | key 182
PASS  Q8  [0 to 150000] Urbana, IL median days on market: site 6 | key 6
PASS  Q8  [0 to 150000] Urbana, IL sales used: site 194 | key 194
PASS  Q8  [0 to 150000] Champaign, IL median days on market: site 8 | key 8
PASS  Q8  [0 to 150000] Champaign, IL sales used: site 299 | key 299
PASS  Q8  [0 to 150000] State College, PA median days on market: site 11 | key 11
PASS  Q8  [0 to 150000] State College, PA sales used: site 1 | key 1
PASS  Q8  [0 to 150000] Ann Arbor, MI median days on market: site 15 | key 15
PASS  Q8  [0 to 150000] Ann Arbor, MI sales used: site 2 | key 2
PASS  Q8  [0 to 150000] Gainesville, FL median days on market: site 20.5 | key 20.5
PASS  Q8  [0 to 150000] Gainesville, FL sales used: site 126 | key 126
PASS  Q8  [0 to 150000] Iowa City, IA median days on market: site 21.5 | key 21.5
PASS  Q8  [0 to 150000] Iowa City, IA sales used: site 28 | key 28
PASS  Q8  [0 to 150000] Athens, GA median days on market: site 23 | key 23
PASS  Q8  [0 to 150000] Athens, GA sales used: site 24 | key 24
PASS  Q8  [0 to 150000] Charlottesville, VA median days on market: site 56 | key 56
PASS  Q8  [0 to 150000] Charlottesville, VA sales used: site 1 | key 1
PASS  Q8  [0 to 150000] Savoy, IL median days on market: site 104 | key 104
PASS  Q8  [0 to 150000] Savoy, IL sales used: site 1 | key 1
PASS  Q8  [1000000 to 9000000] city with the shortest median days: site ["Carrboro, NC","Charlottesville, VA","Madison, WI"] | key ["Carrboro, NC","Charlottesville, VA","Madison, WI"]
PASS  Q8  [1000000 to 9000000] cities with a sale: site 18 | key 18
PASS  Q8  [1000000 to 9000000] Carrboro, NC median days on market: site 7 | key 7
PASS  Q8  [1000000 to 9000000] Carrboro, NC sales used: site 11 | key 11
PASS  Q8  [1000000 to 9000000] Charlottesville, VA median days on market: site 7 | key 7
PASS  Q8  [1000000 to 9000000] Charlottesville, VA sales used: site 339 | key 339
PASS  Q8  [1000000 to 9000000] Madison, WI median days on market: site 7 | key 7
PASS  Q8  [1000000 to 9000000] Madison, WI sales used: site 101 | key 101
PASS  Q8  [1000000 to 9000000] Middleton, WI median days on market: site 9.5 | key 9.5
PASS  Q8  [1000000 to 9000000] Middleton, WI sales used: site 64 | key 64
PASS  Q8  [1000000 to 9000000] Ann Arbor, MI median days on market: site 10 | key 10
PASS  Q8  [1000000 to 9000000] Ann Arbor, MI sales used: site 306 | key 306
PASS  Q8  [1000000 to 9000000] Davis, CA median days on market: site 10 | key 10
PASS  Q8  [1000000 to 9000000] Davis, CA sales used: site 284 | key 284
PASS  Q8  [1000000 to 9000000] Chapel Hill, NC median days on market: site 17 | key 17
PASS  Q8  [1000000 to 9000000] Chapel Hill, NC sales used: site 503 | key 503
PASS  Q8  [1000000 to 9000000] State College, PA median days on market: site 31 | key 31
PASS  Q8  [1000000 to 9000000] State College, PA sales used: site 17 | key 17
PASS  Q8  [1000000 to 9000000] Savoy, IL median days on market: site 37.5 | key 37.5
PASS  Q8  [1000000 to 9000000] Savoy, IL sales used: site 2 | key 2
PASS  Q8  [1000000 to 9000000] Gainesville, FL median days on market: site 39 | key 39
PASS  Q8  [1000000 to 9000000] Gainesville, FL sales used: site 110 | key 110
PASS  Q8  [1000000 to 9000000] Iowa City, IA median days on market: site 41 | key 41
PASS  Q8  [1000000 to 9000000] Iowa City, IA sales used: site 23 | key 23
PASS  Q8  [1000000 to 9000000] Lafayette, IN median days on market: site 45 | key 45
PASS  Q8  [1000000 to 9000000] Lafayette, IN sales used: site 5 | key 5
PASS  Q8  [1000000 to 9000000] Pittsboro, NC median days on market: site 46 | key 46
PASS  Q8  [1000000 to 9000000] Pittsboro, NC sales used: site 30 | key 30
PASS  Q8  [1000000 to 9000000] Athens, GA median days on market: site 47 | key 47
PASS  Q8  [1000000 to 9000000] Athens, GA sales used: site 109 | key 109
PASS  Q8  [1000000 to 9000000] Urbana, IL median days on market: site 63 | key 63
PASS  Q8  [1000000 to 9000000] Urbana, IL sales used: site 1 | key 1
PASS  Q8  [1000000 to 9000000] West Lafayette, IN median days on market: site 74.5 | key 74.5
PASS  Q8  [1000000 to 9000000] West Lafayette, IN sales used: site 12 | key 12
PASS  Q8  [1000000 to 9000000] Champaign, IL median days on market: site 75.5 | key 75.5
PASS  Q8  [1000000 to 9000000] Champaign, IL sales used: site 8 | key 8
PASS  Q8  [1000000 to 9000000] Newberry, FL median days on market: site 114 | key 114
PASS  Q8  [1000000 to 9000000] Newberry, FL sales used: site 6 | key 6
PASS  Q8  [400000 to 400000] city with the shortest median days: site ["Iowa City, IA"] | key ["Iowa City, IA"]
PASS  Q8  [400000 to 400000] cities with a sale: site 16 | key 16
PASS  Q8  [400000 to 400000] Iowa City, IA median days on market: site 5 | key 5
PASS  Q8  [400000 to 400000] Iowa City, IA sales used: site 10 | key 10
PASS  Q8  [400000 to 400000] Ann Arbor, MI median days on market: site 6 | key 6
PASS  Q8  [400000 to 400000] Ann Arbor, MI sales used: site 20 | key 20
PASS  Q8  [400000 to 400000] Madison, WI median days on market: site 7 | key 7
PASS  Q8  [400000 to 400000] Madison, WI sales used: site 81 | key 81
PASS  Q8  [400000 to 400000] State College, PA median days on market: site 7 | key 7
PASS  Q8  [400000 to 400000] State College, PA sales used: site 10 | key 10
PASS  Q8  [400000 to 400000] Champaign, IL median days on market: site 8.5 | key 8.5
PASS  Q8  [400000 to 400000] Champaign, IL sales used: site 4 | key 4
PASS  Q8  [400000 to 400000] Savoy, IL median days on market: site 11.5 | key 11.5
PASS  Q8  [400000 to 400000] Savoy, IL sales used: site 4 | key 4
PASS  Q8  [400000 to 400000] Urbana, IL median days on market: site 12 | key 12
PASS  Q8  [400000 to 400000] Urbana, IL sales used: site 3 | key 3
PASS  Q8  [400000 to 400000] Charlottesville, VA median days on market: site 14.5 | key 14.5
PASS  Q8  [400000 to 400000] Charlottesville, VA sales used: site 12 | key 12
PASS  Q8  [400000 to 400000] Gainesville, FL median days on market: site 16 | key 16
PASS  Q8  [400000 to 400000] Gainesville, FL sales used: site 33 | key 33
PASS  Q8  [400000 to 400000] West Lafayette, IN median days on market: site 16 | key 16
PASS  Q8  [400000 to 400000] West Lafayette, IN sales used: site 16 | key 16
PASS  Q8  [400000 to 400000] Athens, GA median days on market: site 22 | key 22
PASS  Q8  [400000 to 400000] Athens, GA sales used: site 30 | key 30
PASS  Q8  [400000 to 400000] Chapel Hill, NC median days on market: site 22 | key 22
PASS  Q8  [400000 to 400000] Chapel Hill, NC sales used: site 6 | key 6
PASS  Q8  [400000 to 400000] Middleton, WI median days on market: site 28 | key 28
PASS  Q8  [400000 to 400000] Middleton, WI sales used: site 4 | key 4
PASS  Q8  [400000 to 400000] Lafayette, IN median days on market: site 30 | key 30
PASS  Q8  [400000 to 400000] Lafayette, IN sales used: site 16 | key 16
PASS  Q8  [400000 to 400000] Carrboro, NC median days on market: site 34 | key 34
PASS  Q8  [400000 to 400000] Carrboro, NC sales used: site 2 | key 2
PASS  Q8  [400000 to 400000] Newberry, FL median days on market: site 49 | key 49
PASS  Q8  [400000 to 400000] Newberry, FL sales used: site 2 | key 2
PASS  Q9  [Champaign, IL, 2025] sales in each month, Jan to Dec: site [32,45,47,54,74,86,76,77,61,70,46,49] | key [32,45,47,54,74,86,76,77,61,70,46,49]
PASS  Q9  [Champaign, IL, 2025] total sales: site 717 | key 717
PASS  Q9  [Champaign, IL, 2025] busiest month or months: site [6] | key [6]
PASS  Q9  [Madison, WI, 2024] sales in each month, Jan to Dec: site [69,80,115,152,178,181,176,195,133,149,122,124] | key [69,80,115,152,178,181,176,195,133,149,122,124]
PASS  Q9  [Madison, WI, 2024] total sales: site 1674 | key 1674
PASS  Q9  [Madison, WI, 2024] busiest month or months: site [8] | key [8]
PASS  Q9  [Davis, CA, 2023] sales in each month, Jan to Dec: site [0,0,8,35,40,35,32,24,25,27,16,13] | key [0,0,8,35,40,35,32,24,25,27,16,13]
PASS  Q9  [Davis, CA, 2023] total sales: site 255 | key 255
PASS  Q9  [Davis, CA, 2023] busiest month or months: site [5] | key [5]
PASS  Q9  [Pittsboro, NC, 2026] sales in each month, Jan to Dec: site [2,1,1,0,0,0,0,0,0,0,0,0] | key [2,1,1,0,0,0,0,0,0,0,0,0]
PASS  Q9  [Pittsboro, NC, 2026] total sales: site 4 | key 4
PASS  Q9  [Pittsboro, NC, 2026] busiest month or months: site [1] | key [1]
PASS  Q9  [Gainesville, FL, 2022] sales in each month, Jan to Dec: site [0,0,0,0,0,0,0,0,0,0,0,0] | key [0,0,0,0,0,0,0,0,0,0,0,0]
PASS  Q9  [Gainesville, FL, 2022] total sales: site 0 | key 0
PASS  Q9  [Gainesville, FL, 2022] busiest month or months: site [] | key []
PASS  Q10  [University of Illinois Urbana-Champaign, budget 400000, 3+ beds] sales: site 2601 | key 2601
PASS  Q10  [University of Illinois Urbana-Champaign, budget 400000, 3+ beds] median miles to campus: site 2.8 | key 2.8
PASS  Q10  [University of Illinois Urbana-Champaign, budget 400000, 3+ beds] histogram bars add up to the sales: site 2601 | key 2601
PASS  Q10  [University of Illinois Urbana-Champaign, budget 250000, 4+ beds] sales: site 329 | key 329
PASS  Q10  [University of Illinois Urbana-Champaign, budget 250000, 4+ beds] median miles to campus: site 2.4 | key 2.4
PASS  Q10  [University of Illinois Urbana-Champaign, budget 250000, 4+ beds] histogram bars add up to the sales: site 329 | key 329
PASS  Q10  [University of Michigan, budget 600000, 2+ beds] sales: site 1649 | key 1649
PASS  Q10  [University of Michigan, budget 600000, 2+ beds] median miles to campus: site 2.6 | key 2.6
PASS  Q10  [University of Michigan, budget 600000, 2+ beds] histogram bars add up to the sales: site 1649 | key 1649
PASS  Q10  [University of California, Davis, budget 500000, 3+ beds] sales: site 19 | key 19
PASS  Q10  [University of California, Davis, budget 500000, 3+ beds] median miles to campus: site 2 | key 2
PASS  Q10  [University of California, Davis, budget 500000, 3+ beds] histogram bars add up to the sales: site 19 | key 19
PASS  Q10  [University of California, Davis, budget 9000000, 1+ beds] sales: site 941 | key 941
PASS  Q10  [University of California, Davis, budget 9000000, 1+ beds] median miles to campus: site 2 | key 2
PASS  Q10  [University of California, Davis, budget 9000000, 1+ beds] histogram bars add up to the sales: site 941 | key 941
PASS  Q10  [University of Illinois Urbana-Champaign, budget 5000, 1+ beds] sales: site 0 | key 0
PASS  Q10  [University of Illinois Urbana-Champaign, budget 5000, 1+ beds] median miles to campus: site null | key null
PASS  Q10  [University of Illinois Urbana-Champaign, budget 5000, 1+ beds] histogram bars add up to the sales: site 0 | key 0

rows      6 passed    0 failed
facts    27 passed    0 failed
Q1       38 passed    0 failed
Q2       95 passed    0 failed
Q3       91 passed    0 failed
Q4       57 passed    0 failed
Q5       25 passed    0 failed
Q6       47 passed    0 failed
Q7      239 passed    0 failed
Q8      174 passed    0 failed
Q9       15 passed    0 failed
Q10      18 passed    0 failed
TOTAL   832 passed    0 failed
```
