# REEL SQUAD showcase: design system (v12)

The site belongs to the v12 game: inked dark fantasy, wrought iron and antique brass. If a choice is not in this file, look at the game, not at other websites.

## Idea

The page is the slot cabinet. Inked arenas are the glass, the controls are iron and brass, and the visitor pulls the same lever the player pulls. The studio name stays the size of a maker's mark.

## Colour

Locked to the game's own `style.css`.

| Token | Value | Use |
| --- | --- | --- |
| `--ink`, `--ink-deep` | `#0b0910`, `#06040b` | Page ground, sunken plates, outlines |
| `--iron-lit`, `--iron` | `#1b1525`, `#110d18` | Panel gradient (`--panel`) |
| `--brass`, `--brass-lit`, `--brass-deep` | `#c8963e`, `#e4be6a`, `#8c662c` | Frames, studs, outlines |
| `--gold` | `#f2d58a` | Headings, selected names, numbers |
| `--parchment`, `--muted` | `#f2e6cf`, `#cbbca6` | Text, secondary text |
| `--crimson`, `--crimson-deep` | `#b81d34`, `#7c1022` | The one action (Spin, store links), the price plate, the lever knob |

Each arena tints its whole section (`field` in `games.ts`). Each hybrid brings its own `glow`, taken from the game's hybrid table.

## Type

| Face | Use |
| --- | --- |
| Cinzel Decorative 900 | The REEL SQUAD logo only: gilt face over a heavy ink outline |
| Cinzel 700 to 900 | Headings, names, buttons, price |
| Cormorant Garamond 600 | Running text, never under 18px |
| Rajdhani 700 | Health and damage numbers only |

Capitals with wide tracking are for the genre line and the Spin button, as in the game.

## Panels and controls

- `.forged` is the game's panel: iron gradient, double brass line, four diamond studs, 5px corners, deep shadow. Use it for things you look into (arena, cabinet, hero card, screens, relics, price).
- Hybrid cards have a single thin line, because the figure has to stand out above the edge.
- `.key` is dark iron with a brass outline. `.key-crimson` is the action, crimson with a gold rim.
- Selected: crimson-black fill and a gold double line.
- Status plate ("Coming Soon"): sunk, unlit, no hover, no pointer. It becomes a crimson key when a URL exists.

## Art rules

- Only real v12 art from `public/assets/reel-squad/v12/`.
- Heroes face right and v12 bosses already face left. Never mirror a sprite.
- Black plate disappears on black stone: sprites get a little brightness and a warm rim light.
- The lower 20% of every arena painting is empty (the game puts its reels there). Windows show the upper 80%, and `floor` in `games.ts` says where the flagstones are.
- Do not use `shot2_boss` or `store-shot-2`: the arena behind the boss is a black rectangle.
- The full trailers end with "OUT ON GOOGLE PLAY". The site uses `trailer-16x9-site.mp4`, cut before that card.

## Motion and depth

- Hero planes: sky -420, title -190, dragon -70, Stormmage -20, Pyromancer 70, Knight 160 (px, camera at 1400). At rest each plane is scaled back to its flat size.
- Every light has a source in the painting: black sun, dragon fire, the Pyromancer's hand, lightning, braziers, lava, moon, rose window.
- Colours: fire, lightning, arcane violet, molten, stardust, frost and blood in `fx/particles.ts`.
- Reels: three drums, sixteen medallions each (13 heroes, crown, chest, skull), stopping at 1.05s, 1.55s and 2.15s. Teal light means a fusion, gold means a triple.
- Tilt: arena 5 degrees, hybrids 12, hero card 14.
- Animate `transform` and `opacity`. Canvas loops stop off screen and in hidden tabs.
- With `prefers-reduced-motion` the light is one painted still, reels jump to the result, and tilt, shake, coins and reveals are off.

## Copy

- Say what the game does in one sentence. Real numbers, names and attacks from the game's source.
- Never write that the game is out until `demoUrl` or `storeUrl` is set.
- The studio name appears in the nav and the footer only.
