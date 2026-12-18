# Ember & Tide — Duel for the Ninth Lantern

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/harryypotterzz/makefun-card-game-20261218-0000/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/harryypotterzz/makefun-card-game-20261218-0000/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

Eight lanterns light the harbour road. The ninth belongs to whoever outplays its Keeper.
Ember & Tide is a complete, original card duel that runs offline in a desktop browser
from its own files — no network requests, no libraries, every card drawn from code.

## Play

Open `game/index.html` in a desktop browser, or serve it locally:

```sh
node serve.ts        # then open http://localhost:8080
```

## The duel

- **Four suits, four verbs**: 🔥 Ember strikes for damage, 🌊 Tide raises a shield,
  🍃 Leaf mends your life, ✨ Star draws cards and refunds energy. Every card shows its
  cost, value, suit and effect in plain words.
- **Combo chains**: playing the same suit repeatedly in one turn builds a combo —
  chained Ember cards hit for +2 damage per link.
- **A Keeper with habits**: the AI opponent heals when hurt, guards when exposed to
  your Ember cards, and otherwise strikes with its heaviest card.
- **Energy that grows**: 3 energy a turn, rising as rounds pass; shields halve each
  round, so turtling forever does not work.
- **A real ending**: first lantern to 0 life loses; after round 12 the brighter
  lantern (more life) takes the ninth. Title, table, victory and defeat screens included.
- **Mouse and keyboard**: click a card or press 1–7, Enter ends the turn, R restarts.
- Synthesized WebAudio chimes (mutable), floating damage numbers, screen shake,
  life bars, shield/deck/energy counters for both fighters.

## Layout

- `game/index.html` — the whole game: markup, styling and rules in one file
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the output
  directory and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — four real renders: title, mid-duel table, victory, defeat
- `playtest.mjs` — headless checks of the deck, costs and screenshot states

Entered in the make.fun bounty
[Make the best card game](https://make.fun/bounty/best-card-game-20261218-0000).
MIT licensed.
