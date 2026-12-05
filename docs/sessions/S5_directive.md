> **Session pending: S5** (final project, round 2). Written 2026-12-05 by Cowork after the S4 debrief. Rewritten before every Code session. Earlier directives are in `Claude/archive/` and in the repo under `docs/sessions/`.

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

**Assignment:** Final Project = Website Project Part 2, 140 points, due Tue 2026-12-15 11:59 pm, late is a zero. **Krishan's target: finished this weekend (Sun 2026-12-06).** Full text: `docs/final_project_assignment.md`. Read Parts 2, 3, 4 and 5 again before starting.

**Points:** Q1–Q10 50 (built in S4) · **ten required features 50 (this session)** · design 20 (S6–S8) · **insights 10 (this session)** · **repo and submission 10 (README this session)**.

**Repo:** `~/Documents/bdi475-website-project`, branch `main`, origin `krishanpuri32/bdi475-website-project`, GitHub Pages on every push to `main`. Live: `https://krishanpuri32.github.io/bdi475-website-project/`. HEAD at handoff: `6b5196e` (S4, pushed, live, Krishan ran the S4 live checks and all passed).

**State after S4:** `index.html` is a long report page with Q1–Q10, each with a computed written answer, an ECharts chart and a table of values. `js/compute.js` holds every calculation (no page code); `js/app.js` holds loading, formatting, chart helpers and `App.renderAll()`; `js/questions.js` holds the ten sections. `site_data/sales.json` has all 35,442 rows and 19 columns, plus one map point per city and per campus area. `css/style.css` uses custom properties with dark values already defined under `data-theme="dark"`. `scripts/check_answers.js` compares `compute.js` with `docs/answer_key.json`: 832 of 832 pass. Cowork reran the check and also compared four settings that are not in the key (Q7 at 7 bedrooms, Q8 at \$123,456–\$345,678, Q9 Champaign 2024, Q10 UC Davis \$333,333 2+) against fresh pandas results: all match. `estimator.html` is the Part 1 estimator, untouched.

**Decisions from the S4 debrief (Krishan and Cowork):**
- Q7–Q10 keep their own controls. The site-wide filters do **not** feed them, and never touch Q1–Q6.
- The 3.20 MB data file is accepted.
- All S4 calls by Code are kept (number box for Q7, two-decimal percentages, tables of values, shortened campus names on axes).

**Session plan:** S5 (this one) features, insights, methods, README · S6, S7, S8 design rounds 1 to 3. Do not spend S5 time on visual polish beyond what a feature needs to be usable; do keep everything on the existing custom properties so the design rounds are cheap.

**Guardrails (permanent for Part 2):**
- Never write to `data/`. `git status` must show nothing there.
- **Rules for every number:** valid price = `sale_price` from 10,000 to 5,000,000 inclusive · city = city plus state (18) · campus area = `university` (11) · days on market = `contract_date` − `list_date`, both dates required, blank is not zero · year and month from `sale_date` · median unless the question says mean · never de-duplicate · report every tie. Medians of an even count average the two middle values.
- No typed-in figures, in the page, the insights or the README. Every number is computed in the browser from `sales.json` or produced by a committed script.
- All new calculations go in `js/compute.js` (or a second file with the same no-page-code rule), so they can be checked from Node.
- Plain HTML, CSS and JS, no build step, relative paths, CDN libraries pinned with an integrity hash. No server code. No secrets. Nothing personal in the page address.
- **Git:** commit on `main`, **one commit per feature** (ten features, so at least ten commits, each message naming the feature, e.g. "Feature 3: range filter for living area and year built, slider and number inputs in sync"), plus separate commits for insights, methods and README. Push once at the end after ⑤. No force-push, no squashing.
- Krishan does not run code or a local server. Tell him what to check on the live site.
- Writing the session output: use the file-writing tool, not a shell heredoc (the S4 report slip).

## ④ S5 DIRECTIVE — ten required features, insights, methods, README

Add an **Explore** section between the intro and Q1, with navigation links to it. It holds features 1–7. State at the top of the section, in one sentence, that it uses sales with a valid price and that Q1 to Q10 below do not change with these filters.

**One filter state.** Keep a single filter object and one function in `compute.js` that returns the matching row numbers. Everything in Explore (key numbers, charts, map, comparison, table) reads from it.

**Feature 1. Filters and key numbers.**
- Location: campus area or city (one grouped list, or two linked lists; "All" by default).
- Year of sale: All, 2023, 2024, 2025, 2026.
- Bedrooms: Any, each of 1 to 6 exactly, and "7 or more".
- Price range: minimum and maximum number inputs, any amount, ends included, cut to the valid range in the calculation as Q8 does.
- A "Reset filters" button.
- Key numbers that update at once: number of sales, median sale price, median days on market (say how many sales it uses), median living area, median miles to campus.
- Two charts that follow the filters: median sale price by month of sale (line, with the sales count in the tooltip) and a histogram of sale prices. These are the "related charts" the map must also filter.

**Feature 2. Map filter.** An interactive map (Leaflet from a CDN, with a light and a dark tile layer that carry their attribution; CARTO basemaps or similar that need no key) with one marker per city at the median latitude and longitude already in `sales.json`, sized by number of sales under the current filters. Clicking a marker sets the location filter to that city, which updates the key numbers, charts and table; clicking it again, or "All", clears it. The selected marker is in the accent color. Markers are keyboard reachable and named. Add a small switch for city markers or campus-area markers if cheap. If the tiles fail to load the markers must still work.

**Feature 3. Range filter with slider and number inputs.** For **living area** and **year built** (two filters; distance to campus as a third if cheap). Each has a two-handle range slider and minimum and maximum number inputs that stay in sync both ways: dragging updates the boxes, typing updates the handles, and out-of-order or out-of-range entries are corrected with a plain note. A range filter left at its full extent keeps rows where that value is blank; once narrowed it leaves them out, and the section says so with the count of blanks (376 blank living areas, 1 blank year built; compute them). Living area runs to 121,392 sq ft because of a few impossible values, so give the slider a sensible working range (for example a top stop of "8,000 or more") while the number box still accepts any amount. Must work by touch and by keyboard.

**Feature 4. Home feature filter.** Garage, basement and fireplace, each with Any, Yes, No and Unknown. A blank is Unknown, never No. Show the count for each choice under the current other filters if cheap. Garage is never blank in this data, so Unknown returns no sales there: keep the choice (the assignment requires it) and let the empty state explain it.

**Feature 5. Shareable filters.** Every setting is written to the page address as it changes (`history.replaceState`, short readable keys, defaults left out): all Explore filters, the map selection, the comparison pair, the table sort, and the Q7–Q10 settings. Opening a copied address restores the same view, including after a reload. Add a "Copy link" button that confirms it copied. Bad or unknown values in an address are ignored without errors.

**Feature 6. Side-by-side comparison.** Pick any two campus areas or cities (mixing allowed). Two columns show, at least: median sale price, number of sales, median days on market, median living area, median miles to campus, and median price per square foot (rows with a living area above 0 only; say so). Add one chart comparing the two (for example their monthly median price lines, or overlaid price histograms). The comparison follows the other Explore filters (year, bedrooms, price, ranges, features) but not the location filter; say that in one line. Sensible default pair, for example Champaign, IL and Ann Arbor, MI.

**Feature 7. Sortable table.** One row per city under the current filters (with a switch to one row per campus area if cheap): city, campus area, sales, median price, mean price, median days on market, median living area, median miles. Clicking a column header sorts, clicking again reverses; the sorted column and direction are shown with real icons (inline SVG, not arrow characters) and `aria-sort`; headers are buttons that work from the keyboard. Cities with no matching sales show a dash and sort last. The table scrolls inside its own box on a phone.

**Feature 8. Responsive layout.** Desktop, tablet and phone. At 375 px wide nothing needs sideways scrolling: filters stack, charts resize, the map and table fit their boxes. Test at 1280, 768 and 375 and report the measured page width against the window width at each.

**Feature 9. Light and dark modes.** A toggle in the header. First visit follows the system setting; the choice is remembered (local storage inside try/catch) and can also be in the page address. Charts, map tiles, markers, controls, tables and the estimator page all follow. Check text contrast in both modes.

**Feature 10. Data and methods section.** After Q10. States: the price rule and how many rows it removes at each end; city and campus area definitions; how days on market is computed and how many rows have both dates; how missing values are handled in each filter and each calculation (blank is unknown, never zero or "No"); the even-count median; that ties are all reported; that rows are never de-duplicated and why; the Q6 tax rule; that the data sheet's own city medians use a \$1,000 floor so three differ slightly from Q1; the chart types used for Q1–Q10 (list them; at least three); the dataset citation from the data sheet; a line on how the numbers were checked (the pandas answer key and the 832-comparison check) with links to `scripts/` and `docs/sessions/`.

**Empty and loading states.** When the filters match no sales: a friendly message, a reset button, no broken charts, and key numbers shown as a dash. Keep the loading message.

**Insights section** (after Q10, before Data and methods, titled **Insights**). Two answers, each **150 to 300 words** (count them and report the counts).

- **P1. Data quality.** Use problem 3 from the data sheet, "Some prices are impossible". Explain the rule used (10,000 to 5,000,000 inclusive, a scope rule, not a claim the other prices are wrong) and show its effect with computed numbers: 71 rows removed (40 below, 31 above); Athens, GA's mean with all rows against valid prices and its rank falling from 9 to 11; that one \$81,510,000 sale explains most of it (Athens' mean and gap without that one row: about \$462,575 and 25.02%, which would put it behind Charlottesville); and that medians barely move (give the largest change in any city's median). Include a small table or chart of before and after. Every number computed in the page, none typed.
- **P2. Working with a coding agent.** Krishan's own experience and choices, given to Cowork on 2026-12-05. Write it in the first person, plainly, from these facts only; do not add experiences he did not have.
  - **His preference: the coding agent.**
  - How it differed from a notebook: in a notebook he would write each pandas step and see each result as he went; here he wrote directives, the agent wrote the code, and his job became deciding what to build and checking numbers.
  - Example 1, the answer-key cross-check: the answers were computed twice, once in pandas by a separate planning session and once by the site's JavaScript, and a script compares them (832 values, all equal). That check is what made him trust numbers he did not write.
  - Example 2, the agent's own mistakes: in its first draft of the page it typed counts such as "18 college towns" as text instead of computing them and fixed that on rereading; and while writing its session report a quoting slip made the shell rerun several commands. Nothing was harmed, but it could have pushed early. He knows about these only because the agent is required to report its mistakes.
  - Example 3, a mistake caught in review (Part 1): the estimator page's accuracy sentence stated the error the wrong way round; it was found by reading the page against the script and fixed in the next session.
  - What would have been harder in a notebook: the interactive site itself (filters, map, charts that recompute). What is harder with an agent: he cannot see every intermediate table, so the independent check matters more.
  - Compute any number P2 uses (such as the count of comparisons) or leave it as a link to the session record.

**README.md** (for visitors to the repository). Replace the title, no "Start here" section. Sections: what the site answers (the ten questions in a short list, the Explore tools, the estimator) · link to the live site · how it was built (Claude Code with Claude Fable 5.2 running locally, directed by written session directives from a Claude planning and review session; plain HTML, CSS and JavaScript with ECharts and Leaflet; no build step) · how the numbers are checked (`scripts/answer_key.py`, `scripts/check_answers.js`) · the rules for every number in brief · repository layout table · link to `docs/sessions/README.md` as the record of the agent sessions · data citation. No figure in the README that a script does not produce. Also add one line at the top of `DECISIONS.md` saying it records Part 1 and that the estimator now lives in `estimator.html`.

**Number check for the new work.** Extend the Node check (or add a second script) so the Explore calculations are tested too: with no filters, the key numbers must equal values already in `docs/answer_key.json` (35,371 sales; the city medians equal Q1; a single-city, no-other-filter selection equals that city's Q1 row); Unknown plus Yes plus No counts add up to Any for each feature; narrowing a range then restoring it returns the original counts. Cowork will add independent pandas values for a few filter combinations at the debrief, so print the key numbers for these in the session output: (a) Champaign, IL, 2025, 3 bedrooms; (b) University of Michigan, \$300,000 to \$600,000, garage Yes, basement Unknown; (c) all locations, year built 1990 to 2010, living area 1,500 to 2,500, fireplace No; (d) Davis, CA, 2026.

**Out of scope for S5:** fonts, palette refinement, spacing polish, icon polish beyond the sort icons (the design rounds are S6–S8). Do not restyle the estimator beyond making it follow the theme.

## ⑤ CHECKS BEFORE PUSH

1. `node scripts/check_answers.js` still passes 832 of 832, and the new Explore checks pass. Q1–Q6 text and charts are identical with any Explore filter set (show one before and after).
2. Each of the ten features works in a headless browser at 1280, 768 and 375 px, in light and dark mode, with no console errors. Report one line per feature saying exactly what was exercised.
3. Shareable link: set at least eight different settings (including a map selection, a range slider, a feature filter, the comparison pair, a table sort and a Q8 range), copy the address, open it fresh, and confirm every setting and number is the same.
4. Empty state: garage Unknown, and a price range with no sales, each show the friendly message and no errors.
5. P1 and P2 word counts are within 150 to 300; every number in them is computed.
6. `estimator.html` still gives \$250,589 and \$164,942 to \$355,081; `model.json` and `comps.json` unchanged.
7. `git status` shows nothing under `data/`; one commit per feature.
8. After the push, the Actions run is green and the live page loads. Give Krishan a short list of things to try on the live site, including one shareable link to open in a private window.
