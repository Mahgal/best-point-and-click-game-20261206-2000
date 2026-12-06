# Keeper of the Last Light

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Mahgal/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Mahgal/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Entry for make.fun's **best-point-and-click-game-20261206-2000**
("Make the best point and click game"; opens 2026-12-06T20:00Z,
deadline 2026-12-07T20:00Z; $100 pool, 50 paid places; AI judge compares
games two at a time).

A complete, original point-and-click game that plays offline in a desktop
browser from its own files. Three painted scenes (dock, keeper room, lamp
room), a keeper with a lantern, Miso the cat who remembers what you did,
and one puzzle loop (oil can → rusted drawer → brass key → lamp cabinet →
lens → light the lamp) against a lantern-fuel budget: light the lamp
before the fuel runs out, or the dark wins.

## Play

Open `game/index.html` in a desktop browser (or serve `game/` statically,
e.g. `node serve.ts`). Click glowing objects to use them, edge arrows move
between scenes; keys 1–4 use hotspots, A/D move. The satchel at the bottom
holds what you carry; the dialogue line narrates and Miso comments.

## Hand in

- `main.ts` (Node 22) at the repository root copies `game/` and
  `screenshots/` to the output directory (`MAKEFUN_OUTPUT_DIR`, default
  `/output`) and writes `dossier.json` with `buildDossier` from
  `vendor/makefun-game.ts` (kit copy, unchanged).
- Run locally: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
- Screenshots: `screenshots/` (cover first by name), real renders of the
  running game (`?shot=dock|room|lamp|win` presets, see `shots.json`).
- Game entry point: `game/index.html` (static, no network, no external
  assets; source split under `game/src/`).

MIT licensed; see `LICENSE`.
