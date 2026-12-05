# Scripts

Run each from the repository root. The Python scripts use the Python in `.venv`; the number check uses Node.

| Script | What it does |
|---|---|
| `build_site_data.py` | Reads the CSV and writes `site_data/sales.json`, the data file the main page reads: every row, the columns the site uses, no filtering. Standard library only. Prints a report. |
| `check_answers.js` | Number check. Runs the site's calculations (`js/compute.js`) over `site_data/sales.json` and compares every value with `docs/answer_key.json`, then checks the Explore calculations against the answer key, the data sheet and each other: `node scripts/check_answers.js`. Add `--write` to save the result in `site_data/check.json`, which the main page displays, `--quiet` to print only the totals, and `--explore-report` to print the key numbers for a few example filters. |
| `answer_key.py` | Computes the reference answers for Q1 to Q10 with pandas, separately from the site's JavaScript, and writes `docs/answer_key.json`. |
| `build_model.py` | Filters the CSV, fits the price model and writes `site_data/model.json` and `site_data/comps.json`, which the estimator page reads. Prints a report. |
| `data_checks.py` | Prints the extra checks behind figures in `DECISIONS.md`. Writes nothing new. |
| `second_source_check.sql` | Recomputes three headline numbers from the SQLite file with SQL only: `sqlite3 "file:data/college_town_home_sales.sqlite?mode=ro" < scripts/second_source_check.sql` |

The site reads only the files in `site_data/`. GitHub Pages publishes them as committed, so after changing a build script, rerun it and commit its output. After changing `build_site_data.py` or `js/compute.js`, also run the number check with `--write` and commit `site_data/check.json`.
