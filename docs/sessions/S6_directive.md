> **Session pending: S6** (final project, design rounds 1 to 3). Written 2026-12-05 by Cowork after the S5 debrief. Rewritten before every Code session. Earlier directives are in `Claude/archive/` and in the repo under `docs/sessions/`.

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

**Assignment:** Final Project = Website Project Part 2, 140 points, due Tue 2026-12-15 11:59 pm, late is a zero. **Krishan's target: finished this weekend (Sun 2026-12-06).** Full text: `docs/final_project_assignment.md`. **Read Part 4 (Design and polish) in full before starting**; it is the rubric for this session.

**Points:** Q1–Q10 50 (S4, done) · ten features 50 (S5, done) · insights 10 (S5, done) · repo and submission 10 (S5, done) · **design 20 (this session)**: six items each rated Polished, Acceptable or Rough (typography, color palette, layout and spacing, controls and interactive details, chart finish, finishing touches), plus item 7, **at least three design rounds after the first working version, each its own commit with a short description, so graders can follow the rounds in the commit history.**

**Repo:** `~/Documents/bdi475-website-project`, branch `main`, origin `krishanpuri32/bdi475-website-project`, GitHub Pages on every push to `main`. Live: `https://krishanpuri32.github.io/bdi475-website-project/`. HEAD at handoff: `ee1fba0` (S5, pushed, live; Krishan ran the S5 live checks).

**State after S5:** all ten features, Insights, Data and methods and the README are live. `node scripts/check_answers.js` makes 1,505 comparisons, all passing. At the debrief Cowork recomputed the Explore key numbers in pandas for cases (a) to (d), the no-filter case and the fourteen-setting shared link (2 sales, median \$543,000): every value matches the site. The page is functionally complete and deliberately unstyled beyond what the features needed: system font stack, one stylesheet of 274 lines on custom properties, light and dark values defined, charts reading their colors through `App.theme()`.

**Decisions from the S5 debrief:**
- All S5 calls by Code are kept (Esri tiles, blank handling in ranges, comparison ignores the place filter, estimator notes moved to `docs/`).
- **The three design rounds run in this one session**, each as its own clearly described commit (or small group of commits that all start "Design round N:"). Krishan reviews the result on the live site afterwards; anything he wants changed becomes round 4.
- Design direction (Cowork's call, Krishan can redirect at review): **an editorial data report**. Calm and readable, generous white space, a serif for headings and a clean sans for text and numbers, one warm accent for answers and one cool second color, everything else quiet. Not a dashboard skin, no gradients, no drop-shadow-heavy cards, no decoration that carries no information.

**Guardrails (permanent for Part 2):**
- Never write to `data/`. `git status` must show nothing there.
- **This session changes how the site looks, not what it says.** No number, answer, rule or calculation changes. `js/compute.js` should not change at all; if it must, say why. After every round: `node scripts/check_answers.js --quiet` still passes all 1,505, and the written answers to Q1–Q10 at the default settings are word-for-word what they were at `ee1fba0` (take a text snapshot first and compare it after each round). P1 and P2 text is not edited.
- No typed-in figures. Plain HTML, CSS and JS, no build step, relative paths, CDN resources pinned (fonts included). No secrets.
- Every feature from S5 keeps working: after each round rerun the S5 browser checks (filters, map click, sliders in sync, feature filter, shared link restore, comparison, table sort, theme toggle, empty state) at 1280, 768 and 375 px, light and dark, with no console errors and no sideways scrolling.
- **Git:** commit on `main`. Each round's commit message has a subject line starting "Design round N:" and a body of three to six plain lines saying what changed and why. No force-push, no squashing. Push once at the end after ⑤.
- Write the session output with the file-writing tool, not through the shell.
- Krishan does not run code or a local server. Tell him what to look at on the live site.

## ④ S6 DIRECTIVE — three design rounds

Work like a designer reviewing their own page: before each round, take screenshots at 1280, 768 and 375 px in both themes, look at them, and write down what is weakest. Fix that. Take the screenshots again and compare. Record the before-and-after observations for each round in the session output (words, not images).

Also keep a short visitor-readable record, `docs/design_rounds.md`: one section per round with the date, the commit, what was weak before, what changed, and what was left for the next round. Link it from `README.md` and from `docs/sessions/README.md`.

**Conventions and sources (Krishan's instruction, 2026-12-05).** Krishan picks the fonts and the palette himself (see "Krishan's picks" below). For everything else in the three rounds (type scale, line length, spacing, layout, controls, focus and hover states, touch targets, chart finish), use the most widely practised convention in web design rather than inventing one, and do not ask him to approve those choices. Add a section to `README.md`, **"Design choices and why"**, with one short line per choice: what the site does, the convention it follows, and a link to an article or standard that explains it. Starting list; open each link, confirm it loads and says what the README claims, and drop or replace any that does not:

| Choice | Convention | Source |
|---|---|---|
| Body text size, line spacing, line length | 15–25 px body text, line spacing 120–145%, 45–90 characters per line | Butterick's Practical Typography: `https://practicaltypography.com/summary-of-key-rules.html`, `https://practicaltypography.com/line-length.html` |
| Spacing | Multiples of 8 px (4 px inside small components) | Spec.fm, "The 8-Point Grid": `https://spec.fm/specifics/8-pt-grid` |
| Chart color | Gray for context, color only for what the reader should see; same color for the same thing; enough contrast | Datawrapper, "What to consider when choosing colors for data visualization": `https://www.datawrapper.de/blog/colors` |
| Color-blind safety | Do not rely on hue alone; vary lightness; label directly | Datawrapper, colorblindness series part 2: `https://www.datawrapper.de/blog/colorblindness-part2` |
| Chart fonts | Find and cite Datawrapper's "Which fonts to use for your charts and tables" | (find the address) |
| Text contrast | At least 4.5 to 1 for body text | WCAG 2.2, Understanding 1.4.3 Contrast (Minimum), on w3.org (find the address) |
| Focus indicator and target size | A visible focus indicator on every control; pointer targets at least 24 by 24 CSS px (this site aims for about 40 on a phone) | W3C, "What's New in WCAG 2.2": `https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/` |

Add rows for other choices you make (sentence case, tabular numerals, sort-icon and `aria-sort` pattern, segmented controls, sticky header, reduced motion), each with a real source such as MDN, the W3C ARIA Authoring Practices Guide, the U.S. Web Design System or Nielsen Norman Group. No source you have not opened this session.

**Krishan's picks (2026-12-05, final).**
- **Fonts: DM Serif Display for the site title and headings, DM Sans for text, controls, tables and chart labels** (both from Google Fonts). DM Serif Display has one weight (400) only: never apply bold or a synthetic weight to it, and build the heading hierarchy from size and spacing. Use it for the page title, section headings and the question headings; chart titles, table headers, labels and anything small are DM Sans (medium or semibold for emphasis). Turn on tabular numerals in DM Sans where numbers line up.
- **Palette: navy and gold.** Gold is the accent (the answer); navy is the second highlighted value and the link color; everything else is gray. Starting values, which Cowork has not measured for contrast: measure every pair in both themes and adjust a shade where text falls under 4.5 to 1 (or 3 to 1 for chart marks and control borders), keeping the hue.

| Role | Light | Dark |
|---|---|---|
| Page | `#f7f8fa` | `#0f1626` |
| Surface | `#ffffff` | `#172033` |
| Text | `#14213d` | `#e8ecf3` |
| Quiet mark | `#b4bcc8` | `#4b5a73` |
| Accent (the answer) | `#b45309` | `#fbbf24` |
| Second accent, links | `#1d4e89` | `#7fb2ea` |

  Derive muted text, border, gridline and focus-ring colors in the same navy-gray family. Increase and decrease keep a green and a red, tuned to sit with this palette and never used as the only signal (Q4 already labels the values). This replaces the ember and teal values now in `css/style.css`, and it overrides the "one warm accent, one cool second color" wording in ③ only in naming: gold is the warm accent, navy the cool one.

**Round 1 — Typography and color (rubric items 1 and 2).**
- Fonts: a free, open-source pair from Google Fonts, loaded with `preconnect` and `display=swap`, with sensible fallbacks: DM Serif Display and DM Sans, as picked above. Not the browser default anywhere, including inside the charts, the map popups and labels, form controls and the estimator page.
- A type scale with clear steps so the page title, section headings (the **Q1** label and question), chart titles, body text, captions and notes, and table text are easy to tell apart. Comfortable line length for prose (about 65 to 75 characters). Tabular numerals wherever numbers line up (key numbers, tables, comparison).
- Palette: a small, named set, written down once as custom properties with a comment for each role, in light and dark: page, surface, text, muted text, border, quiet mark, **accent (the answer)**, second accent, increase, decrease, focus ring. Use it everywhere and nowhere else: charts, map markers, selected states, links, controls. Remove any stray color values from CSS and JS. Check that every answer city or campus area in Q1–Q10 is in the accent color with the rest quiet (Q1, Q5, Q6, Q7, Q8, Q9 busiest month, and the moving cities in Q3), and that the same accent marks the selected map marker and the sorted column.
- Keep text contrast at or above 4.5 to 1 for body text in both themes; report the table again.

**Round 2 — Layout, spacing and controls (rubric items 3 and 4).**
- A spacing scale (a few custom properties) used for every gap, so sections, panels, controls and charts sit on one rhythm. Clearly separated sections; nothing cramped or scattered; consistent alignment of labels, inputs and chart titles.
- Explore laid out as a designed whole: on a desktop, a filter panel and a results area that read as two parts (filters grouped under small headings: Place and time, Price and size, Home features); key numbers as a tidy row of figures with labels and the "based on N sales" notes in caption style; map, charts, comparison and table each in a clear block with a heading. On a phone, one column, filters collapsible if that helps, nothing sideways.
- Header: site title, section navigation and the theme toggle. Consider making it stick to the top with the current section marked, and grouping Q1–Q10 so the bar is not a row of twelve similar links on a phone.
- Controls styled to match the site, not browser defaults: selects, number boxes, the range sliders (track, filled part between the handles, handles), the Any / Yes / No / Unknown choices (segmented buttons read better than four select lists if cheap, keeping keyboard use and the counts), buttons (primary, quiet), the city or campus switch, the theme toggle, the "Table of values" disclosure, Copy link with its confirmation.
- Interactive details: visible hover and keyboard-focus states on every control, link, marker and table heading (one consistent focus ring); table headings show which column is sorted and in which direction with the SVG icons (keep `aria-sort`); pressed and selected states are distinct from hover; disabled states where relevant; touch targets at least about 40 px on a phone.
- Tables: aligned numbers, quiet row lines, readable header, the answer row marked, scroll inside their own box on a phone with a hint that there is more.

**Round 3 — Chart finish and finishing touches (rubric items 5 and 6).**
- Go through all the charts one by one (Q1–Q10, the two Explore charts, the comparison chart, P1's chart or table) at all three widths in both themes. Each has: a title, axis labels on both axes where an axis exists, formatted numbers (\$410,000, 7.6%, 2.8 miles, 11 days), no overlapping or cut-off labels, value labels or tooltips for the key values, a legend only where there is more than one series, and consistent bar thickness, gridline weight and margins from chart to chart. Tooltips match the site (font, surface, border, radius) in both themes. Charts redraw correctly when the theme changes and when the window is resized or rotated.
- The map: markers, selected state, popups or labels, attribution and the city or campus switch all in the site's style; readable on both tile layers.
- Finishing touches: a loading state that looks intended (not bare text) and does not jump the layout when the data arrives; the no-matches message styled, with its reset button; a real page title in the tab on both pages and a real favicon (a small inline SVG mark is enough, replacing the empty one); a footer with the dataset citation, a link to the repository and to Data and methods; consistent wording and capitalization across headings, labels, buttons and chart titles (pick sentence case or title case and apply it everywhere; list what you changed); numbers and units formatted the same way everywhere; no leftover template or placeholder text anywhere in the site or the README (search for it).
- The estimator page: bring it into the same design (shared stylesheet, fonts, header and footer) without touching its script or its numbers. Champaign defaults must still give \$250,589 and \$164,942 to \$355,081.
- Small things worth having if cheap: `prefers-reduced-motion` respected, a "Back to top" link, print styles that do not waste pages.

If a round finishes with time to spare, do not start redesigning; note the remaining weak spots under NEXT STEPS for a possible round 4.

**Out of scope:** new features, new charts, new numbers, changes to the questions' text or the Insights text, a framework.

## ⑤ CHECKS BEFORE PUSH

1. `git log` shows at least three commits whose subjects start "Design round 1:", "Design round 2:", "Design round 3:", each with a descriptive body, in that order.
2. `node scripts/check_answers.js --quiet`: 1,505 passed, 0 failed. `js/compute.js` unchanged, or the change explained.
3. Q1–Q10 written answers at default settings are identical to the snapshot from `ee1fba0`; P1 and P2 text unchanged (word counts still 232 and 246).
4. The S5 feature checks pass at 1280, 768 and 375 px in light and dark with no console errors; page width equals window width at each.
5. No font falls back to a browser default on either page (report the computed font family of the body, a heading, a chart label, a select and the map popup).
6. A search of the CSS and JS finds no color value outside the palette definitions (report the search).
7. `estimator.html` gives \$250,589 and \$164,942 to \$355,081; `model.json`, `comps.json` and `data/` unchanged.
8. After the push, the Actions run is green and the live page loads. Give Krishan a short list of what to look at, in both themes and on his phone, and ask him to try the Copy link button (its success message has never been seen working).
