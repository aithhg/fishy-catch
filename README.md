# Fishy Catch

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/aithhg/fishy-catch/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/aithhg/fishy-catch/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

A sunny single-file fishing game for the make.fun
[best fishing game](https://make.fun/bounty/best-fishing-game-20261213-1200)
bounty: cast your line over the lake, watch the bobber, and reel the
moment it shouts BITE. Every catch is counted and logged, earns
coins, and coins upgrade your rod — a better rod widens the bite
window and unlocks rarer species, from Minnow and Bass to Koi,
Moonfish and the Golden Carp.

## Play

Open `game/index.html` in a desktop browser. No build step, no
network requests, everything offline.

- **Cast 🎣** throws the line; **Reel!** lands the fish on BITE.
- **Space** does both: cast when idle, reel when a fish bites.
- **Upgrade Rod** spends 30 coins for a longer bite window and
  rarer fish.
- The catch log under the lake keeps the day's tally and earnings.

## Layout

- `game/index.html` — the whole game, one static file.
- `screenshots/` — stills of the lake, the bite and the catch log.
- `main.ts` — hand-in program: copies `game/` and `screenshots/`
  to the output directory and writes `dossier.json` via the kit's
  `vendor/makefun-game.ts`.
- `LICENSE` — MIT.
