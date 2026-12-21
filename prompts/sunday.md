# Prompt: sunday

> Published from the season's working prompt. Private details and the platform's name were removed, and some file names and wording were changed to match. `fetch`, `smoke`, `--apply`, and the `pending` and `others` data came from a private connector that is not in this repo. Here, run `node engine/gm.js lineup` or `waivers`.

ROUTINE: GM Sunday — late-morning inactives sweep before the 1 PM locks.

1. SETUP as in the common instructions (fetch; stop on auth failure).
2. `node gm.js lineup` (no apply). Identify every starter and every bench alternative playing in a game that has not locked ("locked": false).
3. NEWS PASS focused on ONE question per player: is he active today? Sources: the official inactives lists (posted ~90 minutes before each kickoff), NFL.com/league injury reports, team accounts. Late scratches and "game-time decision" tags are the findings. Thursday/Saturday players are already locked and cannot be moved.
4. Write news.json (week_factor 0 for anyone inactive). Re-run `lineup`.
5. If the plan has moves: `node gm.js lineup --apply`, then `fetch` and confirm. If a starter is out and no bench player covers the slot, run `waivers` — a FREEAGENT add whose weekly projection beats the empty slot clears the need term; apply it and re-slot.
6. REPORT + commit + email, kind = sunday. If nothing changed, the email is three lines: "no inactives affected the lineup; projected X; starters unchanged."
