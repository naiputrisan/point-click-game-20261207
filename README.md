# Miso and the Midnight Lighthouse

![make.fun competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)
![make.fun rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/naiputrisan/point-click-game-20261207/rank.svg)
![make.fun reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/naiputrisan/point-click-game-20261207/reward.svg)

A point and click adventure built for the make.fun bounty
[Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

## The story

Midnight. A storm is rolling in, the great lamp of the lighthouse is dark,
and Miso — the lighthouse cat — has vanished. You are Mira, the keeper's
apprentice. Explore the cottage, the garden path, the harbour dock and the
lamp room; find Miso; and light the lamp before the storm arrives.

## How to play

- Click a glowing hotspot and Mira walks over to look, take or talk.
- Click an object in the inventory strip to hold it, then click a hotspot
  to use it there. Click a held object in the strip to combine it (try the
  tin opener on the sardine tin).
- Keys 1–4 hop between scenes you can reach; H repeats the hint.

## The puzzle chain

Read the keeper's letter → take the brass key, the lens cloth and the tin
opener → fetch the sardines from the cupboard and open the tin → lure Miso
out of the garden bush → find Bram's pearl shell on the path and trade it
for lamp oil at the dock → borrow matches from the harbour crate → unlock
the lighthouse, oil the lamp, wipe its lens, and strike the match.

## Run it

```sh
node serve.ts            # serves game/ at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the hand-in
```

The game is plain static files under `game/` — no build step, no network,
no libraries: every scene is painted with canvas paths at run time.
Screenshots in `screenshots/` are real renders of the game taken by its
maker (see `shots.json` for the states they show). Licensed MIT.
