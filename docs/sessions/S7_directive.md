> **Session pending: S7** (final project, close-out; ten minutes). Written 2026-12-05 by Cowork after the S6 debrief. Earlier directives are in `Claude/archive/` and in the repo under `docs/sessions/`.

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

**Assignment:** Final Project = Website Project Part 2, 140 points, due Tue 2026-12-15 11:59 pm. Everything graded is built and live. HEAD at handoff: `bf94637` (pushed). `node scripts/check_answers.js`: 1,505 passed, 0 failed (Cowork reran it at the debrief). `js/compute.js`, `data/` and `site_data/` are unchanged since S5.

**What happened after the S6 report was written:** Krishan reviewed the live site and asked, in the same Claude Code session, for one change, committed as `bf94637` "Design round 4: Q3 lines back to green for up and red for down". That commit is after `S6_output.md`, so the session record does not mention it yet.

**Guardrails:** as in S6. This session edits documentation only: no change to any `.html`, `.css` or `.js` file, to `data/` or to `site_data/`. Commit on `main`, push at the end. Write files with the file-writing tool.

## ④ S7 DIRECTIVE — close the record

1. Copy this file to `docs/sessions/S7_directive.md` and commit it.
2. `docs/design_rounds.md`: under "Round 4: review changes", add the commit (`bf94637`). The list that follows it is headed "Left for a possible round 4", which now sits inside round 4 and reads wrongly: rename it "Left as it is" and add one line saying these four points were reviewed and accepted.
3. `docs/sessions/README.md`: the S6 row's commit range ends at the commit that adds `S6_output.md`. Add to that row, or in a line under the table, that round 4 (`bf94637`) was made in the same session after Krishan's review, with a link to `../design_rounds.md`. Add the S7 row.
4. Read `README.md` top to bottom once against the live site as it is now (four design rounds, Q3 colors) and fix anything that no longer matches. Do not add figures.
5. Write `docs/sessions/S7_output.md` (short: what changed, the check below, model line first), copy it to the vault as usual, commit, push.

## ⑤ CHECKS BEFORE PUSH

1. `git diff --stat bf94637 HEAD` lists only files under `docs/` and, if item 4 needed it, `README.md`.
2. `node scripts/check_answers.js --quiet`: 1,505 passed.
3. After the push the Actions run is green and the live page still loads.
