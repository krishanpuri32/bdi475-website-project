# College-Town Home Sales

A data website about home sales in American college towns, built for the BDI 475 final project at the University of Illinois Urbana-Champaign. Every number on the site is computed from one dataset, in the visitor's browser or by a script in this repository.

## Live site

https://krishanpuri32.github.io/bdi475-website-project/

## What the site answers

Ten questions, each with a written answer, a chart and a table of the values behind it:

1. Which city has the highest median sale price?
2. Which city's mean sale price is furthest above its median?
3. Which cities change rank when only valid prices are used?
4. How did the median sale price change from 2024 to 2025 in each campus area?
5. Which campus areas sell slowest and fastest?
6. Where is property tax highest and lowest as a share of sale price?
7. For a chosen number of bedrooms, which city has the lowest median sale price?
8. For a chosen price range, which city has the shortest median days on market?
9. For a chosen city and year, how many sales were recorded in each month?
10. For a chosen campus area, budget and bedroom minimum, how far from campus are the homes?

The site also has:

- **Explore.** Filters for place, year, bedrooms, price, living area, year built, distance to campus, garage, basement and fireplace. They drive a set of key numbers, a map, two charts, a side-by-side comparison of any two places and a sortable table. Every setting is kept in the page address, so a view can be shared as a link. The Explore filters never change the answers to the ten questions.
- **Insights.** Two short pieces: what the price rule does to the numbers, and what it was like to build the site with a coding agent.
- **Data and methods.** The rules behind every number, with the counts they produce.
- **Price estimator** (`estimator.html`). Part 1 of the project: an estimated sale price, a likely range and the most similar sold homes for a home you describe. Its notes are in [`docs/estimator_notes.md`](docs/estimator_notes.md) and [`DECISIONS.md`](DECISIONS.md).

## How it was built

The site was written by Claude Code, running Claude Fable 5.2 locally on my computer. I directed it with written session directives, which were prepared and reviewed in a separate Claude planning session. Each directive and the agent's report on it, including its mistakes, is kept in the [session record](docs/sessions/README.md).

It is plain HTML, CSS and JavaScript with no build step. Charts are drawn with Apache ECharts and the map with Leaflet. Those two libraries and the two fonts are loaded from a CDN at a fixed version with an integrity hash. GitHub Pages publishes the repository's files as they are.

The design was improved in three rounds after the first working version, each its own commit, and a fourth round made one change after I reviewed the live site. What was weak before each round and what changed is in [`docs/design_rounds.md`](docs/design_rounds.md).

## How the numbers are checked

Every answer is computed twice, by two separate pieces of code:

- [`scripts/answer_key.py`](scripts/answer_key.py) computes reference answers for the ten questions with pandas, straight from the CSV, and writes `docs/answer_key.json`.
- The page computes its numbers with [`js/compute.js`](js/compute.js), which has no page code in it.
- [`scripts/check_answers.js`](scripts/check_answers.js) runs `js/compute.js` outside the browser and compares the two, value by value. It also checks the Explore calculations against the answer key and against each other. Its last result is saved in `site_data/check.json`, which the Data and methods section displays.

To run the check from the repository root: `node scripts/check_answers.js`

## Rules for every number

- A valid price is a sale price from $10,000 to $5,000,000, both ends included. Only valid prices are used unless a question says to use all rows.
- A city is the city and state together. A campus area is the dataset's `university` column.
- Days on market is the contract date minus the list date, for rows that have both dates. A blank is unknown, never zero.
- Year and month come from the sale date.
- The median is used unless a question asks for the mean. The median of an even count is the average of the two middle values.
- Rows are never de-duplicated. `listing_id` is the key.
- When places tie, all of them are reported. Ties are tested on unrounded values.

## Design choices and why

I chose the fonts (DM Serif Display for headings, DM Sans for everything else) and the navy and gold palette. Every other choice follows a common convention, listed here with a source that explains it.

| What the site does | The convention | Source |
|---|---|---|
| Body text is 17px (16px on a phone) with line spacing of 1.45, and running text is held to about 68 characters a line | Body text of 15 to 25 pixels, line spacing of 120 to 145 percent, lines of 45 to 90 characters | Butterick's Practical Typography: [Summary of key rules](https://practicaltypography.com/summary-of-key-rules.html), [Line length](https://practicaltypography.com/line-length.html) |
| Every gap comes from one scale in steps of 8px. The 4px step used inside small parts is this site's own addition | Sizes, padding and margins in multiples of 8 | Spec.fm, [8-Point Grid](https://spec.fm/specifics/8-pt-grid) |
| Charts are gray except for the answer (gold) and a second highlighted value (navy). Q3 and Q4 use green for up and red for down. A color means the same thing in every chart | Gray for less important elements, color kept for what matters, the same color for the same thing | Datawrapper, [What to consider when choosing colors for data visualization](https://www.datawrapper.de/blog/colors) |
| Highlighted marks are also labelled, and gold and navy differ in lightness as well as hue. The green and red marks in Q3 and Q4 are also labelled with the direction and the amount | Do not rely on color alone; vary lightness; label directly | Datawrapper, [What to consider when visualizing data for colorblind readers](https://www.datawrapper.de/blog/colorblindness-part2) |
| Chart labels, tables and controls use the sans-serif face; the serif face is kept for headings | Sans-serif type with lining, tabular numbers for charts and tables | Datawrapper, [Which fonts to use for your charts and tables](https://www.datawrapper.de/blog/fonts-for-data-visualization) |
| Numbers in tables and key figures line up in columns | Tabular numerals (`font-variant-numeric: tabular-nums`) give every digit the same width | MDN, [font-variant-numeric](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric) |
| Every text and background pair measures at least 4.73 to 1, in light and dark | At least 4.5 to 1 for body text | W3C, [Understanding 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| Control outlines and the quiet gray chart marks reach 3 to 1 against their background | At least 3 to 1 for the parts of controls and graphics a reader needs to see | W3C, [Understanding 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) |
| Controls are 40px tall (44px on a phone). Jumping to a section leaves room for the sticky header, so it never covers what has the focus | Pointer targets of at least 24 by 24 CSS pixels; a focused item is not hidden by other content | W3C, [What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) (2.5.8 and 2.4.11) |
| Every control, link, map marker and table heading shows the same focus ring when reached from the keyboard | `:focus-visible` shows a focus indicator when the browser judges it is needed | MDN, [:focus-visible](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible) |
| Each heading of the results table is a button, the sorted column carries `aria-sort`, and an icon shows the direction | The sortable table pattern | W3C ARIA Authoring Practices Guide, [Sortable Table Example](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/) |
| Garage, basement and fireplace show their four choices side by side (radio buttons drawn as segments), not in a select list | With fewer than seven options, use radio buttons, not a select | U.S. Web Design System, [Select](https://designsystem.digital.gov/components/select/) |
| Headings, labels, buttons and chart titles are in sentence case | Sentence case for headlines, subheads and button labels | 18F Content Guide, [Capitalization](https://guides.18f.org/content-guide/our-style/capitalization/); U.S. Web Design System, [Button](https://designsystem.digital.gov/components/button/) |
| The header stays at the top, is one row tall, and on a phone keeps only the links | A persistent header can help if it is small and unobtrusive | Nielsen Norman Group, [Sticky Headers: 5 Ways to Make Them Better](https://www.nngroup.com/articles/sticky-headers/) |
| A first visit follows the device's light or dark setting | `prefers-color-scheme` reports the theme the reader asked for | MDN, [prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme) |
| Animation and smooth scrolling are off when the device asks for reduced motion | `prefers-reduced-motion` reports that request | MDN, [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) |
| The fonts load from a connection opened early (`preconnect`) and text shows at once in a fallback font until they arrive (`font-display: swap`) | Preconnect to a third-party font origin; `swap` delays text the least | web.dev, [Best practices for fonts](https://web.dev/articles/font-best-practices) |
| While the data loads, the page shows an outline of the first section and keeps room for the introduction | Reserve space for content that arrives late, so the layout does not shift | web.dev, [Optimize Cumulative Layout Shift](https://web.dev/articles/optimize-cls) |
| Printing leaves out the header, filters and buttons | Print styles through `@media print` | MDN, [Printing](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Printing) |

Both fonts are open source under the SIL Open Font License ([googlefonts/dm-fonts](https://github.com/googlefonts/dm-fonts)). They are the Google Fonts files, loaded from the Fontsource packages on jsDelivr so that the version can be fixed and checked with an integrity hash, which the Google Fonts address does not allow.

## Repository layout

| Path | What it holds |
|---|---|
| `index.html` | The main page: Explore, the ten questions, Insights, Data and methods |
| `estimator.html` | The price estimator (Part 1) |
| `css/style.css` | All styles for both pages: the palette, type scale and spacing scale, in light and dark |
| `js/compute.js` | Every calculation, with no page code, so it can be checked outside the browser |
| `js/app.js`, `js/questions.js` | Page helpers and the ten questions |
| `js/explore*.js` | The Explore section: filters, ranges, home features, map, comparison, table |
| `js/url.js`, `js/theme.js` | Settings kept in the page address; light and dark modes |
| `js/insights.js`, `js/methods.js` | The Insights and Data and methods sections |
| `js/nav.js` | The header's Questions menu and the marker for the current section |
| `favicon.svg` | The icon in the browser tab |
| `site_data/` | The data files the pages read, all made by scripts |
| `scripts/` | The scripts that build the site data and check the numbers ([list](scripts/README.md)) |
| `data/` | The dataset as provided, never edited |
| `docs/` | The assignment, the data description sheet, the answer key, the design rounds and the session record |
| `DECISIONS.md` | Decisions and corrections from Part 1 |
| `CLAUDE.md` | The standing instructions the coding agent follows |

## Data

College-town home sales dataset, version 1.0 (2026). University of Illinois-Deloitte Foundation Center for Business Emerging Technologies. Data collected March 2026.

The dataset's own description, with its warnings, is in [`docs/data_description_sheet.md`](docs/data_description_sheet.md). Map tiles are by Esri.
