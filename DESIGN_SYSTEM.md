# REEL SQUAD showcase: design system

Everything here is taken from the painted game art. If a choice is not in this file, look at the art, not at other websites.

## Idea

The page is the slot cabinet. Painted arenas are the glass, the controls are iron and brass, and the visitor pulls the same lever the player pulls. The studio name stays the size of a maker's mark.

## Colour

Sampled from the arenas and sprites. Three working roles (night, bone, gold); the portal colours belong to their arena only.

| Token | Value | Source in the art | Use |
| --- | --- | --- | --- |
| `--night` | `#0b0812` | Moonlit Castle, foreground rock | Page ground, inside of the reel window |
| `--iron` | `#17141c` | Moonlit Castle, portal stone | Console, footer, ink on gold |
| `--stone` | `#2a2433` | Tower wall in shadow | Raised controls |
| `--glass` | `#463a5c` | Dusk cloud | Lit reel windows, so black-clad units keep their outline |
| `--bone` | `#f6e8d6` | Moon | All text on dark |
| `--ash` | `#c9b9c4` | Cloud edge, lightened | Secondary text only |
| `--gold` | `#f0b63f` | Lion banner, Gilded Reels relic | Action, selected state, price field |
| `--gold-lit` | `#ffe08a` | Tower window | Top edge of gold parts |
| `--gold-deep` | `#8a5512` | Gilded Reels relic, shadow side | Bottom edge of gold parts |
| `--blood` | `#c8202f` | Lever knob on the Twin Lever relic | Lever knob only |

Arena fields (whole section changes colour with the arena):

| Arena | Field | Portal light |
| --- | --- | --- |
| Moonlit Castle | `#372549` | `#dc6cfe` |
| Abyss | `#3d0925` | `#ff4a6b` |
| Astral | `#1b2150` | `#ffe28a` |

## Type

Two families, both SIL OFL (free for commercial use), self-hosted.

- **Germania One** for display. A blackletter skeleton with sans strokes: the lion banner and the arcade cabinet in one face, still readable in capitals.
- **Rajdhani** 500/600/700 for everything else. It is the game's own UI font, so the site and the game share a voice. The npm build is used because the subset shipped with the game has no euro sign.
- Orbitron is in the game but left out: next to a painted castle it reads as science fiction.

| Step | Size | Face |
| --- | --- | --- |
| Title | 10.4% of scene width on desktop, two stacked lines at 30% on phones | Germania One, line-height 0.84 |
| Price | clamp(6rem, 17vw, 15rem) | Germania One |
| Heading | clamp(2.25rem, 4.4vw, 4rem) | Germania One, line-height 1 |
| Label | 1.5rem | Germania One |
| Body | 1.25rem / 1.45 | Rajdhani 500 |
| Control, note | 1.0625rem | Rajdhani 600 or 700 |

Sentence case everywhere except the title REEL SQUAD.

## Space

Base 8px. Page margin `clamp(16px, 4vw, 56px)`. Content width 1280px. Section padding `clamp(72px, 9vw, 136px)`. The gap between sections is always larger than any gap inside one.

## Controls: iron and brass

- Corner radius 4px. No pills, no soft 12px cards.
- A control has a lit top edge, a dark bottom edge and a hard 6px side (`box-shadow: 0 6px 0`). Never a blurred shadow.
- Pressed: moves down 4px and the side shrinks to 2px. You should feel the travel.
- Selected key: stays down and turns gold.
- Status plate ("Coming soon"): sunk **into** the panel with an unlit lamp. No raised edge, no hover, no pointer, so nobody tries to press it. It becomes a raised gold key when a URL exists.
- Focus: 3px `--gold-lit` outline, 3px offset.

## Art rules

- Units are drawn facing right. Bosses are mirrored so they face the squad. Never mirror the Knight: his shield carries the lion crest.
- Sprites are shown with `image-rendering: pixelated` when enlarged. Thumbnails and relics are reduced, so they use normal smoothing. Arenas are painted at 960x720 and keep smooth scaling.
- The dark parts of several sprites are transparent (Assassin, Storm Mage, Obsidian and the chapter bosses). On a bright sky they fall apart. `scripts/back_sprites.py` lays the missing dark back **behind** the original pixels and writes `*_solid.webp`. The originals are never changed.
- Every sprite stands on a flat contact shadow.
- The Knight had magenta key pixels between arm and hip. `scripts/clean_key.py` removes them and writes `*_clean.webp`.
- On phones every squad member keeps a full silhouette: Mage behind, Assassin and Knight side by side in front, dragon at 60% of the group.
- Type sits in open sky or on a panel, never across a character.

## Motion

| Token | Value | Use |
| --- | --- | --- |
| `--press` | 90ms ease-out | Keys |
| `--fade` | 700ms ease | Arena crossfade and field colour |
| `--enter` | 650ms cubic-bezier(.2,.9,.25,1) | Boss steps out of the portal |
| `--pop` | 420ms cubic-bezier(.23,1,.32,1) | Sprites and text that come forward |
| `--reveal` | 700ms cubic-bezier(.23,1,.32,1) | Scroll reveals, 70ms stagger |

Idle breathing is 6px, in three steps, so it reads as game animation.

### Depth

- The hero has six planes: sky -420, title -190, dragon -70, Mage -20, Assassin 70, Knight 160 (px, camera at 1400). At rest each plane is scaled back to its flat size, so depth never changes the layout.
- Turning alone hardly moves sprites near the pivot, so every hero plane also slides: the far planes against the pointer (sky -22px, title -4), the near ones with it (dragon 26, Mage 16, Assassin 28, Knight 44, on a 1440px scene). Vertical slide is a fifth of that, so feet stay on the ground.
- Without a mouse the hero looks around by itself, one sweep in about nine seconds. The painting is 112% of the scene width (150% of its height on tall screens) so its edge never shows.
- Tilt limits: hero about 3 degrees, arena frame 5, unit card 14. On the card the sprite stands 110px and the text 34px in front, and the painting slides 12px the other way.
- Lettering never rotates in the hero. It slides on whole pixels.
- Give each hero plane its own camera, not one shared `preserve-3d` parent: that makes the browser sort every layer on every frame.
- A tilting card has one soft light sweep in saturated gold, behind the sprite. Pale light turns grey on purple. No rainbow foil.

### Light and particles

- Every effect has a source in the painting: portal, flame, staff, torch, lava cracks, golden rings. No source, no effect.
- Anchors are fractions of the picture they belong to, so they stay in place at every size.
- Particles are small hard squares with a soft light, like the pixels in the sprites.
- Colours: fire `#ffe08a #ffa12e #ff5a1f`, arcane `#f3d2ff #dc6cfe #9a4bf0`, lightning `#e6fbff #6be6ff #2a9dff`, molten `#ffb08a #ff4a3d #c8202f`, stardust `#fff4cf #ffe28a #f0b63f`.
- `#6be6ff` is the game's own Storm Paladin colour. In the interface it is used for a fusion only; gold means a triple.
- Mist stays at foot height and never covers a face.

### Reels

- Three drums with eight faces. They run flat out and stop dead with a short bounce: 1.05s, 1.55s and 2.15s.
- Motion blur is a smear painted once per sprite, not a live filter.
- The cabinet shakes, never the page. One flash per win: 1.3s, a peak of 75% at the rim and almost clear in the middle, so the sprites stay readable. The winning faces glow for the same time, and coins stay in the air for 1.2 to 2.2s.
- While the reels roll, the unit card shows the crown over a darkened arena. Never show a half-transparent unit.

### Rules

- Animate `transform` and `opacity` only. Read layout on resize or on a click, not every frame.
- Canvas loops stop off screen and in hidden tabs. Pixel ratio is capped at 2, and drops to 1 on a device that cannot keep up.
- Content is visible by default. Only the reveal script hides blocks, and only below the first screen.
- With `prefers-reduced-motion` the hero and arena light are painted once as a still, reels jump to the result, and tilt, shake, coins, flash and reveals are off.

## Copy

1. Don't make me think: say what the game does in one sentence.
2. Name the hook first: the lever and who it calls.
3. Be specific: real numbers, names and attacks from the game.
4. One ask per screen.
5. Write lines you can picture.

## Do

- Let one painting or one sprite dominate each screen.
- Give neighbouring sections different layouts and a different field colour.
- Take every fact from the game's source.

## Do not

- Animate a heading separately from the text beside it. They share one reveal block, or the heading goes first.
- Put the studio name anywhere but the nav and the footer.
- Use gradients as decoration. The exceptions are a dark scrim over a painting, the shaded edge of a drum and the light sweep on a card.
- Use glass panels, icon cards in threes, pill badges, small labels above headings, or glowing text.
- Draw, generate or borrow art that is not from the game.
- Link to anything that does not exist yet.
