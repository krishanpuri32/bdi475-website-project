# Design rounds

The site was first built to work (sessions S4 and S5), with only the styling its features needed. It was then improved in three design rounds, each its own commit, and a fourth round made one change after Krishan reviewed the live site. Before each round the page was screenshotted at 1280, 768 and 375 pixels wide in light and dark mode, and the weakest things were written down and fixed. No number, answer or calculation changed in any round: the number check and a word-for-word comparison of the ten written answers were rerun after each one.

The fonts and the navy and gold palette were chosen by Krishan. Everything else follows a common web convention; the README lists each one with its source under "Design choices and why".

## Round 1: typography and color

- **Date:** 2026-12-05
- **Commit:** `3df7a7b`, "Design round 1: typography and color"

**What was weak before.** The whole page was in the device's system font, so the page title, the question headings, chart titles and notes differed only a little in size and all looked alike. Lines of text ran as wide as the panel. The colors were an orange and a teal chosen in passing, and the question number sat in a dark pill that drew more attention than the question.

**What changed.**

- DM Serif Display for the page title and the section and question headings; DM Sans for text, controls, tables, the map and the labels inside charts. Charts wait for the font before their first drawing, so no chart is drawn in a fallback font.
- A type scale of seven named sizes, from the 44-pixel page title down to 13-pixel labels. Running text is held to about 68 characters a line. Numbers in tables and key figures use tabular numerals so they line up.
- The palette is written once, as named custom properties, in a light and a dark version: page, surface, text, muted text, border, control outline, gridline, quiet mark, accent (gold, the answer), second accent (navy, also links), increase, decrease and focus ring. Nothing else in the CSS or JavaScript holds a color value.
- Two of Krishan's starting grays were darkened to meet contrast: the quiet chart mark and the control outline now reach 3 to 1 against the surface. Every text pair measures at least 4.73 to 1 in light mode and 6.81 to 1 in dark mode.
- The question number became a small gold label above the question.
- Q3 used green and red lines for cities moving up and down. It now draws every city that moves in the accent color, like every other answer, and the label says which way and how far.

**Left for the next round.** Spacing was still set gap by gap. The Explore filters were one flat grid of eleven controls. The header was a row of fourteen links. Selects, radio buttons and the "Table of values" line were still browser defaults.

## Round 2: layout, spacing and controls

- **Date:** 2026-12-05
- **Commit:** `7cab4e5`, "Design round 2: layout, spacing and controls"

**What was weak before.** Gaps were a mix of unrelated values. On a desktop the filters sat above the results, so changing a filter meant scrolling up and back down. On a phone the filter block was one very long undivided column. The header wrapped onto three lines on a phone, and nothing showed which section was being read.

**What changed.**

- One spacing scale in steps of 8 pixels (with a 4-pixel step inside small parts) sets every gap.
- Explore is two parts. A filter panel groups the controls under "Place and time", "Price and size" and "Home features", and on a desktop it stays beside the results as they scroll. The results column has a block each for key numbers, map, prices, comparison and table. On a tablet the filter groups sit side by side; on a phone everything is one column and the filter box can be closed. A small badge says how many filters are set.
- Key numbers are one row of figures with a label above and a caption below, not five boxes.
- The header sticks to the top and marks the current section. Q1 to Q10 fold into one "Questions" menu that names each question. On a phone only the row of links stays in view, and it slides sideways.
- Controls share one look: 40 pixels tall (44 on a phone), the same outline, corner and font. Selects have their own arrow. Garage, basement and fireplace changed from four select lists to four-way segmented buttons that show the count for each choice; underneath they are radio buttons, so the arrow keys still work. The city or campus switches are segmented in the same way. Buttons come in a primary and a quiet form.
- Every control, link, map marker and table heading has a hover state and the same two-pixel focus ring. Selected and pressed states are filled, so they differ from hover. Disabled buttons are faded and show a "not allowed" pointer.
- Tables have quieter row lines, a marked answer row, and a line under them ("Scroll sideways to see every column") that appears only when the table is cut off.

**Left for the next round.** Chart tooltips still looked like the chart library's defaults. Q2 drew every city's points in navy, which competed with the answer. The loading message was bare text, the tab had no icon, the footer was one line, and the estimator page still had its own plain style.

## Round 3: chart finish and finishing touches

- **Date:** 2026-12-05
- **Commit:** `ee6c48e`, "Design round 3: chart finish and finishing touches"

**What was weak before.** See the list above. Also, long question headings broke into three lines in a wide panel, and the page jumped when the data arrived because the introduction had no text until then.

**What changed.**

- Chart tooltips match the site's panels in both themes: same font, surface, border, rounded corner and a soft shadow. Legends and pointer lines take their colors from the palette.
- Q2 keeps every city's two points gray and puts only the answer's points and line in gold.
- The map's tooltips, zoom buttons and marker hover follow the same style.
- Loading shows a line of text with a turning ring above a quiet outline of the first section, and the introduction reserves room for its text, so the page keeps its shape. A load failure and the no-matches message are styled boxes with a clear next step.
- Both pages have a real title in the tab and an icon (a small house in the palette's navy and gold).
- The footer carries the dataset citation and links to Data and methods, the repository and the top of the page.
- The estimator page uses the shared stylesheet, header and footer. Its script and its numbers were not touched: the Champaign defaults still give $250,589 and $164,942 to $355,081.
- Wording: the two page titles changed to the site name followed by a sentence-case description. Headings, labels, buttons and chart titles were already in sentence case; the site's name, College-Town Home Sales, is the one title-case item.
- Animation and smooth scrolling are switched off for readers whose device asks for reduced motion. Printing leaves out the header, filters and buttons.

## Round 4: review changes

- **Date:** 2026-12-05
- **Commit:** `bf94637`, "Design round 4: Q3 lines back to green for up and red for down"

After looking at the live site, Krishan asked for one change: Q3's lines go back to green for a city that moves up and red for one that moves down, as they were before round 1. The label on each line still says the direction and distance in words, so the color is not the only signal.

**Left as it is.** These four points were noted at the end of round 3. Krishan reviewed them with the live site and accepted them as they are.

- The results table needs sideways scrolling inside its box at every width, because it has eight columns in a column about 780 pixels wide.
- On a phone the theme toggle scrolls away with the site title; only the links stay at the top.
- The filter panel on a short desktop window scrolls inside itself.
- The labels inside charts cannot use tabular numerals, because the chart library draws on a canvas.
