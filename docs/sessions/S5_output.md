Model: Claude Fable 5.2 (`claude-fable-5-2`), running in Claude Code, locally on Krishan's computer.

# S5 output

## DATE | GOAL | MODEL

- **Date:** 2026-12-05
- **Goal:** Add the ten required features in a new Explore section, the Insights section (P1 and P2), the Data and methods section, a new README and an extended number check, then push once.
- **Model:** Claude Fable 5.2 (`claude-fable-5-2`), in Claude Code, local.

The directive for this session is [S5_directive.md](S5_directive.md), copied unchanged as the first commit.

## COMMANDS RUN

All commands were run from the repository root.

- `git` to commit after each feature (14 commits before this report, listed under FILES CHANGED) and to compare `data/`, `site_data/model.json` and `site_data/comps.json` with commit `7bb60ef`.
- `node scripts/check_answers.js` (the number check), also with `--quiet`, `--explore-report` and `--write`. It was run after every change to `js/compute.js`.
- `python3 -m http.server 8765 --bind 127.0.0.1` and a headless Chrome, used only for testing on this computer. A small test script opened the page at a chosen width, ran actions in it (choosing filters, clicking markers, typing in boxes), read the text back, took screenshots and reported console errors. The test scripts live in a temporary folder and are not part of the repository.
- Short `python3` text edits to insert blocks into `index.html`, `css/style.css` and the JavaScript files.
- `curl` once, to confirm that the map tile addresses return real images.
- After the push: `gh run list` and `gh run watch` to confirm the Pages workflow, then the same headless test against the live address.

No script wrote to `data/`. The Python site-data scripts were not rerun, because nothing they produce needed to change.

## OUTPUTS

### Files (path, size in bytes)

New this session:

| File | Size | What it is |
|---|---:|---|
| `js/explore.js` | 12,819 | Explore state, the main filters, key numbers, two charts (Feature 1) |
| `js/explore-features.js` | 1,622 | Garage, basement and fireplace filters (Feature 4) |
| `js/explore-ranges.js` | 7,789 | Three range sliders with number boxes (Feature 3) |
| `js/explore-map.js` | 6,077 | The map filter (Feature 2) |
| `js/explore-compare.js` | 5,213 | Side-by-side comparison (Feature 6) |
| `js/explore-table.js` | 5,778 | Sortable table (Feature 7) |
| `js/theme.js` | 1,903 | Light and dark modes, used by both pages (Feature 9) |
| `js/url.js` | 6,987 | Settings kept in the page address, Copy link button (Feature 5) |
| `js/methods.js` | 5,495 | Fills the counts in Data and methods (Feature 10) |
| `js/insights.js` | 5,194 | P1's numbers and table, and both word counts |
| `site_data/check.json` | 694 | Result of the last number check, written by `scripts/check_answers.js --write` |
| `docs/estimator_notes.md` | 6,062 | The former README (estimator notes), moved and given a new first paragraph |
| `docs/sessions/S5_directive.md`, `docs/sessions/S5_output.md` | | This session's record |

Changed: `index.html` (23,864), `css/style.css` (14,168), `js/app.js` (14,802), `js/compute.js` (29,840), `js/questions.js` (32,701), `estimator.html` (12,765), `scripts/check_answers.js`, `README.md` (5,636, rewritten), `DECISIONS.md`, `CLAUDE.md`, `scripts/README.md`, `docs/sessions/README.md`.

Unchanged: everything in `data/`, `site_data/sales.json` (3,200,321), `site_data/model.json` (9,705), `site_data/comps.json` (1,321,195), `docs/answer_key.json`, `.github/workflows/pages.yml`.

### What each feature does

1. **Filters and key numbers.** Place (a city or a campus area), year of sale, bedrooms, minimum and maximum price. Key numbers: sales, median sale price, median days on market, median living area, median miles to campus. Two charts: median price by month and a histogram of sale prices.
2. **Map filter.** One marker per city, or per campus area with a switch. Marker size follows the number of matching sales. Clicking a marker, or pressing Enter on it, sets the place filter; doing it again clears it.
3. **Range filters.** Living area, year built and distance to campus. Each has a two-handle slider and two number boxes that stay in sync. A handle at the end of its track means no limit. The text under each says how many sales have no value on record and when they are left out.
4. **Home features.** Garage, basement and fireplace, each with Any, Yes, No and Unknown, and the count for each choice in the list.
5. **Shareable filters.** Every setting is written to the page address as it changes. A Copy link button copies it.
6. **Comparison.** Any two places, mixed freely. Six measures in two columns and a chart of monthly median prices.
7. **Sortable table.** One row per city or per campus area, eight columns, column headings are buttons.
8. **Responsive.** Measured at 1280, 768 and 375 pixels.
9. **Light and dark.** Toggle in the header; the estimator page follows.
10. **Data and methods.** After Q10 and Insights.

### Number check, in full

The command was `node scripts/check_answers.js --explore-report`. It exited with status 0. The check now makes 1,505 comparisons: the same 832 as in S4 against the pandas answer key, and 673 new ones on the Explore, Insights and methods calculations. The new ones compare Explore results with answer-key values where the two must agree (for example, the Explore table with no filters must reproduce the Q1 city medians, and a location plus year filter must reproduce Q4), compare the $1,000-floor medians with the table printed in the data description sheet, and compare different routes to the same number inside `js/compute.js`.

The key numbers the directive asked for, cases (a) to (d), are at the end of the report, under "Explore report".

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
PASS  Explore  no filters: number of sales = rows with a valid price: site 35371 | key 35371
PASS  Explore  no filters, table row Davis, CA: median price = Q1: site 889000 | key 889000
PASS  Explore  no filters, table row Davis, CA: sales = Q1: site 941 | key 941
PASS  Explore  only Davis, CA selected: median price = Q1: site 889000 | key 889000
PASS  Explore  only Davis, CA selected: sales = Q1: site 941 | key 941
PASS  Explore  no filters, table row Pittsboro, NC: median price = Q1: site 876985.5 | key 876985.5
PASS  Explore  no filters, table row Pittsboro, NC: sales = Q1: site 92 | key 92
PASS  Explore  only Pittsboro, NC selected: median price = Q1: site 876985.5 | key 876985.5
PASS  Explore  only Pittsboro, NC selected: sales = Q1: site 92 | key 92
PASS  Explore  no filters, table row Chapel Hill, NC: median price = Q1: site 734000 | key 734000
PASS  Explore  no filters, table row Chapel Hill, NC: sales = Q1: site 2705 | key 2705
PASS  Explore  only Chapel Hill, NC selected: median price = Q1: site 734000 | key 734000
PASS  Explore  only Chapel Hill, NC selected: sales = Q1: site 2705 | key 2705
PASS  Explore  no filters, table row Charlottesville, VA: median price = Q1: site 613000 | key 613000
PASS  Explore  no filters, table row Charlottesville, VA: sales = Q1: site 2759 | key 2759
PASS  Explore  only Charlottesville, VA selected: median price = Q1: site 613000 | key 613000
PASS  Explore  only Charlottesville, VA selected: sales = Q1: site 2759 | key 2759
PASS  Explore  no filters, table row Middleton, WI: median price = Q1: site 611000 | key 611000
PASS  Explore  no filters, table row Middleton, WI: sales = Q1: site 645 | key 645
PASS  Explore  only Middleton, WI selected: median price = Q1: site 611000 | key 611000
PASS  Explore  only Middleton, WI selected: sales = Q1: site 645 | key 645
PASS  Explore  no filters, table row Carrboro, NC: median price = Q1: site 605000 | key 605000
PASS  Explore  no filters, table row Carrboro, NC: sales = Q1: site 205 | key 205
PASS  Explore  only Carrboro, NC selected: median price = Q1: site 605000 | key 605000
PASS  Explore  only Carrboro, NC selected: sales = Q1: site 205 | key 205
PASS  Explore  no filters, table row Ann Arbor, MI: median price = Q1: site 572000 | key 572000
PASS  Explore  no filters, table row Ann Arbor, MI: sales = Q1: site 3007 | key 3007
PASS  Explore  only Ann Arbor, MI selected: median price = Q1: site 572000 | key 572000
PASS  Explore  only Ann Arbor, MI selected: sales = Q1: site 3007 | key 3007
PASS  Explore  no filters, table row Newberry, FL: median price = Q1: site 439995 | key 439995
PASS  Explore  no filters, table row Newberry, FL: sales = Q1: site 152 | key 152
PASS  Explore  only Newberry, FL selected: median price = Q1: site 439995 | key 439995
PASS  Explore  only Newberry, FL selected: sales = Q1: site 152 | key 152
PASS  Explore  no filters, table row State College, PA: median price = Q1: site 430000 | key 430000
PASS  Explore  no filters, table row State College, PA: sales = Q1: site 1348 | key 1348
PASS  Explore  only State College, PA selected: median price = Q1: site 430000 | key 430000
PASS  Explore  only State College, PA selected: sales = Q1: site 1348 | key 1348
PASS  Explore  no filters, table row Madison, WI: median price = Q1: site 421000 | key 421000
PASS  Explore  no filters, table row Madison, WI: sales = Q1: site 5061 | key 5061
PASS  Explore  only Madison, WI selected: median price = Q1: site 421000 | key 421000
PASS  Explore  only Madison, WI selected: sales = Q1: site 5061 | key 5061
PASS  Explore  no filters, table row Savoy, IL: median price = Q1: site 402700 | key 402700
PASS  Explore  no filters, table row Savoy, IL: sales = Q1: site 247 | key 247
PASS  Explore  only Savoy, IL selected: median price = Q1: site 402700 | key 402700
PASS  Explore  only Savoy, IL selected: sales = Q1: site 247 | key 247
PASS  Explore  no filters, table row West Lafayette, IN: median price = Q1: site 379900 | key 379900
PASS  Explore  no filters, table row West Lafayette, IN: sales = Q1: site 1559 | key 1559
PASS  Explore  only West Lafayette, IN selected: median price = Q1: site 379900 | key 379900
PASS  Explore  only West Lafayette, IN selected: sales = Q1: site 1559 | key 1559
PASS  Explore  no filters, table row Athens, GA: median price = Q1: site 370000 | key 370000
PASS  Explore  no filters, table row Athens, GA: sales = Q1: site 2805 | key 2805
PASS  Explore  only Athens, GA selected: median price = Q1: site 370000 | key 370000
PASS  Explore  only Athens, GA selected: sales = Q1: site 2805 | key 2805
PASS  Explore  no filters, table row Gainesville, FL: median price = Q1: site 350000 | key 350000
PASS  Explore  no filters, table row Gainesville, FL: sales = Q1: site 5467 | key 5467
PASS  Explore  only Gainesville, FL selected: median price = Q1: site 350000 | key 350000
PASS  Explore  only Gainesville, FL selected: sales = Q1: site 5467 | key 5467
PASS  Explore  no filters, table row Iowa City, IA: median price = Q1: site 342000 | key 342000
PASS  Explore  no filters, table row Iowa City, IA: sales = Q1: site 1909 | key 1909
PASS  Explore  only Iowa City, IA selected: median price = Q1: site 342000 | key 342000
PASS  Explore  only Iowa City, IA selected: sales = Q1: site 1909 | key 1909
PASS  Explore  no filters, table row Lafayette, IN: median price = Q1: site 260000 | key 260000
PASS  Explore  no filters, table row Lafayette, IN: sales = Q1: site 3053 | key 3053
PASS  Explore  only Lafayette, IN selected: median price = Q1: site 260000 | key 260000
PASS  Explore  only Lafayette, IN selected: sales = Q1: site 3053 | key 3053
PASS  Explore  no filters, table row Champaign, IL: median price = Q1: site 240000 | key 240000
PASS  Explore  no filters, table row Champaign, IL: sales = Q1: site 2285 | key 2285
PASS  Explore  only Champaign, IL selected: median price = Q1: site 240000 | key 240000
PASS  Explore  only Champaign, IL selected: sales = Q1: site 2285 | key 2285
PASS  Explore  no filters, table row Urbana, IL: median price = Q1: site 229900 | key 229900
PASS  Explore  no filters, table row Urbana, IL: sales = Q1: site 1131 | key 1131
PASS  Explore  only Urbana, IL selected: median price = Q1: site 229900 | key 229900
PASS  Explore  only Urbana, IL selected: sales = Q1: site 1131 | key 1131
PASS  Explore  no filters, table row Davis, CA: mean price = Q3 mean with valid prices: site 976896.1424017004 | key 976896.1424017004
PASS  Explore  no filters, table row Pittsboro, NC: mean price = Q3 mean with valid prices: site 954456.8478260869 | key 954456.8478260869
PASS  Explore  no filters, table row Chapel Hill, NC: mean price = Q3 mean with valid prices: site 823824.2099815157 | key 823824.2099815157
PASS  Explore  no filters, table row Charlottesville, VA: mean price = Q3 mean with valid prices: site 759055.1014860456 | key 759055.1014860456
PASS  Explore  no filters, table row Middleton, WI: mean price = Q3 mean with valid prices: site 709295.4046511628 | key 709295.4046511628
PASS  Explore  no filters, table row Ann Arbor, MI: mean price = Q3 mean with valid prices: site 653387.5610242767 | key 653387.5610242767
PASS  Explore  no filters, table row Carrboro, NC: mean price = Q3 mean with valid prices: site 621410.1463414634 | key 621410.1463414634
PASS  Explore  no filters, table row Newberry, FL: mean price = Q3 mean with valid prices: site 497059.6118421053 | key 497059.6118421053
PASS  Explore  no filters, table row Athens, GA: mean price = Q3 mean with valid prices: site 455638.72442067735 | key 455638.72442067735
PASS  Explore  no filters, table row Madison, WI: mean price = Q3 mean with valid prices: site 477144.4426002766 | key 477144.4426002766
PASS  Explore  no filters, table row State College, PA: mean price = Q3 mean with valid prices: site 474550.1580118694 | key 474550.1580118694
PASS  Explore  no filters, table row Savoy, IL: mean price = Q3 mean with valid prices: site 420053.16194331984 | key 420053.16194331984
PASS  Explore  no filters, table row West Lafayette, IN: mean price = Q3 mean with valid prices: site 416652.0936497755 | key 416652.0936497755
PASS  Explore  no filters, table row Gainesville, FL: mean price = Q3 mean with valid prices: site 394709.4216206329 | key 394709.4216206329
PASS  Explore  no filters, table row Iowa City, IA: mean price = Q3 mean with valid prices: site 389733.9916186485 | key 389733.9916186485
PASS  Explore  no filters, table row Lafayette, IN: mean price = Q3 mean with valid prices: site 283162.2495905667 | key 283162.2495905667
PASS  Explore  no filters, table row Champaign, IL: mean price = Q3 mean with valid prices: site 277393.76323851204 | key 277393.76323851204
PASS  Explore  no filters, table row Urbana, IL: mean price = Q3 mean with valid prices: site 246548.81167108755 | key 246548.81167108755
PASS  Explore  only University of Georgia selected: median days on market = Q5: site 27 | key 27
PASS  Explore  only University of Georgia selected: sales with both dates = Q5: site 2278 | key 2278
PASS  Explore  only University of Florida selected: median days on market = Q5: site 25 | key 25
PASS  Explore  only University of Florida selected: sales with both dates = Q5: site 4505 | key 4505
PASS  Explore  only The University of Iowa selected: median days on market = Q5: site 23.5 | key 23.5
PASS  Explore  only The University of Iowa selected: sales with both dates = Q5: site 1248 | key 1248
PASS  Explore  only University of California, Davis selected: median days on market = Q5: site 11 | key 11
PASS  Explore  only University of California, Davis selected: sales with both dates = Q5: site 792 | key 792
PASS  Explore  only Purdue University selected: median days on market = Q5: site 10 | key 10
PASS  Explore  only Purdue University selected: sales with both dates = Q5: site 3896 | key 3896
PASS  Explore  only The University of North Carolina at Chapel Hill selected: median days on market = Q5: site 10 | key 10
PASS  Explore  only The University of North Carolina at Chapel Hill selected: sales with both dates = Q5: site 2408 | key 2408
PASS  Explore  only The Pennsylvania State University selected: median days on market = Q5: site 8 | key 8
PASS  Explore  only The Pennsylvania State University selected: sales with both dates = Q5: site 908 | key 908
PASS  Explore  only University of Illinois Urbana-Champaign selected: median days on market = Q5: site 7 | key 7
PASS  Explore  only University of Illinois Urbana-Champaign selected: sales with both dates = Q5: site 2868 | key 2868
PASS  Explore  only University of Michigan selected: median days on market = Q5: site 7 | key 7
PASS  Explore  only University of Michigan selected: sales with both dates = Q5: site 2448 | key 2448
PASS  Explore  only University of Virginia selected: median days on market = Q5: site 7 | key 7
PASS  Explore  only University of Virginia selected: sales with both dates = Q5: site 2049 | key 2049
PASS  Explore  only University of Wisconsin-Madison selected: median days on market = Q5: site 7 | key 7
PASS  Explore  only University of Wisconsin-Madison selected: sales with both dates = Q5: site 4628 | key 4628
PASS  Explore  University of Illinois Urbana-Champaign, year 2024: median price = Q4: site 245000 | key 245000
PASS  Explore  University of Illinois Urbana-Champaign, year 2024: sales = Q4: site 1215 | key 1215
PASS  Explore  University of Illinois Urbana-Champaign, year 2025: median price = Q4: site 263500 | key 263500
PASS  Explore  University of Illinois Urbana-Champaign, year 2025: sales = Q4: site 1179 | key 1179
PASS  Explore  University of Virginia, year 2024: median price = Q4: site 614923 | key 614923
PASS  Explore  University of Virginia, year 2024: sales = Q4: site 963 | key 963
PASS  Explore  University of Virginia, year 2025: median price = Q4: site 650000 | key 650000
PASS  Explore  University of Virginia, year 2025: sales = Q4: site 951 | key 951
PASS  Explore  University of Wisconsin-Madison, year 2024: median price = Q4: site 430000 | key 430000
PASS  Explore  University of Wisconsin-Madison, year 2024: sales = Q4: site 1893 | key 1893
PASS  Explore  University of Wisconsin-Madison, year 2025: median price = Q4: site 450000 | key 450000
PASS  Explore  University of Wisconsin-Madison, year 2025: sales = Q4: site 1996 | key 1996
PASS  Explore  The Pennsylvania State University, year 2024: median price = Q4: site 425000 | key 425000
PASS  Explore  The Pennsylvania State University, year 2024: sales = Q4: site 432 | key 432
PASS  Explore  The Pennsylvania State University, year 2025: median price = Q4: site 439000 | key 439000
PASS  Explore  The Pennsylvania State University, year 2025: sales = Q4: site 459 | key 459
PASS  Explore  The University of Iowa, year 2024: median price = Q4: site 345000 | key 345000
PASS  Explore  The University of Iowa, year 2024: sales = Q4: site 590 | key 590
PASS  Explore  The University of Iowa, year 2025: median price = Q4: site 355000 | key 355000
PASS  Explore  The University of Iowa, year 2025: sales = Q4: site 706 | key 706
PASS  Explore  University of Michigan, year 2024: median price = Q4: site 571000 | key 571000
PASS  Explore  University of Michigan, year 2024: sales = Q4: site 907 | key 907
PASS  Explore  University of Michigan, year 2025: median price = Q4: site 585000 | key 585000
PASS  Explore  University of Michigan, year 2025: sales = Q4: site 1047 | key 1047
PASS  Explore  Purdue University, year 2024: median price = Q4: site 301000 | key 301000
PASS  Explore  Purdue University, year 2024: sales = Q4: site 1520 | key 1520
PASS  Explore  Purdue University, year 2025: median price = Q4: site 307000 | key 307000
PASS  Explore  Purdue University, year 2025: sales = Q4: site 1635 | key 1635
PASS  Explore  University of Florida, year 2024: median price = Q4: site 355000 | key 355000
PASS  Explore  University of Florida, year 2024: sales = Q4: site 1862 | key 1862
PASS  Explore  University of Florida, year 2025: median price = Q4: site 360000 | key 360000
PASS  Explore  University of Florida, year 2025: sales = Q4: site 1950 | key 1950
PASS  Explore  University of Georgia, year 2024: median price = Q4: site 370950 | key 370950
PASS  Explore  University of Georgia, year 2024: sales = Q4: site 990 | key 990
PASS  Explore  University of Georgia, year 2025: median price = Q4: site 374950 | key 374950
PASS  Explore  University of Georgia, year 2025: sales = Q4: site 948 | key 948
PASS  Explore  University of California, Davis, year 2024: median price = Q4: site 900000 | key 900000
PASS  Explore  University of California, Davis, year 2024: sales = Q4: site 295 | key 295
PASS  Explore  University of California, Davis, year 2025: median price = Q4: site 885000 | key 885000
PASS  Explore  University of California, Davis, year 2025: sales = Q4: site 347 | key 347
PASS  Explore  The University of North Carolina at Chapel Hill, year 2024: median price = Q4: site 745000 | key 745000
PASS  Explore  The University of North Carolina at Chapel Hill, year 2024: sales = Q4: site 965 | key 965
PASS  Explore  The University of North Carolina at Chapel Hill, year 2025: median price = Q4: site 710500 | key 710500
PASS  Explore  The University of North Carolina at Chapel Hill, year 2025: sales = Q4: site 1060 | key 1060
PASS  Explore  1 bedrooms, table row Urbana, IL: median price = Q7: site 82500 | key 82500
PASS  Explore  1 bedrooms, table row Urbana, IL: sales = Q7: site 5 | key 5
PASS  Explore  1 bedrooms, table row Lafayette, IN: median price = Q7: site 109000 | key 109000
PASS  Explore  1 bedrooms, table row Lafayette, IN: sales = Q7: site 16 | key 16
PASS  Explore  1 bedrooms, table row Champaign, IL: median price = Q7: site 111250 | key 111250
PASS  Explore  1 bedrooms, table row Champaign, IL: sales = Q7: site 12 | key 12
PASS  Explore  1 bedrooms, table row Gainesville, FL: median price = Q7: site 160000 | key 160000
PASS  Explore  1 bedrooms, table row Gainesville, FL: sales = Q7: site 15 | key 15
PASS  Explore  1 bedrooms, table row Iowa City, IA: median price = Q7: site 202000 | key 202000
PASS  Explore  1 bedrooms, table row Iowa City, IA: sales = Q7: site 19 | key 19
PASS  Explore  1 bedrooms, table row State College, PA: median price = Q7: site 228000 | key 228000
PASS  Explore  1 bedrooms, table row State College, PA: sales = Q7: site 34 | key 34
PASS  Explore  1 bedrooms, table row Athens, GA: median price = Q7: site 230000 | key 230000
PASS  Explore  1 bedrooms, table row Athens, GA: sales = Q7: site 21 | key 21
PASS  Explore  1 bedrooms, table row West Lafayette, IN: median price = Q7: site 230000 | key 230000
PASS  Explore  1 bedrooms, table row West Lafayette, IN: sales = Q7: site 1 | key 1
PASS  Explore  1 bedrooms, table row Madison, WI: median price = Q7: site 263750 | key 263750
PASS  Explore  1 bedrooms, table row Madison, WI: sales = Q7: site 34 | key 34
PASS  Explore  1 bedrooms, table row Charlottesville, VA: median price = Q7: site 313000 | key 313000
PASS  Explore  1 bedrooms, table row Charlottesville, VA: sales = Q7: site 6 | key 6
PASS  Explore  1 bedrooms, table row Ann Arbor, MI: median price = Q7: site 375000 | key 375000
PASS  Explore  1 bedrooms, table row Ann Arbor, MI: sales = Q7: site 17 | key 17
PASS  Explore  1 bedrooms, table row Chapel Hill, NC: median price = Q7: site 390000 | key 390000
PASS  Explore  1 bedrooms, table row Chapel Hill, NC: sales = Q7: site 16 | key 16
PASS  Explore  1 bedrooms, table row Davis, CA: median price = Q7: site 699000 | key 699000
PASS  Explore  1 bedrooms, table row Davis, CA: sales = Q7: site 1 | key 1
PASS  Explore  1 bedrooms, table row Middleton, WI: median price = Q7: site 779950 | key 779950
PASS  Explore  1 bedrooms, table row Middleton, WI: sales = Q7: site 2 | key 2
PASS  Explore  1 bedrooms, table row Carrboro, NC: median price = Q7: site 875000 | key 875000
PASS  Explore  1 bedrooms, table row Carrboro, NC: sales = Q7: site 1 | key 1
PASS  Explore  2 bedrooms, table row Urbana, IL: median price = Q7: site 135500 | key 135500
PASS  Explore  2 bedrooms, table row Urbana, IL: sales = Q7: site 152 | key 152
PASS  Explore  2 bedrooms, table row Savoy, IL: median price = Q7: site 137000 | key 137000
PASS  Explore  2 bedrooms, table row Savoy, IL: sales = Q7: site 2 | key 2
PASS  Explore  2 bedrooms, table row Champaign, IL: median price = Q7: site 150000 | key 150000
PASS  Explore  2 bedrooms, table row Champaign, IL: sales = Q7: site 282 | key 282
PASS  Explore  2 bedrooms, table row Lafayette, IN: median price = Q7: site 168750 | key 168750
PASS  Explore  2 bedrooms, table row Lafayette, IN: sales = Q7: site 306 | key 306
PASS  Explore  2 bedrooms, table row Gainesville, FL: median price = Q7: site 200553.5 | key 200553.5
PASS  Explore  2 bedrooms, table row Gainesville, FL: sales = Q7: site 570 | key 570
PASS  Explore  2 bedrooms, table row Iowa City, IA: median price = Q7: site 225000 | key 225000
PASS  Explore  2 bedrooms, table row Iowa City, IA: sales = Q7: site 179 | key 179
PASS  Explore  2 bedrooms, table row Newberry, FL: median price = Q7: site 235000 | key 235000
PASS  Explore  2 bedrooms, table row Newberry, FL: sales = Q7: site 1 | key 1
PASS  Explore  2 bedrooms, table row Athens, GA: median price = Q7: site 275000 | key 275000
PASS  Explore  2 bedrooms, table row Athens, GA: sales = Q7: site 250 | key 250
PASS  Explore  2 bedrooms, table row State College, PA: median price = Q7: site 324500 | key 324500
PASS  Explore  2 bedrooms, table row State College, PA: sales = Q7: site 110 | key 110
PASS  Explore  2 bedrooms, table row Madison, WI: median price = Q7: site 335950 | key 335950
PASS  Explore  2 bedrooms, table row Madison, WI: sales = Q7: site 548 | key 548
PASS  Explore  2 bedrooms, table row West Lafayette, IN: median price = Q7: site 359900 | key 359900
PASS  Explore  2 bedrooms, table row West Lafayette, IN: sales = Q7: site 69 | key 69
PASS  Explore  2 bedrooms, table row Ann Arbor, MI: median price = Q7: site 388285 | key 388285
PASS  Explore  2 bedrooms, table row Ann Arbor, MI: sales = Q7: site 199 | key 199
PASS  Explore  2 bedrooms, table row Charlottesville, VA: median price = Q7: site 395000 | key 395000
PASS  Explore  2 bedrooms, table row Charlottesville, VA: sales = Q7: site 187 | key 187
PASS  Explore  2 bedrooms, table row Chapel Hill, NC: median price = Q7: site 395000 | key 395000
PASS  Explore  2 bedrooms, table row Chapel Hill, NC: sales = Q7: site 140 | key 140
PASS  Explore  2 bedrooms, table row Middleton, WI: median price = Q7: site 399900 | key 399900
PASS  Explore  2 bedrooms, table row Middleton, WI: sales = Q7: site 27 | key 27
PASS  Explore  2 bedrooms, table row Carrboro, NC: median price = Q7: site 415000 | key 415000
PASS  Explore  2 bedrooms, table row Carrboro, NC: sales = Q7: site 25 | key 25
PASS  Explore  2 bedrooms, table row Pittsboro, NC: median price = Q7: site 617000 | key 617000
PASS  Explore  2 bedrooms, table row Pittsboro, NC: sales = Q7: site 8 | key 8
PASS  Explore  2 bedrooms, table row Davis, CA: median price = Q7: site 660000 | key 660000
PASS  Explore  2 bedrooms, table row Davis, CA: sales = Q7: site 46 | key 46
PASS  Explore  3 bedrooms, table row Champaign, IL: median price = Q7: site 215000 | key 215000
PASS  Explore  3 bedrooms, table row Champaign, IL: sales = Q7: site 1106 | key 1106
PASS  Explore  3 bedrooms, table row Urbana, IL: median price = Q7: site 225000 | key 225000
PASS  Explore  3 bedrooms, table row Urbana, IL: sales = Q7: site 638 | key 638
PASS  Explore  3 bedrooms, table row Lafayette, IN: median price = Q7: site 250000 | key 250000
PASS  Explore  3 bedrooms, table row Lafayette, IN: sales = Q7: site 1882 | key 1882
PASS  Explore  3 bedrooms, table row Iowa City, IA: median price = Q7: site 285000 | key 285000
PASS  Explore  3 bedrooms, table row Iowa City, IA: sales = Q7: site 707 | key 707
PASS  Explore  3 bedrooms, table row Gainesville, FL: median price = Q7: site 315000 | key 315000
PASS  Explore  3 bedrooms, table row Gainesville, FL: sales = Q7: site 2859 | key 2859
PASS  Explore  3 bedrooms, table row Savoy, IL: median price = Q7: site 318500 | key 318500
PASS  Explore  3 bedrooms, table row Savoy, IL: sales = Q7: site 55 | key 55
PASS  Explore  3 bedrooms, table row West Lafayette, IN: median price = Q7: site 322500 | key 322500
PASS  Explore  3 bedrooms, table row West Lafayette, IN: sales = Q7: site 748 | key 748
PASS  Explore  3 bedrooms, table row Athens, GA: median price = Q7: site 332750 | key 332750
PASS  Explore  3 bedrooms, table row Athens, GA: sales = Q7: site 1314 | key 1314
PASS  Explore  3 bedrooms, table row Newberry, FL: median price = Q7: site 365000 | key 365000
PASS  Explore  3 bedrooms, table row Newberry, FL: sales = Q7: site 32 | key 32
PASS  Explore  3 bedrooms, table row State College, PA: median price = Q7: site 379000 | key 379000
PASS  Explore  3 bedrooms, table row State College, PA: sales = Q7: site 547 | key 547
PASS  Explore  3 bedrooms, table row Madison, WI: median price = Q7: site 406000 | key 406000
PASS  Explore  3 bedrooms, table row Madison, WI: sales = Q7: site 3001 | key 3001
PASS  Explore  3 bedrooms, table row Ann Arbor, MI: median price = Q7: site 474995 | key 474995
PASS  Explore  3 bedrooms, table row Ann Arbor, MI: sales = Q7: site 1234 | key 1234
PASS  Explore  3 bedrooms, table row Middleton, WI: median price = Q7: site 499900 | key 499900
PASS  Explore  3 bedrooms, table row Middleton, WI: sales = Q7: site 277 | key 277
PASS  Explore  3 bedrooms, table row Charlottesville, VA: median price = Q7: site 525000 | key 525000
PASS  Explore  3 bedrooms, table row Charlottesville, VA: sales = Q7: site 1035 | key 1035
PASS  Explore  3 bedrooms, table row Carrboro, NC: median price = Q7: site 550000 | key 550000
PASS  Explore  3 bedrooms, table row Carrboro, NC: sales = Q7: site 95 | key 95
PASS  Explore  3 bedrooms, table row Chapel Hill, NC: median price = Q7: site 566500 | key 566500
PASS  Explore  3 bedrooms, table row Chapel Hill, NC: sales = Q7: site 1035 | key 1035
PASS  Explore  3 bedrooms, table row Pittsboro, NC: median price = Q7: site 689000 | key 689000
PASS  Explore  3 bedrooms, table row Pittsboro, NC: sales = Q7: site 39 | key 39
PASS  Explore  3 bedrooms, table row Davis, CA: median price = Q7: site 780000 | key 780000
PASS  Explore  3 bedrooms, table row Davis, CA: sales = Q7: site 424 | key 424
PASS  Explore  4 bedrooms, table row Urbana, IL: median price = Q7: site 270000 | key 270000
PASS  Explore  4 bedrooms, table row Urbana, IL: sales = Q7: site 263 | key 263
PASS  Explore  4 bedrooms, table row Lafayette, IN: median price = Q7: site 334000 | key 334000
PASS  Explore  4 bedrooms, table row Lafayette, IN: sales = Q7: site 719 | key 719
PASS  Explore  4 bedrooms, table row Champaign, IL: median price = Q7: site 337000 | key 337000
PASS  Explore  4 bedrooms, table row Champaign, IL: sales = Q7: site 628 | key 628
PASS  Explore  4 bedrooms, table row Iowa City, IA: median price = Q7: site 385000 | key 385000
PASS  Explore  4 bedrooms, table row Iowa City, IA: sales = Q7: site 636 | key 636
PASS  Explore  4 bedrooms, table row Savoy, IL: median price = Q7: site 400000 | key 400000
PASS  Explore  4 bedrooms, table row Savoy, IL: sales = Q7: site 112 | key 112
PASS  Explore  4 bedrooms, table row Athens, GA: median price = Q7: site 410000 | key 410000
PASS  Explore  4 bedrooms, table row Athens, GA: sales = Q7: site 945 | key 945
PASS  Explore  4 bedrooms, table row West Lafayette, IN: median price = Q7: site 420000 | key 420000
PASS  Explore  4 bedrooms, table row West Lafayette, IN: sales = Q7: site 556 | key 556
PASS  Explore  4 bedrooms, table row Gainesville, FL: median price = Q7: site 444900 | key 444900
PASS  Explore  4 bedrooms, table row Gainesville, FL: sales = Q7: site 1675 | key 1675
PASS  Explore  4 bedrooms, table row Newberry, FL: median price = Q7: site 451430 | key 451430
PASS  Explore  4 bedrooms, table row Newberry, FL: sales = Q7: site 98 | key 98
PASS  Explore  4 bedrooms, table row Madison, WI: median price = Q7: site 505500 | key 505500
PASS  Explore  4 bedrooms, table row Madison, WI: sales = Q7: site 1194 | key 1194
PASS  Explore  4 bedrooms, table row State College, PA: median price = Q7: site 518000 | key 518000
PASS  Explore  4 bedrooms, table row State College, PA: sales = Q7: site 485 | key 485
PASS  Explore  4 bedrooms, table row Ann Arbor, MI: median price = Q7: site 638250 | key 638250
PASS  Explore  4 bedrooms, table row Ann Arbor, MI: sales = Q7: site 1138 | key 1138
PASS  Explore  4 bedrooms, table row Charlottesville, VA: median price = Q7: site 659500 | key 659500
PASS  Explore  4 bedrooms, table row Charlottesville, VA: sales = Q7: site 1078 | key 1078
PASS  Explore  4 bedrooms, table row Carrboro, NC: median price = Q7: site 686250 | key 686250
PASS  Explore  4 bedrooms, table row Carrboro, NC: sales = Q7: site 69 | key 69
PASS  Explore  4 bedrooms, table row Middleton, WI: median price = Q7: site 700000 | key 700000
PASS  Explore  4 bedrooms, table row Middleton, WI: sales = Q7: site 237 | key 237
PASS  Explore  4 bedrooms, table row Chapel Hill, NC: median price = Q7: site 824500 | key 824500
PASS  Explore  4 bedrooms, table row Chapel Hill, NC: sales = Q7: site 976 | key 976
PASS  Explore  4 bedrooms, table row Davis, CA: median price = Q7: site 1000000 | key 1000000
PASS  Explore  4 bedrooms, table row Davis, CA: sales = Q7: site 360 | key 360
PASS  Explore  4 bedrooms, table row Pittsboro, NC: median price = Q7: site 1231250 | key 1231250
PASS  Explore  4 bedrooms, table row Pittsboro, NC: sales = Q7: site 42 | key 42
PASS  Explore  5 bedrooms, table row Urbana, IL: median price = Q7: site 405000 | key 405000
PASS  Explore  5 bedrooms, table row Urbana, IL: sales = Q7: site 57 | key 57
PASS  Explore  5 bedrooms, table row Lafayette, IN: median price = Q7: site 444000 | key 444000
PASS  Explore  5 bedrooms, table row Lafayette, IN: sales = Q7: site 115 | key 115
PASS  Explore  5 bedrooms, table row Newberry, FL: median price = Q7: site 453700 | key 453700
PASS  Explore  5 bedrooms, table row Newberry, FL: sales = Q7: site 21 | key 21
PASS  Explore  5 bedrooms, table row Champaign, IL: median price = Q7: site 460000 | key 460000
PASS  Explore  5 bedrooms, table row Champaign, IL: sales = Q7: site 221 | key 221
PASS  Explore  5 bedrooms, table row Savoy, IL: median price = Q7: site 464500 | key 464500
PASS  Explore  5 bedrooms, table row Savoy, IL: sales = Q7: site 73 | key 73
PASS  Explore  5 bedrooms, table row Iowa City, IA: median price = Q7: site 519900 | key 519900
PASS  Explore  5 bedrooms, table row Iowa City, IA: sales = Q7: site 327 | key 327
PASS  Explore  5 bedrooms, table row West Lafayette, IN: median price = Q7: site 569950 | key 569950
PASS  Explore  5 bedrooms, table row West Lafayette, IN: sales = Q7: site 154 | key 154
PASS  Explore  5 bedrooms, table row Madison, WI: median price = Q7: site 600000 | key 600000
PASS  Explore  5 bedrooms, table row Madison, WI: sales = Q7: site 211 | key 211
PASS  Explore  5 bedrooms, table row Gainesville, FL: median price = Q7: site 625000 | key 625000
PASS  Explore  5 bedrooms, table row Gainesville, FL: sales = Q7: site 310 | key 310
PASS  Explore  5 bedrooms, table row State College, PA: median price = Q7: site 627700 | key 627700
PASS  Explore  5 bedrooms, table row State College, PA: sales = Q7: site 136 | key 136
PASS  Explore  5 bedrooms, table row Athens, GA: median price = Q7: site 628992 | key 628992
PASS  Explore  5 bedrooms, table row Athens, GA: sales = Q7: site 233 | key 233
PASS  Explore  5 bedrooms, table row Ann Arbor, MI: median price = Q7: site 825500 | key 825500
PASS  Explore  5 bedrooms, table row Ann Arbor, MI: sales = Q7: site 344 | key 344
PASS  Explore  5 bedrooms, table row Charlottesville, VA: median price = Q7: site 885000 | key 885000
PASS  Explore  5 bedrooms, table row Charlottesville, VA: sales = Q7: site 373 | key 373
PASS  Explore  5 bedrooms, table row Middleton, WI: median price = Q7: site 900000 | key 900000
PASS  Explore  5 bedrooms, table row Middleton, WI: sales = Q7: site 91 | key 91
PASS  Explore  5 bedrooms, table row Carrboro, NC: median price = Q7: site 905000 | key 905000
PASS  Explore  5 bedrooms, table row Carrboro, NC: sales = Q7: site 13 | key 13
PASS  Explore  5 bedrooms, table row Chapel Hill, NC: median price = Q7: site 978750 | key 978750
PASS  Explore  5 bedrooms, table row Chapel Hill, NC: sales = Q7: site 464 | key 464
PASS  Explore  5 bedrooms, table row Pittsboro, NC: median price = Q7: site 1281388 | key 1281388
PASS  Explore  5 bedrooms, table row Pittsboro, NC: sales = Q7: site 3 | key 3
PASS  Explore  5 bedrooms, table row Davis, CA: median price = Q7: site 1400000 | key 1400000
PASS  Explore  5 bedrooms, table row Davis, CA: sales = Q7: site 98 | key 98
PASS  Explore  6 bedrooms, table row Urbana, IL: median price = Q7: site 310000 | key 310000
PASS  Explore  6 bedrooms, table row Urbana, IL: sales = Q7: site 11 | key 11
PASS  Explore  6 bedrooms, table row Lafayette, IN: median price = Q7: site 380000 | key 380000
PASS  Explore  6 bedrooms, table row Lafayette, IN: sales = Q7: site 13 | key 13
PASS  Explore  6 bedrooms, table row Madison, WI: median price = Q7: site 539000 | key 539000
PASS  Explore  6 bedrooms, table row Madison, WI: sales = Q7: site 54 | key 54
PASS  Explore  6 bedrooms, table row State College, PA: median price = Q7: site 575000 | key 575000
PASS  Explore  6 bedrooms, table row State College, PA: sales = Q7: site 31 | key 31
PASS  Explore  6 bedrooms, table row Champaign, IL: median price = Q7: site 602500 | key 602500
PASS  Explore  6 bedrooms, table row Champaign, IL: sales = Q7: site 32 | key 32
PASS  Explore  6 bedrooms, table row Iowa City, IA: median price = Q7: site 615000 | key 615000
PASS  Explore  6 bedrooms, table row Iowa City, IA: sales = Q7: site 35 | key 35
PASS  Explore  6 bedrooms, table row Savoy, IL: median price = Q7: site 647500 | key 647500
PASS  Explore  6 bedrooms, table row Savoy, IL: sales = Q7: site 4 | key 4
PASS  Explore  6 bedrooms, table row West Lafayette, IN: median price = Q7: site 694000 | key 694000
PASS  Explore  6 bedrooms, table row West Lafayette, IN: sales = Q7: site 28 | key 28
PASS  Explore  6 bedrooms, table row Athens, GA: median price = Q7: site 825000 | key 825000
PASS  Explore  6 bedrooms, table row Athens, GA: sales = Q7: site 32 | key 32
PASS  Explore  6 bedrooms, table row Gainesville, FL: median price = Q7: site 900000 | key 900000
PASS  Explore  6 bedrooms, table row Gainesville, FL: sales = Q7: site 30 | key 30
PASS  Explore  6 bedrooms, table row Ann Arbor, MI: median price = Q7: site 1137500 | key 1137500
PASS  Explore  6 bedrooms, table row Ann Arbor, MI: sales = Q7: site 62 | key 62
PASS  Explore  6 bedrooms, table row Charlottesville, VA: median price = Q7: site 1137500 | key 1137500
PASS  Explore  6 bedrooms, table row Charlottesville, VA: sales = Q7: site 66 | key 66
PASS  Explore  6 bedrooms, table row Middleton, WI: median price = Q7: site 1150000 | key 1150000
PASS  Explore  6 bedrooms, table row Middleton, WI: sales = Q7: site 11 | key 11
PASS  Explore  6 bedrooms, table row Chapel Hill, NC: median price = Q7: site 1297500 | key 1297500
PASS  Explore  6 bedrooms, table row Chapel Hill, NC: sales = Q7: site 66 | key 66
PASS  Explore  6 bedrooms, table row Davis, CA: median price = Q7: site 1550000 | key 1550000
PASS  Explore  6 bedrooms, table row Davis, CA: sales = Q7: site 9 | key 9
PASS  Explore  6 bedrooms, table row Carrboro, NC: median price = Q7: site 1637500 | key 1637500
PASS  Explore  6 bedrooms, table row Carrboro, NC: sales = Q7: site 2 | key 2
PASS  Explore  price 10000 to 5000000, table row Ann Arbor, MI: median days on market = Q8: site 7 | key 7
PASS  Explore  price 10000 to 5000000, table row Ann Arbor, MI: sales with both dates = Q8: site 2448 | key 2448
PASS  Explore  price 10000 to 5000000, table row Carrboro, NC: median days on market = Q8: site 7 | key 7
PASS  Explore  price 10000 to 5000000, table row Carrboro, NC: sales with both dates = Q8: site 149 | key 149
PASS  Explore  price 10000 to 5000000, table row Champaign, IL: median days on market = Q8: site 7 | key 7
PASS  Explore  price 10000 to 5000000, table row Champaign, IL: sales with both dates = Q8: site 1784 | key 1784
PASS  Explore  price 10000 to 5000000, table row Charlottesville, VA: median days on market = Q8: site 7 | key 7
PASS  Explore  price 10000 to 5000000, table row Charlottesville, VA: sales with both dates = Q8: site 2049 | key 2049
PASS  Explore  price 10000 to 5000000, table row Madison, WI: median days on market = Q8: site 7 | key 7
PASS  Explore  price 10000 to 5000000, table row Madison, WI: sales with both dates = Q8: site 4068 | key 4068
PASS  Explore  price 10000 to 5000000, table row State College, PA: median days on market = Q8: site 8 | key 8
PASS  Explore  price 10000 to 5000000, table row State College, PA: sales with both dates = Q8: site 908 | key 908
PASS  Explore  price 10000 to 5000000, table row Middleton, WI: median days on market = Q8: site 8 | key 8
PASS  Explore  price 10000 to 5000000, table row Middleton, WI: sales with both dates = Q8: site 560 | key 560
PASS  Explore  price 10000 to 5000000, table row Urbana, IL: median days on market = Q8: site 8 | key 8
PASS  Explore  price 10000 to 5000000, table row Urbana, IL: sales with both dates = Q8: site 872 | key 872
PASS  Explore  price 10000 to 5000000, table row Lafayette, IN: median days on market = Q8: site 9 | key 9
PASS  Explore  price 10000 to 5000000, table row Lafayette, IN: sales with both dates = Q8: site 2603 | key 2603
PASS  Explore  price 10000 to 5000000, table row Chapel Hill, NC: median days on market = Q8: site 10 | key 10
PASS  Explore  price 10000 to 5000000, table row Chapel Hill, NC: sales with both dates = Q8: site 2202 | key 2202
PASS  Explore  price 10000 to 5000000, table row Savoy, IL: median days on market = Q8: site 10.5 | key 10.5
PASS  Explore  price 10000 to 5000000, table row Savoy, IL: sales with both dates = Q8: site 212 | key 212
PASS  Explore  price 10000 to 5000000, table row West Lafayette, IN: median days on market = Q8: site 11 | key 11
PASS  Explore  price 10000 to 5000000, table row West Lafayette, IN: sales with both dates = Q8: site 1293 | key 1293
PASS  Explore  price 10000 to 5000000, table row Davis, CA: median days on market = Q8: site 11 | key 11
PASS  Explore  price 10000 to 5000000, table row Davis, CA: sales with both dates = Q8: site 792 | key 792
PASS  Explore  price 10000 to 5000000, table row Iowa City, IA: median days on market = Q8: site 23.5 | key 23.5
PASS  Explore  price 10000 to 5000000, table row Iowa City, IA: sales with both dates = Q8: site 1248 | key 1248
PASS  Explore  price 10000 to 5000000, table row Gainesville, FL: median days on market = Q8: site 25 | key 25
PASS  Explore  price 10000 to 5000000, table row Gainesville, FL: sales with both dates = Q8: site 4372 | key 4372
PASS  Explore  price 10000 to 5000000, table row Athens, GA: median days on market = Q8: site 27 | key 27
PASS  Explore  price 10000 to 5000000, table row Athens, GA: sales with both dates = Q8: site 2278 | key 2278
PASS  Explore  price 10000 to 5000000, table row Pittsboro, NC: median days on market = Q8: site 38 | key 38
PASS  Explore  price 10000 to 5000000, table row Pittsboro, NC: sales with both dates = Q8: site 57 | key 57
PASS  Explore  price 10000 to 5000000, table row Newberry, FL: median days on market = Q8: site 87 | key 87
PASS  Explore  price 10000 to 5000000, table row Newberry, FL: sales with both dates = Q8: site 133 | key 133
PASS  Explore  price 200000 to 400000, table row Savoy, IL: median days on market = Q8: site 6 | key 6
PASS  Explore  price 200000 to 400000, table row Savoy, IL: sales with both dates = Q8: site 99 | key 99
PASS  Explore  price 200000 to 400000, table row Champaign, IL: median days on market = Q8: site 6 | key 6
PASS  Explore  price 200000 to 400000, table row Champaign, IL: sales with both dates = Q8: site 898 | key 898
PASS  Explore  price 200000 to 400000, table row Madison, WI: median days on market = Q8: site 6 | key 6
PASS  Explore  price 200000 to 400000, table row Madison, WI: sales with both dates = Q8: site 1583 | key 1583
PASS  Explore  price 200000 to 400000, table row West Lafayette, IN: median days on market = Q8: site 7 | key 7
PASS  Explore  price 200000 to 400000, table row West Lafayette, IN: sales with both dates = Q8: site 784 | key 784
PASS  Explore  price 200000 to 400000, table row State College, PA: median days on market = Q8: site 7 | key 7
PASS  Explore  price 200000 to 400000, table row State College, PA: sales with both dates = Q8: site 317 | key 317
PASS  Explore  price 200000 to 400000, table row Lafayette, IN: median days on market = Q8: site 8 | key 8
PASS  Explore  price 200000 to 400000, table row Lafayette, IN: sales with both dates = Q8: site 1642 | key 1642
PASS  Explore  price 200000 to 400000, table row Ann Arbor, MI: median days on market = Q8: site 8 | key 8
PASS  Explore  price 200000 to 400000, table row Ann Arbor, MI: sales with both dates = Q8: site 384 | key 384
PASS  Explore  price 200000 to 400000, table row Urbana, IL: median days on market = Q8: site 9 | key 9
PASS  Explore  price 200000 to 400000, table row Urbana, IL: sales with both dates = Q8: site 458 | key 458
PASS  Explore  price 200000 to 400000, table row Charlottesville, VA: median days on market = Q8: site 11 | key 11
PASS  Explore  price 200000 to 400000, table row Charlottesville, VA: sales with both dates = Q8: site 220 | key 220
PASS  Explore  price 200000 to 400000, table row Chapel Hill, NC: median days on market = Q8: site 12 | key 12
PASS  Explore  price 200000 to 400000, table row Chapel Hill, NC: sales with both dates = Q8: site 102 | key 102
PASS  Explore  price 200000 to 400000, table row Carrboro, NC: median days on market = Q8: site 12 | key 12
PASS  Explore  price 200000 to 400000, table row Carrboro, NC: sales with both dates = Q8: site 22 | key 22
PASS  Explore  price 200000 to 400000, table row Davis, CA: median days on market = Q8: site 13 | key 13
PASS  Explore  price 200000 to 400000, table row Davis, CA: sales with both dates = Q8: site 2 | key 2
PASS  Explore  price 200000 to 400000, table row Iowa City, IA: median days on market = Q8: site 17 | key 17
PASS  Explore  price 200000 to 400000, table row Iowa City, IA: sales with both dates = Q8: site 655 | key 655
PASS  Explore  price 200000 to 400000, table row Gainesville, FL: median days on market = Q8: site 23 | key 23
PASS  Explore  price 200000 to 400000, table row Gainesville, FL: sales with both dates = Q8: site 2382 | key 2382
PASS  Explore  price 200000 to 400000, table row Athens, GA: median days on market = Q8: site 25 | key 25
PASS  Explore  price 200000 to 400000, table row Athens, GA: sales with both dates = Q8: site 1286 | key 1286
PASS  Explore  price 200000 to 400000, table row Newberry, FL: median days on market = Q8: site 32.5 | key 32.5
PASS  Explore  price 200000 to 400000, table row Newberry, FL: sales with both dates = Q8: site 26 | key 26
PASS  Explore  price 200000 to 400000, table row Middleton, WI: median days on market = Q8: site 44 | key 44
PASS  Explore  price 200000 to 400000, table row Middleton, WI: sales with both dates = Q8: site 53 | key 53
PASS  Explore  price 0 to 150000, table row Chapel Hill, NC: median days on market = Q8: site 3 | key 3
PASS  Explore  price 0 to 150000, table row Chapel Hill, NC: sales with both dates = Q8: site 1 | key 1
PASS  Explore  price 0 to 150000, table row West Lafayette, IN: median days on market = Q8: site 3 | key 3
PASS  Explore  price 0 to 150000, table row West Lafayette, IN: sales with both dates = Q8: site 5 | key 5
PASS  Explore  price 0 to 150000, table row Madison, WI: median days on market = Q8: site 5 | key 5
PASS  Explore  price 0 to 150000, table row Madison, WI: sales with both dates = Q8: site 1 | key 1
PASS  Explore  price 0 to 150000, table row Lafayette, IN: median days on market = Q8: site 5.5 | key 5.5
PASS  Explore  price 0 to 150000, table row Lafayette, IN: sales with both dates = Q8: site 182 | key 182
PASS  Explore  price 0 to 150000, table row Urbana, IL: median days on market = Q8: site 6 | key 6
PASS  Explore  price 0 to 150000, table row Urbana, IL: sales with both dates = Q8: site 194 | key 194
PASS  Explore  price 0 to 150000, table row Champaign, IL: median days on market = Q8: site 8 | key 8
PASS  Explore  price 0 to 150000, table row Champaign, IL: sales with both dates = Q8: site 299 | key 299
PASS  Explore  price 0 to 150000, table row State College, PA: median days on market = Q8: site 11 | key 11
PASS  Explore  price 0 to 150000, table row State College, PA: sales with both dates = Q8: site 1 | key 1
PASS  Explore  price 0 to 150000, table row Ann Arbor, MI: median days on market = Q8: site 15 | key 15
PASS  Explore  price 0 to 150000, table row Ann Arbor, MI: sales with both dates = Q8: site 2 | key 2
PASS  Explore  price 0 to 150000, table row Gainesville, FL: median days on market = Q8: site 20.5 | key 20.5
PASS  Explore  price 0 to 150000, table row Gainesville, FL: sales with both dates = Q8: site 126 | key 126
PASS  Explore  price 0 to 150000, table row Iowa City, IA: median days on market = Q8: site 21.5 | key 21.5
PASS  Explore  price 0 to 150000, table row Iowa City, IA: sales with both dates = Q8: site 28 | key 28
PASS  Explore  price 0 to 150000, table row Athens, GA: median days on market = Q8: site 23 | key 23
PASS  Explore  price 0 to 150000, table row Athens, GA: sales with both dates = Q8: site 24 | key 24
PASS  Explore  price 0 to 150000, table row Charlottesville, VA: median days on market = Q8: site 56 | key 56
PASS  Explore  price 0 to 150000, table row Charlottesville, VA: sales with both dates = Q8: site 1 | key 1
PASS  Explore  price 0 to 150000, table row Savoy, IL: median days on market = Q8: site 104 | key 104
PASS  Explore  price 0 to 150000, table row Savoy, IL: sales with both dates = Q8: site 1 | key 1
PASS  Explore  price 1000000 to 9000000, table row Carrboro, NC: median days on market = Q8: site 7 | key 7
PASS  Explore  price 1000000 to 9000000, table row Carrboro, NC: sales with both dates = Q8: site 11 | key 11
PASS  Explore  price 1000000 to 9000000, table row Charlottesville, VA: median days on market = Q8: site 7 | key 7
PASS  Explore  price 1000000 to 9000000, table row Charlottesville, VA: sales with both dates = Q8: site 339 | key 339
PASS  Explore  price 1000000 to 9000000, table row Madison, WI: median days on market = Q8: site 7 | key 7
PASS  Explore  price 1000000 to 9000000, table row Madison, WI: sales with both dates = Q8: site 101 | key 101
PASS  Explore  price 1000000 to 9000000, table row Middleton, WI: median days on market = Q8: site 9.5 | key 9.5
PASS  Explore  price 1000000 to 9000000, table row Middleton, WI: sales with both dates = Q8: site 64 | key 64
PASS  Explore  price 1000000 to 9000000, table row Ann Arbor, MI: median days on market = Q8: site 10 | key 10
PASS  Explore  price 1000000 to 9000000, table row Ann Arbor, MI: sales with both dates = Q8: site 306 | key 306
PASS  Explore  price 1000000 to 9000000, table row Davis, CA: median days on market = Q8: site 10 | key 10
PASS  Explore  price 1000000 to 9000000, table row Davis, CA: sales with both dates = Q8: site 284 | key 284
PASS  Explore  price 1000000 to 9000000, table row Chapel Hill, NC: median days on market = Q8: site 17 | key 17
PASS  Explore  price 1000000 to 9000000, table row Chapel Hill, NC: sales with both dates = Q8: site 503 | key 503
PASS  Explore  price 1000000 to 9000000, table row State College, PA: median days on market = Q8: site 31 | key 31
PASS  Explore  price 1000000 to 9000000, table row State College, PA: sales with both dates = Q8: site 17 | key 17
PASS  Explore  price 1000000 to 9000000, table row Savoy, IL: median days on market = Q8: site 37.5 | key 37.5
PASS  Explore  price 1000000 to 9000000, table row Savoy, IL: sales with both dates = Q8: site 2 | key 2
PASS  Explore  price 1000000 to 9000000, table row Gainesville, FL: median days on market = Q8: site 39 | key 39
PASS  Explore  price 1000000 to 9000000, table row Gainesville, FL: sales with both dates = Q8: site 110 | key 110
PASS  Explore  price 1000000 to 9000000, table row Iowa City, IA: median days on market = Q8: site 41 | key 41
PASS  Explore  price 1000000 to 9000000, table row Iowa City, IA: sales with both dates = Q8: site 23 | key 23
PASS  Explore  price 1000000 to 9000000, table row Lafayette, IN: median days on market = Q8: site 45 | key 45
PASS  Explore  price 1000000 to 9000000, table row Lafayette, IN: sales with both dates = Q8: site 5 | key 5
PASS  Explore  price 1000000 to 9000000, table row Pittsboro, NC: median days on market = Q8: site 46 | key 46
PASS  Explore  price 1000000 to 9000000, table row Pittsboro, NC: sales with both dates = Q8: site 30 | key 30
PASS  Explore  price 1000000 to 9000000, table row Athens, GA: median days on market = Q8: site 47 | key 47
PASS  Explore  price 1000000 to 9000000, table row Athens, GA: sales with both dates = Q8: site 109 | key 109
PASS  Explore  price 1000000 to 9000000, table row Urbana, IL: median days on market = Q8: site 63 | key 63
PASS  Explore  price 1000000 to 9000000, table row Urbana, IL: sales with both dates = Q8: site 1 | key 1
PASS  Explore  price 1000000 to 9000000, table row West Lafayette, IN: median days on market = Q8: site 74.5 | key 74.5
PASS  Explore  price 1000000 to 9000000, table row West Lafayette, IN: sales with both dates = Q8: site 12 | key 12
PASS  Explore  price 1000000 to 9000000, table row Champaign, IL: median days on market = Q8: site 75.5 | key 75.5
PASS  Explore  price 1000000 to 9000000, table row Champaign, IL: sales with both dates = Q8: site 8 | key 8
PASS  Explore  price 1000000 to 9000000, table row Newberry, FL: median days on market = Q8: site 114 | key 114
PASS  Explore  price 1000000 to 9000000, table row Newberry, FL: sales with both dates = Q8: site 6 | key 6
PASS  Explore  price 400000 to 400000, table row Iowa City, IA: median days on market = Q8: site 5 | key 5
PASS  Explore  price 400000 to 400000, table row Iowa City, IA: sales with both dates = Q8: site 10 | key 10
PASS  Explore  price 400000 to 400000, table row Ann Arbor, MI: median days on market = Q8: site 6 | key 6
PASS  Explore  price 400000 to 400000, table row Ann Arbor, MI: sales with both dates = Q8: site 20 | key 20
PASS  Explore  price 400000 to 400000, table row Madison, WI: median days on market = Q8: site 7 | key 7
PASS  Explore  price 400000 to 400000, table row Madison, WI: sales with both dates = Q8: site 81 | key 81
PASS  Explore  price 400000 to 400000, table row State College, PA: median days on market = Q8: site 7 | key 7
PASS  Explore  price 400000 to 400000, table row State College, PA: sales with both dates = Q8: site 10 | key 10
PASS  Explore  price 400000 to 400000, table row Champaign, IL: median days on market = Q8: site 8.5 | key 8.5
PASS  Explore  price 400000 to 400000, table row Champaign, IL: sales with both dates = Q8: site 4 | key 4
PASS  Explore  price 400000 to 400000, table row Savoy, IL: median days on market = Q8: site 11.5 | key 11.5
PASS  Explore  price 400000 to 400000, table row Savoy, IL: sales with both dates = Q8: site 4 | key 4
PASS  Explore  price 400000 to 400000, table row Urbana, IL: median days on market = Q8: site 12 | key 12
PASS  Explore  price 400000 to 400000, table row Urbana, IL: sales with both dates = Q8: site 3 | key 3
PASS  Explore  price 400000 to 400000, table row Charlottesville, VA: median days on market = Q8: site 14.5 | key 14.5
PASS  Explore  price 400000 to 400000, table row Charlottesville, VA: sales with both dates = Q8: site 12 | key 12
PASS  Explore  price 400000 to 400000, table row Gainesville, FL: median days on market = Q8: site 16 | key 16
PASS  Explore  price 400000 to 400000, table row Gainesville, FL: sales with both dates = Q8: site 33 | key 33
PASS  Explore  price 400000 to 400000, table row West Lafayette, IN: median days on market = Q8: site 16 | key 16
PASS  Explore  price 400000 to 400000, table row West Lafayette, IN: sales with both dates = Q8: site 16 | key 16
PASS  Explore  price 400000 to 400000, table row Athens, GA: median days on market = Q8: site 22 | key 22
PASS  Explore  price 400000 to 400000, table row Athens, GA: sales with both dates = Q8: site 30 | key 30
PASS  Explore  price 400000 to 400000, table row Chapel Hill, NC: median days on market = Q8: site 22 | key 22
PASS  Explore  price 400000 to 400000, table row Chapel Hill, NC: sales with both dates = Q8: site 6 | key 6
PASS  Explore  price 400000 to 400000, table row Middleton, WI: median days on market = Q8: site 28 | key 28
PASS  Explore  price 400000 to 400000, table row Middleton, WI: sales with both dates = Q8: site 4 | key 4
PASS  Explore  price 400000 to 400000, table row Lafayette, IN: median days on market = Q8: site 30 | key 30
PASS  Explore  price 400000 to 400000, table row Lafayette, IN: sales with both dates = Q8: site 16 | key 16
PASS  Explore  price 400000 to 400000, table row Carrboro, NC: median days on market = Q8: site 34 | key 34
PASS  Explore  price 400000 to 400000, table row Carrboro, NC: sales with both dates = Q8: site 2 | key 2
PASS  Explore  price 400000 to 400000, table row Newberry, FL: median days on market = Q8: site 49 | key 49
PASS  Explore  price 400000 to 400000, table row Newberry, FL: sales with both dates = Q8: site 2 | key 2
PASS  Explore  University of California, Davis, price up to 9000000: sales = Q10: site 941 | key 941
PASS  Explore  University of California, Davis, price up to 9000000: median miles = Q10: site 2 | key 2
PASS  Explore  University of Illinois Urbana-Champaign, price up to 5000: sales = Q10: site 0 | key 0
PASS  Explore  University of Illinois Urbana-Champaign, price up to 5000: median miles = Q10: site null | key null
PASS  Explore  bedrooms 1 to 6 plus 7 or more add up to all sales: site 35371 | key 35371
PASS  Explore  the years add up to the valid-price sales that have a sale date: site 35365 | key 35365
PASS  Explore  city counts on the map add up to all sales: site 35371 | key 35371
PASS  Explore  campus area counts on the map add up to all sales: site 35371 | key 35371
PASS  Explore  garage (no other filter): Yes + No + Unknown = Any: site 35371 | key 35371
PASS  Explore  garage (no other filter): choosing yes gives the count shown beside it: site 25435 | key 25435
PASS  Explore  garage (no other filter): choosing no gives the count shown beside it: site 9936 | key 9936
PASS  Explore  garage (no other filter): choosing unknown gives the count shown beside it: site 0 | key 0
PASS  Explore  basement (no other filter): Yes + No + Unknown = Any: site 35371 | key 35371
PASS  Explore  basement (no other filter): choosing yes gives the count shown beside it: site 15269 | key 15269
PASS  Explore  basement (no other filter): choosing no gives the count shown beside it: site 5923 | key 5923
PASS  Explore  basement (no other filter): choosing unknown gives the count shown beside it: site 14179 | key 14179
PASS  Explore  fireplace (no other filter): Yes + No + Unknown = Any: site 35371 | key 35371
PASS  Explore  fireplace (no other filter): choosing yes gives the count shown beside it: site 17631 | key 17631
PASS  Explore  fireplace (no other filter): choosing no gives the count shown beside it: site 7762 | key 7762
PASS  Explore  fireplace (no other filter): choosing unknown gives the count shown beside it: site 9978 | key 9978
PASS  Explore  garage (year 2025 and 3 bedrooms): Yes + No + Unknown = Any: site 5803 | key 5803
PASS  Explore  garage (year 2025 and 3 bedrooms): choosing yes gives the count shown beside it: site 4175 | key 4175
PASS  Explore  garage (year 2025 and 3 bedrooms): choosing no gives the count shown beside it: site 1628 | key 1628
PASS  Explore  garage (year 2025 and 3 bedrooms): choosing unknown gives the count shown beside it: site 0 | key 0
PASS  Explore  basement (year 2025 and 3 bedrooms): Yes + No + Unknown = Any: site 5803 | key 5803
PASS  Explore  basement (year 2025 and 3 bedrooms): choosing yes gives the count shown beside it: site 2277 | key 2277
PASS  Explore  basement (year 2025 and 3 bedrooms): choosing no gives the count shown beside it: site 1237 | key 1237
PASS  Explore  basement (year 2025 and 3 bedrooms): choosing unknown gives the count shown beside it: site 2289 | key 2289
PASS  Explore  fireplace (year 2025 and 3 bedrooms): Yes + No + Unknown = Any: site 5803 | key 5803
PASS  Explore  fireplace (year 2025 and 3 bedrooms): choosing yes gives the count shown beside it: site 2433 | key 2433
PASS  Explore  fireplace (year 2025 and 3 bedrooms): choosing no gives the count shown beside it: site 1493 | key 1493
PASS  Explore  fireplace (year 2025 and 3 bedrooms): choosing unknown gives the count shown beside it: site 1877 | key 1877
PASS  Explore  garage is never blank, so Unknown gives no sales: site 0 | key 0
PASS  Explore  basement blanks among valid-price sales = Unknown count: site 14179 | key 14179
PASS  Explore  fireplace blanks among valid-price sales = Unknown count: site 9978 | key 9978
PASS  Explore  sqft 1500 to 2500: same rows as a direct count: site 15645 | key 15645
PASS  Explore  sqft from its smallest to its largest value: all sales minus the blanks: site 34998 | key 34998
PASS  Explore  sqft narrowed then restored to no limit: the original count: site 35371 | key 35371
PASS  Explore  sqft: below the minimum plus inside plus above the maximum plus blank = all: site 35371 | key 35371
PASS  Explore  built 1990 to 2010: same rows as a direct count: site 9032 | key 9032
PASS  Explore  built from its smallest to its largest value: all sales minus the blanks: site 35370 | key 35370
PASS  Explore  built narrowed then restored to no limit: the original count: site 35371 | key 35371
PASS  Explore  built: below the minimum plus inside plus above the maximum plus blank = all: site 35371 | key 35371
PASS  Explore  miles 1 to 3: same rows as a direct count: site 13599 | key 13599
PASS  Explore  miles from its smallest to its largest value: all sales minus the blanks: site 35371 | key 35371
PASS  Explore  miles narrowed then restored to no limit: the original count: site 35371 | key 35371
PASS  Explore  miles: below the minimum plus inside plus above the maximum plus blank = all: site 35371 | key 35371
PASS  Explore  price histogram bars add up to the sales: site 5803 | key 5803
PASS  Explore  monthly points add up to the sales: site 5803 | key 5803
PASS  Explore  comparison, Champaign, IL: median price = Q1: site 240000 | key 240000
PASS  Explore  comparison, Ann Arbor, MI: median price = Q1: site 572000 | key 572000
PASS  Explore  comparison, Ann Arbor, MI: sales = Q1: site 3007 | key 3007
PASS  Explore  price rule table Davis, CA: mean, all rows = Q3: site 976896.1424017004 | key 976896.1424017004
PASS  Explore  price rule table Davis, CA: mean, valid prices = Q3: site 976896.1424017004 | key 976896.1424017004
PASS  Explore  price rule table Davis, CA: median, all rows = Q2: site 889000 | key 889000
PASS  Explore  price rule table Davis, CA: median, valid prices = Q1: site 889000 | key 889000
PASS  Explore  price rule table Pittsboro, NC: mean, all rows = Q3: site 954456.8478260869 | key 954456.8478260869
PASS  Explore  price rule table Pittsboro, NC: mean, valid prices = Q3: site 954456.8478260869 | key 954456.8478260869
PASS  Explore  price rule table Pittsboro, NC: median, all rows = Q2: site 876985.5 | key 876985.5
PASS  Explore  price rule table Pittsboro, NC: median, valid prices = Q1: site 876985.5 | key 876985.5
PASS  Explore  price rule table Chapel Hill, NC: mean, all rows = Q3: site 837117.0795287187 | key 837117.0795287187
PASS  Explore  price rule table Chapel Hill, NC: mean, valid prices = Q3: site 823824.2099815157 | key 823824.2099815157
PASS  Explore  price rule table Chapel Hill, NC: median, all rows = Q2: site 735000 | key 735000
PASS  Explore  price rule table Chapel Hill, NC: median, valid prices = Q1: site 734000 | key 734000
PASS  Explore  price rule table Charlottesville, VA: mean, all rows = Q3: site 795161.4504504504 | key 795161.4504504504
PASS  Explore  price rule table Charlottesville, VA: mean, valid prices = Q3: site 759055.1014860456 | key 759055.1014860456
PASS  Explore  price rule table Charlottesville, VA: median, all rows = Q2: site 615000 | key 615000
PASS  Explore  price rule table Charlottesville, VA: median, valid prices = Q1: site 613000 | key 613000
PASS  Explore  price rule table Middleton, WI: mean, all rows = Q3: site 709295.4046511628 | key 709295.4046511628
PASS  Explore  price rule table Middleton, WI: mean, valid prices = Q3: site 709295.4046511628 | key 709295.4046511628
PASS  Explore  price rule table Middleton, WI: median, all rows = Q2: site 611000 | key 611000
PASS  Explore  price rule table Middleton, WI: median, valid prices = Q1: site 611000 | key 611000
PASS  Explore  price rule table Ann Arbor, MI: mean, all rows = Q3: site 656991.9867593512 | key 656991.9867593512
PASS  Explore  price rule table Ann Arbor, MI: mean, valid prices = Q3: site 653387.5610242767 | key 653387.5610242767
PASS  Explore  price rule table Ann Arbor, MI: median, all rows = Q2: site 571000 | key 571000
PASS  Explore  price rule table Ann Arbor, MI: median, valid prices = Q1: site 572000 | key 572000
PASS  Explore  price rule table Carrboro, NC: mean, all rows = Q3: site 612494.6586538461 | key 612494.6586538461
PASS  Explore  price rule table Carrboro, NC: mean, valid prices = Q3: site 621410.1463414634 | key 621410.1463414634
PASS  Explore  price rule table Carrboro, NC: median, all rows = Q2: site 601250 | key 601250
PASS  Explore  price rule table Carrboro, NC: median, valid prices = Q1: site 605000 | key 605000
PASS  Explore  price rule table Newberry, FL: mean, all rows = Q3: site 497059.6118421053 | key 497059.6118421053
PASS  Explore  price rule table Newberry, FL: mean, valid prices = Q3: site 497059.6118421053 | key 497059.6118421053
PASS  Explore  price rule table Newberry, FL: median, all rows = Q2: site 439995 | key 439995
PASS  Explore  price rule table Newberry, FL: median, valid prices = Q1: site 439995 | key 439995
PASS  Explore  price rule table Athens, GA: mean, all rows = Q3: site 491376.8958777541 | key 491376.8958777541
PASS  Explore  price rule table Athens, GA: mean, valid prices = Q3: site 455638.72442067735 | key 455638.72442067735
PASS  Explore  price rule table Athens, GA: median, all rows = Q2: site 370000 | key 370000
PASS  Explore  price rule table Athens, GA: median, valid prices = Q1: site 370000 | key 370000
PASS  Explore  price rule table Madison, WI: mean, all rows = Q3: site 477144.4426002766 | key 477144.4426002766
PASS  Explore  price rule table Madison, WI: mean, valid prices = Q3: site 477144.4426002766 | key 477144.4426002766
PASS  Explore  price rule table Madison, WI: median, all rows = Q2: site 421000 | key 421000
PASS  Explore  price rule table Madison, WI: median, valid prices = Q1: site 421000 | key 421000
PASS  Explore  price rule table State College, PA: mean, all rows = Q3: site 473504.1547002221 | key 473504.1547002221
PASS  Explore  price rule table State College, PA: mean, valid prices = Q3: site 474550.1580118694 | key 474550.1580118694
PASS  Explore  price rule table State College, PA: median, all rows = Q2: site 430000 | key 430000
PASS  Explore  price rule table State College, PA: median, valid prices = Q1: site 430000 | key 430000
PASS  Explore  price rule table Savoy, IL: mean, all rows = Q3: site 420053.16194331984 | key 420053.16194331984
PASS  Explore  price rule table Savoy, IL: mean, valid prices = Q3: site 420053.16194331984 | key 420053.16194331984
PASS  Explore  price rule table Savoy, IL: median, all rows = Q2: site 402700 | key 402700
PASS  Explore  price rule table Savoy, IL: median, valid prices = Q1: site 402700 | key 402700
PASS  Explore  price rule table West Lafayette, IN: mean, all rows = Q3: site 416652.0936497755 | key 416652.0936497755
PASS  Explore  price rule table West Lafayette, IN: mean, valid prices = Q3: site 416652.0936497755 | key 416652.0936497755
PASS  Explore  price rule table West Lafayette, IN: median, all rows = Q2: site 379900 | key 379900
PASS  Explore  price rule table West Lafayette, IN: median, valid prices = Q1: site 379900 | key 379900
PASS  Explore  price rule table Gainesville, FL: mean, all rows = Q3: site 403359.0887347088 | key 403359.0887347088
PASS  Explore  price rule table Gainesville, FL: mean, valid prices = Q3: site 394709.4216206329 | key 394709.4216206329
PASS  Explore  price rule table Gainesville, FL: median, all rows = Q2: site 350000 | key 350000
PASS  Explore  price rule table Gainesville, FL: median, valid prices = Q1: site 350000 | key 350000
PASS  Explore  price rule table Iowa City, IA: mean, all rows = Q3: site 389733.9916186485 | key 389733.9916186485
PASS  Explore  price rule table Iowa City, IA: mean, valid prices = Q3: site 389733.9916186485 | key 389733.9916186485
PASS  Explore  price rule table Iowa City, IA: median, all rows = Q2: site 342000 | key 342000
PASS  Explore  price rule table Iowa City, IA: median, valid prices = Q1: site 342000 | key 342000
PASS  Explore  price rule table Lafayette, IN: mean, all rows = Q3: site 282796.6627412496 | key 282796.6627412496
PASS  Explore  price rule table Lafayette, IN: mean, valid prices = Q3: site 283162.2495905667 | key 283162.2495905667
PASS  Explore  price rule table Lafayette, IN: median, all rows = Q2: site 260000 | key 260000
PASS  Explore  price rule table Lafayette, IN: median, valid prices = Q1: site 260000 | key 260000
PASS  Explore  price rule table Champaign, IL: mean, all rows = Q3: site 277275.69947506563 | key 277275.69947506563
PASS  Explore  price rule table Champaign, IL: mean, valid prices = Q3: site 277393.76323851204 | key 277393.76323851204
PASS  Explore  price rule table Champaign, IL: median, all rows = Q2: site 240000 | key 240000
PASS  Explore  price rule table Champaign, IL: median, valid prices = Q1: site 240000 | key 240000
PASS  Explore  price rule table Urbana, IL: mean, all rows = Q3: site 246548.81167108755 | key 246548.81167108755
PASS  Explore  price rule table Urbana, IL: mean, valid prices = Q3: site 246548.81167108755 | key 246548.81167108755
PASS  Explore  price rule table Urbana, IL: median, all rows = Q2: site 229900 | key 229900
PASS  Explore  price rule table Urbana, IL: median, valid prices = Q1: site 229900 | key 229900
PASS  Explore  data sheet median, $1,000 floor: Gainesville, FL: site 350000 | key 350000
PASS  Explore  data sheet median, $1,000 floor: Madison, WI: site 421000 | key 421000
PASS  Explore  data sheet median, $1,000 floor: Lafayette, IN: site 260000 | key 260000
PASS  Explore  data sheet median, $1,000 floor: Ann Arbor, MI: site 571000 | key 571000
PASS  Explore  data sheet median, $1,000 floor: Athens, GA: site 370000 | key 370000
PASS  Explore  data sheet median, $1,000 floor: Charlottesville, VA: site 615000 | key 615000
PASS  Explore  data sheet median, $1,000 floor: Chapel Hill, NC: site 735000 | key 735000
PASS  Explore  data sheet median, $1,000 floor: Champaign, IL: site 240000 | key 240000
PASS  Explore  data sheet median, $1,000 floor: Iowa City, IA: site 342000 | key 342000
PASS  Explore  data sheet median, $1,000 floor: West Lafayette, IN: site 379900 | key 379900
PASS  Explore  data sheet median, $1,000 floor: State College, PA: site 430000 | key 430000
PASS  Explore  data sheet median, $1,000 floor: Urbana, IL: site 229900 | key 229900
PASS  Explore  data sheet median, $1,000 floor: Davis, CA: site 889000 | key 889000
PASS  Explore  data sheet median, $1,000 floor: Middleton, WI: site 611000 | key 611000
PASS  Explore  data sheet medians found in the sheet: site true | key true
PASS  Explore  methods: valid-price sales with both dates = Q5 rows used: site 28028 | key 28028
PASS  Explore  methods: rows with no sale date: site 6 | key 6
PASS  Explore  methods: blank living areas, all rows: site 376 | key 376
PASS  Explore  methods: blank basement and fireplace, all rows: site [14226,10007,0] | key [14226,10007,0]
PASS  Explore  methods: every listing_id is different: site 35442 | key 35442
PASS  Explore  price rule table: rows removed below the range: site 40 | key 40
PASS  Explore  price rule table: rows removed above the range: site 31 | key 31

Explore key numbers
(a) Champaign, IL; 2025; 3 bedrooms
    sales 347 | median price 232500 | mean price 233790.31700288184 | median days on market 7 (on 269 sales with both dates) | median living area 1453 (on 343 sales with a living area) | median miles to campus 3 | median price per sq ft 156.7743321356038 (on 342 sales with a living area above 0)
(b) University of Michigan; $300,000 to $600,000; garage Yes; basement Unknown
    sales 701 | median price 470000 | mean price 469592.46932952927 | median days on market 6 (on 668 sales with both dates) | median living area 1852 (on 701 sales with a living area) | median miles to campus 2.5 | median price per sq ft 252.82409897794514 (on 701 sales with a living area above 0)
(c) all locations; year built 1990 to 2010; living area 1,500 to 2,500; fireplace No
    sales 698 | median price 335000 | mean price 360969.83810888254 | median days on market 13 (on 615 sales with both dates) | median living area 1784 (on 698 sales with a living area) | median miles to campus 4.9 | median price per sq ft 186.69527174827527 (on 698 sales with a living area above 0)
(d) Davis, CA; 2026
    sales 44 | median price 798000 | mean price 820051.3181818182 | median days on market 9 (on 35 sales with both dates) | median living area 1553 (on 44 sales with a living area) | median miles to campus 1.95 | median price per sq ft 478.9684107067404 (on 44 sales with a living area above 0)
(none) no filters
    sales 35371 | median price 410000 | mean price 500972.18882700516 | median days on market 11 (on 28028 sales with both dates) | median living area 1920 (on 34998 sales with a living area) | median miles to campus 3.4 | median price per sq ft 211.9205298013245 (on 34871 sales with a living area above 0)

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
Explore  673 passed    0 failed
TOTAL  1505 passed    0 failed
```

### Browser test results

**Q1 to Q6 do not change when Explore filters are set.** Before any filter, and after setting fourteen settings (listed below), the answer text of Q1 to Q6 and the chart values of Q1 and Q4 were compared and were identical. Q1 before and after:

> Davis, CA has the highest median sale price, $889,000, across 941 sales. Next are Pittsboro, NC ($876,985.50) and Chapel Hill, NC ($734,000). The lowest median is in Urbana, IL ($229,900).

**Each feature, exercised in one test run at 1280, 768 and 375 pixels, in light and in dark (six runs, all with no console errors):**

- Feature 1: chose Champaign, IL, 2025 and 3 bedrooms; the key numbers read 347 sales, median price $232,500, median days on market 7, which is case (a) of the number check.
- Feature 2: counted 18 city markers; clicked the Davis, CA marker; the place filter changed to Davis, CA and the sales count to 941; the All locations button cleared it.
- Feature 3: dragged the living area slider to 1,500 and 2,500 and the boxes followed; typed 1990 and 2010 in the year built boxes.
- Feature 4: set fireplace to No on top of those ranges; the key numbers read 698 sales and a median of $335,000, which is case (c).
- Feature 5: the address read `?sqft=1500-2500&built=1990-2010&fireplace=no&sort=sales.desc&theme=light` at that point.
- Feature 6: the comparison table followed those filters (Champaign, IL 4 sales, Ann Arbor, MI 33 sales).
- Feature 7: clicked the Sales heading twice; the first row was Gainesville, FL and the heading carried `aria-sort="descending"`.
- Feature 8: page width against window width was 1280 / 1280, 768 / 768 and 375 / 375, in both themes. No element outside a scrolling box reached past the right edge.
- Feature 9: the toggle switched the theme and back; chart text color, map tiles and form controls changed with it.
- Feature 10: the section showed "The last run made 1,505 comparisons and all of them passed: 832 values for Q1 to Q10 against the answer key, and 673 checks of the Explore calculations."

Earlier in the session each feature was also tested on its own as it was built: cases (b) and (d) on the page, typing a minimum above a maximum in a range (the two are swapped), typing a value outside the data's range, keyboard use of the markers and the table headings, and focus staying on a heading after sorting.

**Shareable link.** Fourteen settings were set at 1280 pixels: a map selection (Madison, WI), year 2024, 4 bedrooms, price $250,000 to $900,000, the living area slider (1,800 to 3,200), a typed year built minimum (1960), fireplace Yes and basement Unknown, the comparison pair (Madison, WI and University of Michigan), the table sorted by median price descending, Q7 at 5 bedrooms, the Q8 range $123,456 to $345,678, Q9 at Davis, CA and 2023, Q10 at University of California, Davis with $333,333 and 2 bedrooms, and the light theme. The address became:

```
?city=Madison%2C+WI&year=2024&beds=4&pmin=250000&pmax=900000&sqft=1800-3200&built=1960-&basement=unknown&fireplace=yes&a=Madison%2C+WI&b=University+of+Michigan&sort=medianPrice.desc&q7=5&q8min=123456&q8max=345678&q9city=Davis%2C+CA&q9year=2023&q10campus=University+of+California%2C+Davis&q10budget=333333&q10beds=2&theme=light
```

That address was opened in a fresh page, once at 1280 and once at 375 pixels. A snapshot of 13 things was compared with the original: the summary sentence, the key numbers, the value of every control, the selected map marker, the comparison table, the table's sort and rows, the answers to Q7, Q8, Q9 and Q10, the theme, and the answers to Q1 and Q5. All 13 were identical both times, and the address was unchanged after loading.

**Bad values in the address.** The page was opened with `?city=Nowhere&year=1999&beds=abc&sqft=x-y&built=2050-1800&sort=bogus.asc&garage=maybe&q7=abc&junk=1&theme=purple&pmin=-5&a=Atlantis&fireplace=no`. Only the one good setting was applied (fireplace No, 7,762 sales), the address was tidied to `?fireplace=no`, and there were no console errors. One note: `built=2050-1800` is read as 1800 to 2050, which is the whole range of the data, so it correctly becomes no limit.

**Empty states.** Garage set to Unknown: "No sales match these filters. Every sale in this data says whether it has a garage...", the key numbers show a dash, both charts show a message instead of an empty chart, and all 18 table rows show dashes. A price range of $4,999,990 to $4,999,999: "0 sales match these filters", the same friendly message and reset button. No console errors in either.

**Word counts**, counted in the page from the displayed text: P1 is 232 words and P2 is 246 words. Both are shown under their sections.

**Estimator.** With Champaign, IL selected and the default inputs, `estimator.html` gives $250,589 and a range of $164,942 to $355,081, as before. `git diff 7bb60ef HEAD` shows no change to `site_data/model.json`, `site_data/comps.json` or anything in `data/`.

**Text contrast**, measured in the page from the CSS colors (contrast ratio, where 4.5 is the usual minimum for body text):

| Pair | Light | Dark |
|---|---:|---:|
| Text on page background | 14.43 | 14.91 |
| Text on panel | 15.62 | 13.45 |
| Muted text on page background | 5.47 | 7.27 |
| Muted text on panel | 5.93 | 6.56 |
| Accent on panel | 5.18 | 7.33 |
| Accent on page background | 4.78 | 8.12 |
| Second accent and links on panel | 5.70 | 7.92 |
| Second accent and links on page background | 5.26 | 8.78 |
| "Down" color on panel | 5.46 | 5.90 |

## DECISIONS

- **Median living area uses every sale that reports a living area, including the ones recorded as 0.** Price per square foot uses only sales with a living area above 0, since dividing by zero has no meaning. The page says how many sales each one is based on.
- **A range filter with no limit keeps sales whose value is blank; once narrowed, it leaves them out.** A handle at the end of its track, or a typed value at or beyond the data's own minimum or maximum, counts as no limit. The text under each slider gives the number of blanks.
- **Unknown is its own choice in the home feature filters.** A blank is never counted as No.
- **The map opens with city markers** and has a switch for campus areas. Choosing a place from the list switches the markers to match.
- **The comparison ignores the place filter** and follows all the others, and says so in one line with the filters currently applied. The default pair is Champaign, IL and Ann Arbor, MI.
- **The table has both per-city and per-campus-area rows**, since the second was cheap. Places with no matching sales show a dash and stay at the bottom whichever way a column is sorted.
- **Address names are short words**: `city` or `campus`, `year`, `beds`, `pmin`, `pmax`, `sqft`, `built`, `miles` (ranges written as `1500-2500`), `garage`, `basement`, `fireplace`, `map`, `a`, `b`, `rows`, `sort`, `q7`, `q8min`, `q8max`, `q9city`, `q9year`, `q10campus`, `q10budget`, `q10beds`, `theme`. Places are written by name. Nothing personal is in the address.
- **Theme order of preference:** a theme in the address, then the remembered choice, then the device setting. The theme is written to the address only after the toggle has been used, so a link shared by someone who never touched it lets the receiver's own device decide.
- **The light accent color was darkened slightly** (from `#d9480f` to `#c2410c`) so that accent-colored text reaches 4.5 to 1 on both light backgrounds. This is the only color change; it was made for contrast, not for looks.
- **The number of comparisons shown on the page is read from `site_data/check.json`**, which the check script writes with `--write`. That keeps a typed-in count out of the page. If the file is missing, the page says the result is in the session record instead.
- **P2's one number** (the 832 values compared with the answer key) is read from that same file.
- **The former README was moved, not deleted.** It described only the estimator and contains figures produced by `scripts/build_model.py`. It is now `docs/estimator_notes.md`, unchanged apart from its title and a first paragraph, and the new README links to it.
- **The list of cities in the data sheet's table is written in `js/methods.js` as names.** The page cannot read the sheet, so the names are typed, but every number in that paragraph is computed, and the check script reads the sheet itself and compares all 14 medians.
- **The estimator page follows the theme through `color-scheme`**, with no other restyling, as the directive asked.

## DIRECTION CHANGES

- **Map tiles are from Esri, not CARTO.** The CARTO tile addresses now return images watermarked "API KEY REQUIRED". Esri's gray canvas tiles need no key, come in light and dark, and are credited on the map and in the page.
- **Feature order.** Built in the order 1, 4, 3, 2, 6, 7, 9, 5, 10, Insights, 8, README. Shareable filters came after the features whose settings it records, and the responsive pass came last so it could measure the finished page.
- **Feature 8's commit is small.** Each feature was built to fit a phone as it was made, so the responsive commit only adds the last phone details and records the measurements.

## WRONG OR STALE

- **The directive says 376 sales have no living area. Among valid-price sales, which is what Explore uses, it is 373.** 376 is the count over all rows. The page shows 373 and says "valid-price sales". The check confirms 376 for all rows against the answer key.
- **The directive says three of the data sheet's city medians differ from Q1.** That is right for the 14 cities the sheet lists (Ann Arbor, Chapel Hill and Charlottesville). A fourth city, Carrboro, NC, also differs under the sheet's $1,000 rule, but the sheet does not list it. The page reports the three.
- **The directive's "832/832" is now the answer-key part of a larger check.** The total is 1,505, of which 832 are the original comparisons.
- **CARTO's free map tiles**, which older Leaflet examples use, now need a key.
- **`docs/build_plan.md`** still describes the Part 1 plan, including README work that this session replaced. It was left as a record.

## FILES CHANGED

By commit, oldest first. The range is `dd7d293` to the commit that adds this file; the first parent is `6b5196e`.

| Commit | Message | Files |
|---|---|---|
| `dd7d293` | Add the S5 session directive to the session record | `docs/sessions/S5_directive.md` |
| `ce68b30` | Add the Explore and Insights calculations to js/compute.js and check them | `js/compute.js`, `scripts/check_answers.js` |
| `d63daa1` | Feature 1: filters and key numbers in a new Explore section | `index.html`, `css/style.css`, `js/app.js`, `js/explore.js` |
| `7fb5da1` | Feature 4: home feature filter for garage, basement and fireplace | `index.html`, `js/explore-features.js` |
| `ea6b5d5` | Feature 3: range filters for living area, year built and distance, slider and number boxes in sync | `index.html`, `css/style.css`, `js/explore.js`, `js/explore-ranges.js` |
| `3fc2da2` | Feature 2: map filter with one marker per city or campus area | `index.html`, `css/style.css`, `js/explore-map.js` |
| `08b522e` | Feature 6: side-by-side comparison of any two cities or campus areas | `index.html`, `css/style.css`, `js/explore-compare.js` |
| `325d1b2` | Feature 7: sortable results table, one row per city or per campus area | `index.html`, `css/style.css`, `js/explore-table.js` |
| `f052a32` | Feature 9: light and dark modes with a toggle in the header | `index.html`, `estimator.html`, `css/style.css`, `js/app.js`, `js/theme.js` |
| `0b730a3` | Feature 5: shareable filters, every setting kept in the page address | `index.html`, `css/style.css`, `js/explore.js`, `js/questions.js`, `js/url.js` |
| `75d7d15` | Feature 10: Data and methods section after Q10 | `index.html`, `css/style.css`, `js/app.js`, `js/compute.js`, `js/methods.js`, `scripts/check_answers.js`, `site_data/check.json` |
| `607eff3` | Insights: P1 on the price rule and P2 on working with a coding agent | `index.html`, `js/insights.js` |
| `45417f0` | Feature 8: responsive pass at 1280, 768 and 375 pixels | `css/style.css` |
| `d8824d4` | README rewritten for the whole site; estimator notes moved to docs | `README.md`, `docs/estimator_notes.md`, `DECISIONS.md`, `CLAUDE.md`, `scripts/README.md` |
| (this commit) | Add the S5 session output to the session record | `docs/sessions/S5_output.md`, `docs/sessions/README.md` |

Nothing under `data/` appears in any commit. Nothing was force-pushed or squashed, and there was one push, at the end.

## MISTAKES CAUGHT

- **Map tiles with a watermark.** My first map used CARTO tiles, and the first screenshot showed "API KEY REQUIRED" across every tile. Caught by looking at the screenshot before committing; switched to Esri.
- **A faint rectangle on the map.** A half-step zoom setting left a visible seam between tiles. Caught in a screenshot; the setting was removed.
- **Markers too large on a phone.** Caught in the 375-pixel screenshot; markers are now smaller on a narrow map.
- **Wrong punctuation in the feature note.** A shared list formatter joined three short phrases with semicolons and "and". Caught reading the test output; that note now uses commas.
- **An unused line in the check script**, left from an earlier draft. Removed before the commit.
- **Four cities instead of three.** My first draft of the data sheet paragraph compared all 18 cities under the $1,000 rule and reported four differences, including Carrboro, NC. The directive said three, so I read the sheet: it lists only 14 cities and Carrboro is not one of them. The paragraph now covers the sheet's 14 cities, and the check script reads the sheet's table and compares all 14 medians. This was caught before the commit.
- **Not fully tested: the "Link copied" message.** The test browser does not allow a page to write to the clipboard, so the test only saw the fallback message ("Could not copy automatically. Copy the address from your browser's address bar instead."). The success path uses the standard clipboard call and should work in a normal browser on the live site, but I have not seen it work. It is on Krishan's list to try.
- **No shell slip this session.** Following the rule from S4, this report was written with the file-writing tool, and the check output was inserted by a script that reads it from a file, so no report text passed through the shell.

## NEXT STEPS

- Krishan: try the short list in the final message on the live site, including the Copy link button and one shared link in a private window.
- S6 to S8 are for visual polish (fonts, palette, spacing). Nothing in this session restyled the page beyond what the features needed.
- Possible small follow-ups for review: the page address does not record how far the page is scrolled or which section is open, only the settings; the map does not restore a zoomed or dragged position.
- The assignment is due 2026-12-15. Krishan's own target is 2026-12-06.
