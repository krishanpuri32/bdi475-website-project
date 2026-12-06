# Session record

This folder is the record of the coding-agent sessions behind this site, for anyone who wants to see how it was built.

The work is run in two steps that repeat. A planning and review session in Claude (the Cowork app) writes a directive: what to build next, the rules to follow and the checks to pass. Claude Code, running locally on the student's computer, carries the directive out in this repository and writes an output report: what it ran, what it decided and why, what it got wrong and fixed, and every check result. The next directive is written after a review of that report.

Each directive is copied here unchanged at the start of its session, and each output report is written here at the end, so the files below are the sessions as they happened. Sessions S1 to S3 built Part 1 of the project (the price estimator) before this folder existed; their work is in the commit history up to `7bb60ef` and is summarised in `DECISIONS.md`.

| Session | Date | Model | Scope | Directive | Output | Commits |
|---|---|---|---|---|---|---|
| S4 | 2026-12-05 | Claude Fable 5.2 (`claude-fable-5-2`), in Claude Code, local | Site data file, new main page, Q1 to Q10 with charts, number check against a pandas answer key | [S4_directive.md](S4_directive.md) | [S4_output.md](S4_output.md) | `d0485b6` to the commit that adds `S4_output.md` (first parent `7bb60ef`) |
| S5 | 2026-12-05 | Claude Fable 5.2 (`claude-fable-5-2`), in Claude Code, local | Explore section with the ten required features, Insights, Data and methods, new README, extended number check | [S5_directive.md](S5_directive.md) | [S5_output.md](S5_output.md) | `dd7d293` to the commit that adds `S5_output.md` (first parent `6b5196e`) |
| S6 | 2026-12-05 | Claude Fable 5.2 (`claude-fable-5-2`), in Claude Code, local | Three design rounds: typography and color; layout, spacing and controls; chart finish and finishing touches | [S6_directive.md](S6_directive.md) | [S6_output.md](S6_output.md) | `94718e4` to the commit that adds `S6_output.md` (first parent `ee1fba0`) |
| S7 | 2026-12-05 | Claude Fable 5.2 (`claude-fable-5-2`), in Claude Code, local | Closing the record: round 4 added to the design record and this index, README checked against the live site. Documentation only | [S7_directive.md](S7_directive.md) | [S7_output.md](S7_output.md) | `0e0496c` to the commit that adds `S7_output.md` (first parent `bf94637`) |

Design round 4 (`bf94637`, Q3's lines back to green for up and red for down) was made in the S6 session after its output report was written, when Krishan had reviewed the live site. It is therefore not in `S6_output.md`; it is described in [`../design_rounds.md`](../design_rounds.md), which covers all four design rounds for visitors.
