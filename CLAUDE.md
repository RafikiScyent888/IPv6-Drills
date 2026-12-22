# IPv6 & EUI-64 Drills — project context

Read with `/root/.claude/CLAUDE.md`, which sets the rules and wins over this file: push to GitHub after each verified change,
AAA contrast on painted pixels, the royal palette, the program footer, Easier reading everywhere.

## What this is

Sixteen drills on IPv6 addressing and EUI-64 conversion for A+ Core 1 and Network+ students; every problem is built fresh from random numbers. One page, `index.html`. GitHub Pages serves `main`.

## The accreditation pass (14 December 2026)

The owner asked what was next for accreditation and said yes to the program footer on every site. Every page was measured as it
opens (desk and phone), after every press, with every control reached by Tab and hovered, on a device set to dark, with each theme saved, and
for footers, covers, overlap, width and outside fetches. Before: 0 of 103 runs under the floor in every state (as it opens, on a dark device, with each theme saved), none after presses or with focus and hover; covers, overlap, width and outside fetches clear. Only the program footer was missing; after: 0 of 111 in every state.
- **The program footer** at the end of the page, under the page's own line ("Study aid for CompTIA A+ Core 1 and Network+ students"), whose short disclaimer is the
  program footer's now.

## The page opens at its top on a phone (22 December 2026)

The owner: "Do the small fixes" (found in the 14 December pass, listed then, not fixed). Drawing a problem focused its answer box,
and the first problem is drawn as the page opens; on a phone the box is below the title and the drill list, so the browser scrolled
to it and the page opened part way down. The box now takes the focus only when the student asked for a problem (Next, Skip, a drill
picked), never as the page opens (`opening` in the page's script). `verify/phone-open.mjs` (in all.sh, both directions): phone and
desk, the page still at its top a second after it opens with the title on screen and nothing focused; after Skip, and after picking
each drill in the list, the answer box (where the problem has one) has the focus. `--calibrate` plants the old focus on the first
draw and no focus at all.

## Checks: `verify/` (need Playwright and Chromium; not needed to run the site)

`bash verify/all.sh` runs the program's tools on every page (see CySA-Sims' and Network-Sims' CLAUDE.md for how each works and was
calibrated).
