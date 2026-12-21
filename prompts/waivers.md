# Prompt: waivers

> Published from the season's working prompt. Private details and the platform's name were removed, and some file names and wording were changed to match. `fetch`, `smoke`, `--apply`, and the `pending` and `others` data came from a private connector that is not in this repo. Here, run `node engine/gm.js lineup` or `waivers`.

ROUTINE: GM Waivers — Tuesday night, ahead of the Wednesday 11 AM waiver wave.

1. SETUP as in the common instructions (fetch; stop on auth failure).
2. `node gm.js waivers` (no apply) — read waiver_plan.json: proposed CLAIMs, STREAMs, the watch list, the droppables.
3. NEWS PASS over the proposed adds and drops, my non-ACTIVE players, and the watch list. Also look at players just dropped by other teams (status WAIVERS in state.json's "fa" list) — those are the week's real prizes and are only claimable through waivers.
4. Write news.json. Re-run `waivers`. Apply your judgment to the engine's list: veto an add by setting avoid: true (with the reason and source) if the player is hurt, benched, or a one-week mirage; keep an add the engine likes if the source confirms the role. You may NOT add a claim the engine does not score above claim_margin.
5. `node gm.js waivers --apply`. Then `fetch` and confirm: WAIVER claims appear in "pending"; FREEAGENT adds appear on the roster.
6. Also run `node gm.js lineup` (no apply) and include the provisional lineup in the report — the Thursday run finalizes it.
7. REPORT + commit + email, kind = waivers. Subject example: "[GM] Week 3 — waivers: 2 claims filed (Hill for James; Jaguars D/ST stream)".
