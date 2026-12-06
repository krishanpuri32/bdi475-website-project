# Project instructions

Project: a data website built from the College-town home sales dataset.

Rules:
- Plain HTML, CSS and JavaScript is the default, and libraries loaded with a script tag are fine. A framework that needs a build step, such as React, Vue, Svelte, Astro or Next.js, is allowed if I ask for one. If we switch to one, update .github/workflows/pages.yml so it builds the site and publishes the build output, and update these rules to match. Don't add server-side code unless I ask for it.
- GitHub Pages publishes the site from the repository root. Use relative paths (data/file.csv, not /data/file.csv) and match the exact upper and lower case of file names.
- The data is in data/college_town_home_sales.csv. Read docs/data_description_sheet.md before writing any analysis code, and follow its warnings. Read zipcode, county_fips and parcel_number as text.
- The same data is also in data/ as Excel, SQLite, DuckDB and Parquet files. Never edit any of the five dataset files (data/college_town_home_sales.*). Save any file made from them under a new name, and put the script that makes it in scripts/.
- Never invent or estimate numbers. Compute every number on the site from the data.
- The site's data files live in site_data/ and are made by scripts. scripts/build_site_data.py writes site_data/sales.json, which the main page (index.html) reads. scripts/build_model.py writes site_data/model.json and site_data/comps.json, which the estimator page (estimator.html) reads. Rerun the script rather than editing them.
- Every calculation, for Q1 to Q10, the Explore section, Insights and Data and methods, lives in js/compute.js, which has no page code in it. After changing it or the site data, run `node scripts/check_answers.js --write`, which compares it to docs/answer_key.json and saves the result in site_data/check.json (the main page displays it). Never edit the answer key or check.json to make the check pass.
- The Explore section's filters (js/explore*.js) use valid-price sales and never change Q1 to Q10. Q7 to Q10 keep their own controls. Every setting is kept in the page address by js/url.js; give a new control a short name there. js/theme.js sets light or dark mode on both pages; use the CSS custom properties in css/style.css for every color.
- Rules for every number on the main page (from the assignment, docs/final_project_assignment.md):
  - A valid price is a sale_price from 10,000 to 5,000,000, inclusive. Use only valid prices unless a question says to use all rows (Q2, Q3 and Q9 do).
  - City means city and state together, such as "Champaign, IL" (18 values). Campus area means the university column (11 values).
  - Days on market is contract_date minus list_date in days. Use only rows with both dates. A blank is not zero.
  - Year and month come from sale_date.
  - Use the median unless the question asks for the mean. The median of an even count is the average of the two middle values.
  - Never de-duplicate rows. listing_id is the key.
  - When cities or campus areas tie, report all of them. Test for ties on unrounded values.
  - The estimator's row filters (living area, beds, baths) belong to the estimator only and never apply to Q1 to Q10.
- Design: every color is defined once at the top of css/style.css (navy and gold, light and dark) and used by name; never write a color value anywhere else in the CSS, HTML or JavaScript (favicon.svg is the one exception). Use the type scale (--fs-*) and spacing scale (--sp-*) there for every size and gap. Fonts are DM Serif Display (headings only, never bold) and DM Sans. Q3 and Q4 use green for up and red for down (Krishan's choice); every other answer is in the accent color. Headings, labels and buttons are in sentence case. Both pages share the stylesheet, header and footer. Record any further design round in docs/design_rounds.md.
- Work in small steps.
- After each change, tell me what you changed and how I can check it in my browser, on the live site or in the pull request. I don't install tools, run code or start a local server on my own computer, so don't ask me to.
- Never put passwords, API keys or other secrets in any file.
- .github/workflows/pages.yml publishes the repository's files to GitHub Pages, as they are, each time main is pushed. Only add a build step to it if we move to a framework that needs one.
