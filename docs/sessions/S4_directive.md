> **Session pending: S4** (final project, round 1). Written 2026-12-05 by Cowork after the Part 2 planning session. Rewritten before every Code session. The S3 directive is in `Claude/archive/`.

Claude-to-Claude handoff for the **BDI 475 website project, Part 2 (Final Project)**. Krishan's interface is the Cowork session, not this file.

**Workflow:** Cowork writes this file → Code reads it, executes, writes `session_output.md` → Cowork debriefs into `S<n> results.md`. Full implementation autonomy inside the frame below: make the call, record it, flag it if it changes direction. No plan-approval step.

---

## ① CONTEXT CONFIRMATION — permanent, Code only
On reading this file, output before doing anything else:
> "Context received from claude_current.md — [DATE]. Session: [S<n>]. Goal: [one line]. Proceeding."

## ② SESSION RECORD PROTOCOL — permanent (changed for Part 2)

The graders are given these handoff files as the record of the agent sessions, so they now live in the repo as well as the vault.

1. **First step of every session:** copy this file, unchanged, to `docs/sessions/S<n>_directive.md` in the repo and commit it.
2. **Last step before the push:** write the session output to `docs/sessions/S<n>_output.md` in the repo and commit it. Then copy the same text to `~/Obsidian/UIUC vault/Active courses/BDI 475/Website project/Claude/session_output.md` (overwrite). If the vault is not reachable, say so in the first line of the repo copy.
3. Keep `docs/sessions/README.md` as the index of the session record, written for a grader who has never seen the project: two or three sentences on how the work is run (a planning and review session in Claude writes a directive; Claude Code, running locally, carries it out and writes an output report; the next directive follows from a review of that report), then a table with one row per session: session, date, model, scope in one line, links to its directive and output files, and its commit range. Create it in S4 and add a row every session. Link it from the main `README.md` when that is rewritten in S5.
4. State the exact model you are running as on the first line of the output (Krishan must submit the exact model name).

Sections: `DATE | GOAL | MODEL` · `COMMANDS RUN` · `OUTPUTS` (every file, path, size; every printed report in full) · `DECISIONS` (what and why) · `DIRECTION CHANGES` · `WRONG OR STALE` (anything in this file, the assignment or the repo docs found wrong) · `FILES CHANGED` (by commit) · `MISTAKES CAUGHT` (what you got wrong and fixed mid-session, and how you noticed) · `NEXT STEPS`. Write it for a reader outside the project: plain sentences, no private shorthand.

## ③ CONTEXT

**Assignment:** Final Project = Website Project Part 2, 140 points, due Tue 2026-12-15 11:59 pm, late is a zero. **Krishan's own target: finished this weekend (Sun 2026-12-06).** Full assignment text: `docs/final_project_assignment.md` in the repo (Cowork copied it there; read it in full before coding). Submission (Canvas): repo URL, site URL, agent and exact model, and for an agent that runs on the student's own computer the tool name and "local" in place of session links; graders then use the commit history and may ask to review sessions. The `docs/sessions/` record is there so they do not need to ask.

**Points:** Q1–Q10 50 (3 answer + 2 chart each) · ten required features 50 · design 20 · insights 10 · repo and submission 10.

**Repo:** `~/Documents/bdi475-website-project`, branch `main`, origin `krishanpuri32/bdi475-website-project`, published by GitHub Pages on every push to `main`. Live: `https://krishanpuri32.github.io/bdi475-website-project/`. HEAD at handoff: `7bb60ef` plus two uncommitted files from Cowork (`scripts/answer_key.py`, `docs/answer_key.json`) and `docs/final_project_assignment.md`. Commit those three first.

**Part 1 (done, graded separately):** `index.html` is a sale-price estimator fed by `scripts/build_model.py` → `site_data/model.json`, `site_data/comps.json`. **Krishan's decision: keep it.** Move it to `estimator.html` (same behaviour, same numbers: Champaign defaults must still give \$250,589, range \$164,942 to \$355,081) and link it from the new site's navigation. Its row filters (living area, beds, baths) belong to the estimator only and must not leak into Q1–Q10.

**Session plan (three sessions, then design rounds):**

| Session | Scope |
|---|---|
| **S4 (this one)** | Site data script, page scaffold, Q1–Q10 with charts, number check against the answer key |
| S5 | The ten required features, insights P1 and P2, data and methods section, README |
| S6, S7, S8 | Design rounds 1 to 3, one or more commits each, each described in its commit message |

**Guardrails (permanent for Part 2):**
- Never write to `data/`. `git status` must show nothing there.
- **Rules for every number** (assignment page): valid price = `sale_price` from 10,000 to 5,000,000 inclusive · city = city plus state ("Champaign, IL", 18 values) · campus area = `university` (11 values) · days on market = `contract_date` − `list_date` in days, both dates required, blank is not zero · year and month from `sale_date` · median unless the question says mean · never de-duplicate; `listing_id` is the key · report every city or campus area that ties.
- Medians of an even count average the two middle values (Pittsboro's Q1 median is \$876,985.50). Do the tie test on unrounded values.
- No typed-in figures. Every number on the site is computed in the browser from the site data file, or produced by a committed script. Q7–Q10 must be computed live from the data at any setting.
- Plain HTML, CSS and JS, no build step, relative paths, libraries by script tag from a CDN (pin versions). No server code. No secrets.
- **Git:** one commit per unit of work (one per question or small group, one per feature later), plain messages that say what changed. Graders read the history. Commit on `main`; push once at the end after the checks in ⑤. No force-push, no squashing.
- Krishan does not run code or a local server. Tell him what to check on the live site.

## ④ S4 DIRECTIVE — data, scaffold, Q1 to Q10

**0. Housekeeping commits.** (a) This directive to `docs/sessions/S4_directive.md`. (b) `scripts/answer_key.py`, `docs/answer_key.json`, `docs/final_project_assignment.md`. (c) Update `CLAUDE.md`: site data now also comes from the new script in item 1; add the rules-for-every-number list above.

**1. Site data script.** `scripts/build_site_data.py` reads the CSV and writes `site_data/sales.json`: all 35,442 rows, no filtering, only the columns the site needs, in a compact column-oriented layout (arrays per column, cities and campus areas as integer codes with lookup lists, dates as `YYYY-MM-DD` strings or split year/month plus a precomputed days-on-market that is `null` when either date is blank). Needed columns: `listing_id`, city+state, `university`, `latitude`, `longitude`, `miles_to_campus`, `sale_date` year and month, days on market, `sale_price`, `beds`, `baths`, `living_area_sqft`, `year_built`, `has_garage`, `has_basement`, `has_fireplace`, `tax_annual_amount`. Blanks stay `null` (never 0). Also write per-city and per-campus-area map points as the median latitude and longitude of their sales. Report the file size; aim for under about 3 MB.

**2. Compute module.** Put every calculation in one plain JS file with no DOM access (e.g. `js/compute.js`): median, the valid-price test, group-by helpers, and one function per question returning the answer and the chart's table. Q7–Q10 take the visitor's settings as arguments. The page and the check in item 5 both use this file.

**3. Page.** New `index.html`: a single long report-style page. Header with site title and navigation · short intro · placeholder "Explore" section (filters, map, table and comparison arrive in S5; leave an honest heading out rather than placeholder text if empty) · Q1 to Q10, each its own section labelled **Q1** … **Q10** with the question, a written answer stating the exact numbers, and a chart · link to `estimator.html`. Show a loading message while the data loads. Basic clean styling only; design rounds come later, but set up CSS custom properties for colors now so the light/dark toggle in S5 is cheap, and make charts read their colors from them.

**4. Charts.** Use Apache ECharts from a CDN unless you have a better reason. At least three chart types across the ten; suggested:

| Q | Chart | Notes |
|---|---|---|
| Q1 | Horizontal bar, 18 cities sorted | Answer city in the accent color |
| Q2 | Dumbbell (mean and median per city) | All rows; sentence on the cause: name the largest sales in the answer city, computed, not typed |
| Q3 | Slope chart, rank with all rows → rank with valid prices | Label the cities that move and by how many positions |
| Q4 | Diverging bar, percent change by campus area | Increases and decreases in different colors |
| Q5 | Bar or dot plot, median days by campus area | Slowest and fastest highlighted; all tied areas reported |
| Q6 | Bar, tax as percent of price by campus area | Highest and lowest highlighted |
| Q7 | Bar with sale counts | Control: bedrooms, exactly; offer every value in the data (1 to 34) |
| Q8 | Bar with counts used | Controls: min and max price as number inputs, any amount; clamp to the valid range in the calculation, not in the input |
| Q9 | Column or line, Jan to Dec | Controls: city, year (2023–2026); all rows with a sale date; busiest month(s) in the accent color; zero months shown as zero |
| Q10 | Histogram of miles to campus with the median marked | Controls: campus area, max budget (number input), min bedrooms |

Every chart: title, axis labels, formatted numbers (\$410,000, 7.6%), key values labelled or in the tooltip. Written answers and charts update together for Q7–Q10. Handle empty results with a plain message (e.g. a bedroom count with no sales in a city: that city has no median and is left out of "lowest", and shown as "no sales").

**5. Number check.** `docs/answer_key.json` holds Cowork's pandas answers: Q1–Q6 in full and Q7–Q10 at several test settings. Write a check that runs `js/compute.js` over `site_data/sales.json` and compares every value to the key (Node if available on this machine, otherwise a `check.html` page that prints pass/fail). Commit the check. Report every comparison in the session output. If the site and the key disagree, find out which is wrong and say so; do not edit the key to match.

**Reference answers (pandas, Cowork, 2026-12-05; two confirmed again in SQLite):** 35,442 rows, 35,371 with a valid price (40 below, 31 above).
- **Q1:** Davis, CA \$889,000. Next: Pittsboro \$876,985.50, Chapel Hill \$734,000. Lowest: Urbana \$229,900.
- **Q2:** Athens, GA: mean \$491,376.90, median \$370,000, gap 32.80%. Cause: one sale recorded at \$81,510,000 (2024-01-02). Next: Charlottesville 29.29%.
- **Q3:** Three cities change rank. Athens 9 → 11 (down 2); Madison 10 → 9 and State College 11 → 10 (up 1 each).
- **Q4:** Largest increase: University of Illinois Urbana-Champaign, +7.55% (\$245,000 → \$263,500). Decreases: UC Davis −1.67%, UNC Chapel Hill −4.63%.
- **Q5:** Slowest: University of Georgia, 27 days. Fastest: a four-way tie at 7 days (Illinois, Michigan, Virginia, Wisconsin-Madison); report all four. 28,028 rows used. Applying or not applying the price scope gives the same medians.
- **Q6:** Highest: Illinois 1.93%. Lowest: Purdue 0.63%. 34,683 rows used.
- **Q7 (3 beds):** Champaign, IL \$215,000 on 1,106 sales. **(1 bed):** Urbana \$82,500 on 5 sales; only 15 cities have a 1-bed sale.
- **Q8 (\$200,000–\$400,000):** three-way tie at 6 days: Champaign, Madison, Savoy. **(\$400,000–\$400,000):** Iowa City, 5 days, 10 sales.
- **Q9 (Champaign, IL, 2025):** 32, 45, 47, 54, 74, 86, 76, 77, 61, 70, 46, 49; busiest June (86). **(Davis, CA, 2023):** Jan and Feb are 0 (data starts 2023-03-27).
- **Q10 (Illinois, \$400,000, 3+ beds):** median 2.8 miles, 2,601 sales. **(UC Davis, \$9,000,000, 1+):** 941 sales, 2.0 miles (budget above \$5,000,000 changes nothing).

**Out of scope for S4:** the ten features (filters, map, range slider, feature filter, URL state, comparison, table, dark mode, methods section), insights, README, design polish. Responsive basics are welcome if free.

## ⑤ CHECKS BEFORE PUSH

1. The number check passes on every key value; the full pass/fail list is in the session output.
2. `index.html` loads with no console errors; Q7–Q10 controls change both text and chart.
3. `estimator.html` still gives \$250,589 and \$164,942 to \$355,081 for the Champaign defaults; `model.json` and `comps.json` are byte-identical to `7bb60ef`.
4. At least three chart types are in use.
5. `git status` shows nothing under `data/`; history is one commit per unit of work.
6. After the push, the Actions run is green and the live page loads. Tell Krishan which three or four things to look at on the live site.
