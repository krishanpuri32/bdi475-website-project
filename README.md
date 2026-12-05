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

It is plain HTML, CSS and JavaScript with no build step. Charts are drawn with Apache ECharts and the map with Leaflet, both loaded from a CDN at a fixed version with an integrity hash. GitHub Pages publishes the repository's files as they are.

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

## Repository layout

| Path | What it holds |
|---|---|
| `index.html` | The main page: Explore, the ten questions, Insights, Data and methods |
| `estimator.html` | The price estimator (Part 1) |
| `css/style.css` | All styles for the main page, with light and dark colors |
| `js/compute.js` | Every calculation, with no page code, so it can be checked outside the browser |
| `js/app.js`, `js/questions.js` | Page helpers and the ten questions |
| `js/explore*.js` | The Explore section: filters, ranges, home features, map, comparison, table |
| `js/url.js`, `js/theme.js` | Settings kept in the page address; light and dark modes |
| `js/insights.js`, `js/methods.js` | The Insights and Data and methods sections |
| `site_data/` | The data files the pages read, all made by scripts |
| `scripts/` | The scripts that build the site data and check the numbers ([list](scripts/README.md)) |
| `data/` | The dataset as provided, never edited |
| `docs/` | The assignment, the data description sheet, the answer key and the session record |
| `DECISIONS.md` | Decisions and corrections from Part 1 |
| `CLAUDE.md` | The standing instructions the coding agent follows |

## Data

College-town home sales dataset, version 1.0 (2026). University of Illinois-Deloitte Foundation Center for Business Emerging Technologies. Data collected March 2026.

The dataset's own description, with its warnings, is in [`docs/data_description_sheet.md`](docs/data_description_sheet.md). Map tiles are by Esri.
