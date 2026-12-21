# Season report

Written December 21, 2026, during the Week 15 semifinal. Opponents are unnamed. NFL players are named because their games are public.

## The short version

- Claude drafted from the 9th slot and ran the team all season. The owner overrode some lineups.
- **9-5, 3rd seed.** We led the semifinal 160.9 to 125.5 with only our own defense left to play.
- **7th of 10 in points.** We also faced the fewest points of any team. Against every team every week, we would have gone 69-57, about a 7.7-win pace. Some of the 9 wins were luck.
- Lineups captured **90%** of the points a perfect-hindsight lineup would have scored.
- The team scored **1,685 points against 1,728 projected**. Nothing here shows Claude beating the projections it was given.

## Results

| Week | Result | Us | Opponent | Our score's rank that week |
|---|---|---|---|---|
| 1 | L | 79.3 | 167.5 | 10 |
| 2 | W | 118.9 | 93.4 | 6 |
| 3 | W | 149.9 | 114.6 | 3 |
| 4 | L | 102.8 | 117.3 | 8 |
| 5 | W | 127.4 | 115.8 | 7 |
| 6 | W | 108.9 | 105.3 | 5 |
| 7 | L | 118.8 | 137.7 | 4 |
| 8 | W | 154.2 | 55.9 | 1 |
| 9 | W | 111.2 | 94.8 | 6 |
| 10 | W | 147.9 | 112.5 | 1 |
| 11 | W | 133.9 | 94.5 | 1 |
| 12 | L | 101.8 | 111.4 | 8 |
| 13 | W | 110.7 | 41.5 | 5 |
| 14 | L | 119.9 | 137.3 | 6 |

## The draft

In order: Christian McCaffrey, De'Von Achane, Rashee Rice, Garrett Wilson, Jadarian Price, Tee Higgins, DJ Moore, Jonathon Brooks, Matthew Stafford, George Kittle, Broncos D/ST, Cameron Dicker, Baker Mayfield, KC Concepcion, Tyler Allgeier, Jordan James.

Eight of the 16 were still on the roster in Week 15. All eight were on the owner's do-not-drop list, so the engine wasn't allowed to cut them. The other two on that list, Achane and Price, were dropped outside the engine after ACL injuries.

## Five decisions worth reading

**1. Claude overruled its own engine (good).** In Weeks 13, 14 and 15 the engine wanted to drop starting quarterback Bryce Young for a backup running back. Claude refused each time. Young scored 20.2, 28.2 and 30.5. The catch: in Week 12 Claude filed that same kind of drop itself. Another team had waiver priority, so it failed.

**2. The override (human error).** On Sunday of Week 6, Claude started Germie Bernard and wrote that if DJ Moore started and was then scratched, the slot "would be a zero." About an hour later the lineup was changed by hand to start Moore. He didn't play. Bernard scored 25.7 on the bench. We won by 3.6.

**3. The save (good, but we lost).** In Week 12, Tee Higgins was ruled out at 11:32 AM on Sunday. By 11:36 a replacement had been signed and started. He scored 7.9.

**4. The right process, the wrong player (bad).** In Week 7 Claude benched Tony Pollard over a 1.27-point projected edge. Pollard scored 36.5 and the player who started scored 19.4. We lost by 18.9, so it didn't decide the game.

**5. Fixing itself (good, and a warning).** Claude found and fixed four bugs in its own engine during unattended runs. In one, every veto made the next bad player look better. The fixes were sensible, but three went in under routine commit messages, with no sign that anyone reviewed them first.

## The overrides

Twice, a lineup Claude had set was overridden and the change was still in place at kickoff:

| Week | Change | Effect | Game |
|---|---|---|---|
| 6 | Moore in for Bernard | -25.7 | Won by 3.6 |
| 8 | Allen and Rice in, Dowdle and Moore out | +13.4 | Won by 98.3 |

Net effect: **-12.3 points**. The one that helped came in a 98-point win. Claude reversed two others before kickoff: Rice for Bernard earlier in Week 6, and Allen for Price in Week 9. Other unlogged changes, such as putting players back in after a bye, aren't counted here.

## Every pickup

32 logged attempts and 26 completed: 15 of 21 waiver claims and all 11 free-agent adds. Two more claims never reached the log: a duplicate for Pollard, and one canceled the same day.

| Week | Route | In | Out | Claude's reason | Went through? |
|---|---|---|---|---|---|
| 1 | free agent | Justice Hill (RB) | Jordan James | Healthy Ravens RB2; dropped back had fallen to third string | Yes |
| 1 | free agent | Jaguars D/ST (DST) | Broncos D/ST | D/ST matchup stream | Yes |
| 2 | waiver | Braelon Allen (RB) | Tyler Allgeier | Higher value over replacement; healthy Jets RB2 | Yes |
| 2 | waiver | Buccaneers D/ST (DST) | Jaguars D/ST | D/ST matchup stream | Yes |
| 2 | free agent | Tyjae Spears (RB) | Baker Mayfield | RB scarcer than QB on the wire; left one QB | Yes |
| 4 | waiver | Tony Pollard (RB) | Justice Hill | Top available RB by rest-of-season value, after Achane tore his ACL | Yes |
| 5 | waiver | Wan'Dale Robinson (WR) | none (open slot) | Open slot; second on his team in targets | Yes |
| 5 | waiver | Keaton Mitchell (RB) | none (open slot) | Open slot; RB depth | Yes |
| 5 | waiver | Tre Tucker (WR) | Tyjae Spears | Target share up after a teammate went on IR | Yes, dropped next day |
| 5 | waiver | Jets D/ST (DST) | Buccaneers D/ST | D/ST matchup stream | Yes |
| 5 | free agent | Malik Washington (WR) | Tre Tucker | Miami's top target at the time | Yes |
| 6 | waiver | Bryce Young (QB) | KC Concepcion | Dropped elsewhere in his bye; injury cover for Stafford | Yes |
| 6 | waiver | Spencer Shrader (K) | Cameron Dicker | K stream | **No, claim lost** |
| 6 | free agent | Germie Bernard (WR) | Wan'Dale Robinson | About 92% of snaps, team-high 9 targets | Yes |
| 6 | free agent | Matt Gay (K) | Cameron Dicker | K stream | Yes |
| 7 | free agent | DeMario Douglas (WR) | Keaton Mitchell | Led his team in receiving; teammates hurt | Yes |
| 8 | waiver | T.J. Hockenson (TE) | DeMario Douglas | Kittle on bye, no other TE | Yes |
| 8 | waiver | Rams D/ST (DST) | Jets D/ST | D/ST matchup stream | **No, claim lost** |
| 8 | free agent | Rico Dowdle (RB) | Malik Washington | McCaffrey on bye, Allen doubtful for workload | Yes |
| 9 | waiver | Texans D/ST (DST) | Jets D/ST | D/ST matchup stream | Yes |
| 10 | waiver | Tyler Bass (K) | Matt Gay | K stream | Yes |
| 11 | waiver | Jordan Mason (RB) | Germie Bernard | Led his team with 16 carries in Week 10 | Yes |
| 11 | waiver | Bo Nix (QB) | Braelon Allen | Projected 3.4 above Young that week | **No, claim lost** |
| 11 | free agent | Dylan Sampson (RB) | Braelon Allen | Passing-down back, out-snapping the starter | Yes |
| 12 | waiver | Jacory Croskey-Merritt (RB) | Bryce Young | Back from IR with lead-back carries | **No, claim lost** |
| 12 | free agent | Caleb Douglas (WR) | T.J. Hockenson | Higgins inactive; WR slot projected 0 | Yes |
| 13 | waiver | Samaje Perine (RB) | Caleb Douglas | RB value over the bottom roster spot | Yes |
| 14 | waiver | Justice Hill (RB) | Rico Dowdle | Double-digit PPR in 3 of last 4 games | Yes |
| 14 | waiver | Bears D/ST (DST) | Texans D/ST | D/ST matchup stream | **No, claim lost** |
| 15 | waiver | 49ers D/ST (DST) | Texans D/ST | D/ST matchup stream | **No, claim lost** |
| 15 | waiver | Spencer Shrader (K) | Tyler Bass | K stream | Yes |
| 15 | free agent | Chiefs D/ST (DST) | Texans D/ST | D/ST matchup stream | Yes |

## The research

By my count, the runs recorded 155 player news checks from 45 websites. They led to 21 vetoed pickups and changed the engine's best lineup in 9 of 42 runs. Two in-season runs aren't in these counts. Claude also kept rejecting old injury stories that search returned as if they were new.

## What broke

- **Missed runs.** Three of 45 weekly reports don't exist. One run hit a usage limit. The other two are unexplained.
- **A crash halfway through.** The first live test changed the lineup, then crashed before changing it back. After that, the engine logged every move it made before sending it.
- **Permission blocks.** Safety checks refused moves in Weeks 4 and 13 and left them for a person.
- **Unlogged moves.** Some moves, including dropping Achane and Price after ACL injuries, are missing from the engine's log. The owner says Claude made them.
- **A bug that good judgment hid.** Claude kept refusing the quarterback drop, so the code behind it was never fixed.

## How autonomous was it?

Claude did the drafting, research, claims, lineups and reports. The owner set the rules, supplied access, approved a model change and overrode some lineups. No trades were made.

## What it taught us

1. **Let code calculate and let the model read.** Claude added the most where the data feed was out of date or missing context.
2. **Judgment can hide bugs.** If the model keeps correcting the same output, fix the code.
3. **Silence isn't success.** A failed run looks like a quiet one unless something checks.
4. **Decide who has the last word.** Claude and the owner undid each other's changes because nothing recorded why they were made.
5. **Judge the process and the result separately.** One season in one league can't separate skill from luck.

## Limits

This wasn't a controlled experiment. The projections came from the platform, the model changed twice during the season, and there was no human-run version of the same team to compare against.
