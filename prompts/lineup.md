# Prompt: lineup

> Published from the season's working prompt. Private details and the platform's name were removed, and some file names and wording were changed to match. `fetch`, `smoke`, `--apply`, and the `pending` and `others` data came from a private connector that is not in this repo. Here, run `node engine/gm.js lineup` or `waivers`.

ROUTINE: GM Lineup — Thursday morning, before the Thursday-night lock.

1. SETUP as in the common instructions (fetch; stop on auth failure).
2. `node gm.js lineup` (no apply) and `waivers` (no apply). Read both plan files.
3. NEWS PASS over every starter, every bench player within 3 projected points of a starter, every non-ACTIVE player, and any FREEAGENT add the engine proposes (Wednesday's wave has cleared, so FREEAGENT adds execute instantly — a hole opened by an injury can be filled today).
4. Write news.json; re-run `lineup` and `waivers`.
5. `node gm.js lineup --apply`. If the waiver plan proposes a FREEAGENT add that clears the margin after news, `node gm.js waivers --apply` as well, then `lineup --apply` again so the new player is slotted. `fetch` and confirm.
6. TRADES (propose only — never send): from state.json's "others" (every team's roster with rest-of-season projections and injury tags), find 3–5 offers where a rival has a structural weakness — a bye-week crunch at a position, an injured starter with no cover, three good players at one position and none at another — and we have surplus. Offer surplus for undervalued upside; state the projected rest-of-season point swing for both sides. These go in the report only.
7. REPORT + commit + email, kind = lineup. Subject example: "[GM] Week 3 — lineup set, projected 121.7; 4 trade ideas".
