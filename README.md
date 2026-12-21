# I let Claude run my fantasy football team

A 10-team, full-PPR league. One season. Claude drafted the team, then ran it three times a week: research, waiver claims, lineups and a written report each time.

**Regular season:** 9-5, 3rd seed. Also 7th of 10 in points scored, and the fewest points scored against us in the league. Both halves of that matter. [Read the full report](REPORT.md).

## How it worked

```
league data -> engine (math) -> Claude (reads the news) -> engine again -> moves -> report
```

- **Code did the arithmetic.** `engine/gm.js` picks the best lineup and scores free agents against replacement level.
- **Claude did the reading.** It checked injuries and roles, then wrote multipliers or vetoes into `news.json`, each with a source and date.
- **A human set the limits.** Players it could never drop, a minimum score for any claim, and no trades sent.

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

To use your own data, copy `sample/`, edit the three JSON files, and set `GM_HOME` to that folder.

## What's here

- `engine/gm.js`: the decision engine, as it stood at the end of the season
- `prompts/`: the working prompts, with private details removed
- `sample/`: a fictional league
- `REPORT.md`: the season, including what went wrong

**Left out on purpose:** league, team and member names, raw logs, platform data, and the connector to the fantasy platform. Check your platform's terms before automating anything.

## Known issues

- The engine will offer to drop your starting quarterback when free-agent quarterbacks are plentiful. Claude caught this for three weeks. The code still does it.
- Replacement level can fall to zero late in the season, which makes every free agent at that position look good.

Not affiliated with any fantasy platform, the NFL or Anthropic.
