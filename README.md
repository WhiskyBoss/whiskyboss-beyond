# WhiskyBoss Beyond — Site #1004

**Ten worlds, one soul.** WhiskyBoss Beyond fuses ten unique worlds into a
single static site. Every world reads and writes one shared soul — profile,
256-byte DNA, vocabulary, tastes, visit rhythms and a memory ledger —
persisted locally in the browser (`localStorage`, prefix `wb:`). Zero
external dependencies; nothing is uploaded anywhere.

Fingerprint: `WHISKYBOSS-BEYOND-1004-4AB7A3B66C1B9BBB`

## The ten worlds

| # | World | 中文 | What it is |
|---|-------|------|------------|
| 1 | The Mirror | 鏡像分身 | A digital twin that learns your vocabulary, rhythms and choices, then answers back. |
| 2 | Living Site | 活體網站 | The website as organism: it grows, seasons, prunes itself and reacts to tending. |
| 3 | First Contact | 第一次接觸 | Decode an alien language from glyphs, tones and patience. |
| 4 | Non-Euclidean World | 非歐幾何世界 | Corridors longer inside than out; rooms with five corners. |
| 5 | 4D Explorer | 四維探索者 | Rotate tesseracts, slice hyperspheres, walk ana-ward. |
| 6 | Synesthesia | 聯覺樂器 | Paint with sound, taste with colour; senses trespassing on each other. |
| 7 | Forgetting Machine | 遺忘機器 | A gentle machine for letting memories dissolve with mercy. |
| 8 | Digital Archaeology | 數位考古 | Excavate dead links, forum ruins and backup tombs. |
| 9 | Ocean of Data | 資料海洋 | 1,003 sites as islands in a navigable sea of currents and lighthouses. |
| 10 | Prophecy Engine | 預言引擎 | Branching futures priced in probability; an honest oracle. |

Open a world from its hub card or by hash route, e.g. `#/world/mirror`.
Leaving a world calls its `destroy` function and returns to the hub.

## The hub (core)

The core team owns `index.html`, `css/core*.css`, `js/core*.js`, this README,
`LICENSE`, and `tests/test-core.js`. `index.html` loads only
`css/core.css` and `js/core.js`; world scripts are appended by the
coordinator at the `<!-- WORLDS -->` marker, and core catalogues self-load
from `js/core-data-*.js` (skipping any already wired in, degrading
gracefully if a catalogue fails).

Hub sections, all driven by genuinely consumed catalogues:

- **Hero + world grid** — live registry merged with the ten-world catalogue;
  unloaded worlds show as pending rather than disappearing.
- **Soul dashboard** — profile/name, level & title, DNA strand visualisation
  with per-byte gene inspection, expressed-gene decoding, vocabulary chips,
  taste bars, 24-hour rhythm histogram, searchable memory ledger,
  export/import/reset, and a lexicon text analyser that learns vocabulary,
  seasons tastes and mutates DNA.
- **Beyond Codex** — 7,000 fictional lore entries; search, world/category
  filters, sorting, pagination, reader; reads tracked in the soul.
- **Quest board** — 4,000 quests evaluated live against the soul snapshot;
  claiming pays DNA + XP and writes a memory.
- **Achievement gallery** — 720 achievements auto-unlocked from the same
  snapshot, with progress bars.
- **Chronicle** — 3,200 fictional timeline entries; era/world filters,
  search, year/impact sorting.
- **Relic vault** — 2,200 fictional relics sealed behind soul metrics;
  collection persisted.
- **Palette laboratory** — 540 palettes applied live as CSS variables and
  restored from the soul on revisit.
- **Lexicon explorer** — 3,570 entries (English sentiment/taste words plus
  fictional Beyond terms) with valence/arousal/taste/domain; the same
  lexicon powers the analyser.
- **Star catalogue** — 3,400 fictional stars projected onto the hero
  starfield canvas and searchable by constellation.
- **Help & glossary** — 30 FAQs, 99 glossary terms, keyboard shortcuts
  (`1`–`0` worlds, `h` hub, `s` soul, `c` codex, `q` quests, `?` help,
  `Esc` leave world).

Supporting catalogues: 768 genes decoded from DNA bytes, 200 soul titles by
level/XP.

## Contracts (for world teams)

- Global `WB`; `window.__app = WB`; `WB.BUILD_LINES` is stamped by the
  coordinator (placeholder `0` in core).
- `WB.registerWorld({id, name, icon, zh, desc, color, open(el, ctx)})` —
  `open` renders into `el`, may return a `destroy` function.
- `WB.soul`: `get(key, def)`, `set(key, val)`,
  `profile` `{name, vocab:{}, rhythms:[], tastes:{}, visits, firstSeen}`,
  `dna` (256 bytes 0–255), `mutate(amount, source)`,
  `memory` `[{t, world, text}]`, `remember(world, text)`, plus `learn`,
  `taste`, `setName`, `snapshot`, `exportJSON`/`importJSON`, `reset`.
  Persisted under `localStorage` prefix `wb:`.
- `WB.bus.on/once/off/emit` — events `soul:mutate`, `world:open`,
  `memory:add` (plus `world:register`, `world:close`, `quest:claim`,
  `relic:collect`, `achievement:unlock`, `soul:reset`).
- `WB.rng(seed)` mulberry32 (string seeds hashed), `WB.hash(str)` FNV-1a,
  `WB.el(tag, cls, text, attrs)`, `WB.fmt(n)`.
- Pure logic is headless-testable under `WB.logic.<world>`; hub logic lives
  at `WB.logic.core` (snapshot, quest/achievement/relic evaluation, gene
  decoding, codex/chronicle search, text analysis, palette vars, star
  projection, route parsing).
- Router: `#/` hub, `#/world/<id>` world stage, `#/section/<id>` hub
  section. `WB.router.openWorld/closeWorld/goHub/goWorld/handleHash`.

## Honesty labels

- Hub lore, chronicle, genes, relics, stars and Beyond lexicon terms are
  **fictional (虛構)** and labelled in the UI. They are invented content,
  not factual claims.
- Worlds that simulate or model label themselves **示意/虛構** in place.
- Your soul state is real data, stored only in your browser. There is no
  server, no analytics, and no external dependency.
- Catalogue counts above are exact record counts in `js/core-data-*.js`.

## Tests

```sh
node tests/test-core.js
```

Runs core + all catalogues in a `vm` with localStorage/DOM stubs, asserts
soul/bus/rng/hash/router/logic behaviour and catalogue integrity, prints
the assertion count, and exits nonzero on failure.

## Copyright

Copyright © WhiskyBoss. All Rights Reserved.

No part of this site — code, catalogues, text, artwork or design — may be
copied, modified, redistributed or otherwise exploited without prior
written permission. Licensing enquiries go through a GitHub issue on this
repository; no email contact is offered. See `LICENSE` for the full terms.

Fingerprint: `WHISKYBOSS-BEYOND-1004-4AB7A3B66C1B9BBB`
