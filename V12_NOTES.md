# v12 restyle: what changed

## Look
- Palette, frames and buttons follow the game's v12 stylesheet: ink, wrought iron, double brass lines with diamond studs, crimson action buttons.
- Fonts: Cinzel Decorative (logo), Cinzel (headings, buttons), Cormorant Garamond (text), Rajdhani (stat numbers). Germania One is gone.
- New favicon, touch icon and social preview image from the v12 store art.

## Page
- **Hero**: eclipse arena, gilt logo, Stormmage, Pyromancer and Knight against the Cinder Dragon. Same six-layer parallax, new light: corona, ash, dragon fire, fireball, lightning.
- **Arenas**: all five chapters with their real names and bosses (was three), each with its own weather.
- **Reels**: 3D drums kept, now sixteen medallions: 13 heroes, Wild Crown, Gold Chest, Cursed Skull. All ten fusions can land. The first pull always gives an Inferno Paladin.
- **Heroes**: 13 portrait cards that open in the tilting hero card.
- **Hybrids** (new): ten tilt cards with the real hybrid sprites and their recipes.
- **Relics**: six explained, plus all 73 icons.
- **Footage** (new): trailer and two gameplay screenshots.
- **Price**, **Next Releases**, footer: restyled. Demo and Google Play are still "Coming Soon" plates.

## Good to know
- `trailer-16x9-site.mp4` is the supplied trailer cut at 34 s, before the "OUT ON GOOGLE PLAY" card.
- Not linked, but still in `public/` and so uploaded with the site: both full trailers (with that card), `shot2_boss` and `store-shot-2`.
- Names, stats and effects were checked against `game.js` of the game.
- Sprites are no longer mirrored: v12 bosses already face left.
- `slots.ts` has a new `curse` kind for the Cursed Skull, with a test.
- Deleted: all `v3_*` art and the unused Orbitron and Rajdhani files in `public/`. They are in git history.
- `scripts/shoot.mjs` now scrolls instantly, so lazy images load before the screenshot.
