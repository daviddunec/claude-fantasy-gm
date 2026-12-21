# I let Claude run my fantasy football team

A 10-team, full-PPR league. One season. Claude drafted the team, then ran it three times a week: research, waiver claims, lineups and a written report each time.

**Regular season:** 9-5, 3rd seed. Also 7th of 10 in points scored, and the fewest points scored against us in the league. Both halves of that matter. [Read the full report](REPORT.md).

## How it worked

```
league data -> engine (math) -> Claude (reads the news) -> engine again -> moves -> report
```

- **Code did the arithmetic.** `engine/gm.js` picks the best lineup and scores free agents against replacement level.
- **Claude did the reading.** It checked injuries and roles, then wrote multipliers or vetoes into `news.json`, each with a source and date.
- **A human set the limits.** A do-not-drop list, a minimum score for claims, a smaller one for defense and kicker swaps, and no trades sent. The engine enforced the list, but two injured players on it were still dropped outside the engine.

| When | Job |
|---|---|
| Tuesday night | File waiver claims |
| Thursday morning | Set the lineup, fill holes |
| Sunday, late morning | Check inactives before kickoff |

## Try it

Needs Node 18 or later. The sample league is fictional.

```bash
npm run lineup
```

```bash
npm run waivers
```

```bash
npm test
```

To use your own data, copy `sample/`, edit the three JSON files, and set `GM_HOME` to that folder:

```bash
GM_HOME=./my-league npm run waivers
```

## What's here

- `engine/gm.js`: the decision engine, as it stood at the end of the season
- `prompts/`: the working prompts, with private details removed
- `sample/`: a fictional league
- `REPORT.md`: the season, including what went wrong

**Left out on purpose:** league, team and member names, raw logs, raw platform data, and the connector to the fantasy platform. Check your platform's terms before automating anything.

## Known issues

- If you roster two quarterbacks and good ones are free agents, the engine may offer to drop your starter. Claude filed one such claim in Week 12 (it failed), then refused the same kind of drop in Weeks 13 to 15. The code still does it.
- Replacement level falls to zero when too few free agents at a position have a projection. Every free agent there then looks good. If you use your own data, list at least five running backs and five receivers.
- The watch list overrates kickers and defenses, because they have no replacement level. Claims aren't affected.

Not affiliated with any fantasy platform, the NFL or Anthropic.
