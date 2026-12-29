# ForkMaestro showcase: restyle to the NEW REEL SQUAD v12 art direction

## Why
The live site forkmaestro.com (this repo) was built around the OLD v3 REEL SQUAD art (bright cartoon-ish painted sprites, purple/pink sunset castle, Germania One title). Since then the game was fully redesigned to v12.x (current 12.2.x): a "Darkest Dungeon x Hades" look. The owner, Jesse, asked: "Change the website to fit new design". Make the site look like it belongs to the v12 game.

## Hard rules from Jesse (do not break)
1. The GAMES are the centerpiece. "ForkMaestro" stays a small wordmark in the nav and footer only.
2. Only released games: REEL SQUAD only. Never mention or show Spotlight Street or THE TOMB. The "Next Releases / Coming later" slot may stay as an unnamed teaser.
3. Keep the flashy 3D/VFX feel that is already here: multi-layer parallax hero with canvas particles, the 3D slot-reel spinner ("Pull the lever"), tilt cards, arena switcher, reveals. Restyle them to v12; do not flatten the site into a static page.
4. No dead links. Free Demo / Google Play stay non-clickable "Coming Soon" plates while demoUrl/storeUrl in src/data/games.ts are undefined. Keep GitHub + Patreon footer links.
5. Use ONLY real game art from the asset list below. Do not generate, draw or invent new illustrations, characters or AI art. CSS/canvas effects (gradients, glows, particles, frames, borders) are fine.
6. Do not claim the game is out. The trailer end card says "OUT ON GOOGLE PLAY"; the game is not publicly released, so do not show that end card or write "out now".
7. Keep relative asset paths working (vite base './'), keep public/CNAME and public/.nojekyll.
8. No horizontal scroll at 360, 390, 430, 768, 1024, 1440, 1920. Readable text, no overlaps. Respect prefers-reduced-motion. Keep it accessible (alt text, contrast).
9. `npm run build` must finish with 0 errors; `npm run lint` and `npm test` should pass too.

## The v12 art direction (study the references)
- Look: inked, hand-drawn dark fantasy. Heavy near-black ink outlines (#0B0910), cross-hatched shading, muted desaturated colours with ember orange, blood red, ghostly teal and violet accents.
- UI language of the game: "forged wrought-iron & antique brass" panels: near-black fills, thin antique-gold/brass double-line frames with small diamond/rivet corner studs, slightly rounded 4-6px corners, deep shadows. Primary buttons are deep crimson red with a gold rim and Cinzel caps (see the PLAY / SPIN buttons). Secondary buttons are dark with a thin brass outline.
- Locked palette (from the game's style.css):
  - ink / page background: #0B0910 (also #0A0810, #09070E, #06040B)
  - panel fills: #1B1525 -> #110D18 -> #0A0810 vertical gradients; #211A2C, #130F1A
  - brass/gold: #C8963E borders, #E4BE6A / #F2D58A highlights, #9E7432 / #8C662C dark brass
  - parchment text: #F2E6CF, #FAF0D8, #F7E4B2; muted text #B6A690, #DFD2BE
  - crimson: #B81D34 / #7C1022 (buttons), error #FF7A84
- Typography of the game: Cinzel (headings, buttons, labels, caps with letter-spacing), Cinzel Decorative (the REEL SQUAD logo lettering feel), Cormorant Garamond (serif body accents). Rajdhani is still used for some HUD numbers. The fonts are already copied for you (see below). Replace Germania One with the Cinzel family for the title and headings so the site matches the game.
- Reference images to open and look at (Read them as images):
  - /workspace/slot-squad/release-kit/store-assets/feature-graphic-1024x500.png  (v12 key art: gold serif REEL SQUAD logo, flaming knight with heater shield left, hooded reaper with golden scythe right, eclipse, gothic city)
  - /workspace/slot-squad/release-kit/store-assets/icon-512.png  (app icon: visored steel greathelm + heater shield)
  - /workspace/slot-squad/release-kit/store-assets/itch-cover-630x500.png
  - /workspace/slot-squad/release-kit/store-assets/store-shot-1.png ... store-shot-5.png (store screenshots with gold caption plates)
  - /workspace/slot-squad/qa_v12_2_8/login_screen.png (login-first screen: ink background, brass-framed panel, gold Cinzel title, crimson SIGN IN button)
  - /workspace/slot-squad/qa_v12_2_8/returning_battle.png (home screen: gold logo, dark panel, crimson PLAY)
  - /workspace/tmp/v12ref/portraits.png, /workspace/tmp/v12ref/deck.png (Clash-style hero portraits), /workspace/tmp/v12ref/hybrids.png (10 hybrid fusions), /workspace/tmp/v12ref/arenas.png, /workspace/tmp/v12ref/shots.png
  - Current site (OLD look, for comparison): /workspace/forkmaestro-site/screenshots/final-desktop-1440x900-full.png and final-mobile-390x844-above-fold.png
- Previous briefs for this site followed an anti-AI-slop workflow (/workspace/forkmaestro_ref/transcript.txt): commit to one specific art direction, use the real assets, avoid generic SaaS gradients, glassmorphism, identical rounded cards everywhere, purple-blue neon clichés. Critique your own screenshots and iterate.

## New assets (already optimized, in public/assets/reel-squad/v12/)
Base URL helper in src/data/games.ts: `reelSquad('v12/...')`.
- portraits/<hero>.webp (256x340) and portraits-deck/<hero>.webp (384x512, higher-res Clash-style hero portrait cards with painted backgrounds): alchemist, archer, assassin, bomber, cleric, golem, knight, monk, necro, pyromancer, stormmage, totem, vampire (13 heroes). Great for the roster / tilt cards / reel symbols.
- units/<name>.webp: transparent inked battle sprites (~256px): alchemist, archer, assassin, blight, bomber, cleric, darkarcher, glacier, golem, inferno, knight, monk, necro, ogre, orc, pyromancer, raider, shield, skeleton, slime, stormmage, thunder, totem, vampire; bosses: boss_abyss, boss_chrono, boss_dragon, boss_eclipse, boss_glacier, boss_obsidian, boss_warlord.
- hybrids/hybrid_<id>.webp: 10 bespoke Hybrid Fusion sprites (transparent):
  - hybrid_inferno = Inferno Paladin (Knight + Pyromancer): "Flaming cleave + fire aura"
  - hybrid_thunder = Thunder Sniper (Archer + Storm Totem): "Piercing chain-lightning arrows"
  - hybrid_blight = Blight Bomber (Bomber + Necromancer): "Detonates & raises 3 skeletons"
  - hybrid_glacier = Glacier Titan (Golem + Cleric): "Freezes foes, pulses healing"
  - hybrid_bloodarchon = Blood Archon (Vampire + Cleric): "Drains foes, AoE heal wave"
  - hybrid_stormcolossus = Storm Colossus (Golem + Storm Totem): "Storm fissures chain chilled"
  - hybrid_stormpaladin = Storm Paladin (Knight + Storm Mage): "Shocking shield cleave + chain arcs"
  - hybrid_shadowvamp = Shadow Vampire (Assassin + Vampire): "Lifesteal shadow execute crits"
  - hybrid_infernomonk = Inferno Monk (Pyromancer + Monk): "Blazing chi palm + armor shred"
  - hybrid_frostalch = Frost Alchemist (Golem + Alchemist): "Cryo-acid flasks freeze & melt"
  The current site only shows one fusion (Storm Paladin) as two separate sprites side by side. Use the real hybrid sprites, and consider showing all 10 hybrids (e.g. a fusion gallery or as fusion results on the reels).
- relics/<name>.webp: 73 relic icons (twin, phoenix, gilded_reels, chalice, thunder_core, dice, ...).
- icons/<name>.webp: reel symbol icons incl. crown, chest, champion_star, skull, banner, anvil, crystal, and hero icons; chest_iron_cards, chest_royal_cards, chest_eclipse_cards.
- arenas/<name>.webp (960x720, the v12 inked arenas): arena_bg (Twilight Sanctum, chapter 1, crescent moon, gothic spires), arena_sanctum (eclipse over gothic city), arena_abyss (red rose window hall), arena_astral (golden star-map window), arena_caldera, arena_frostpeak (aurora), arena_volcano (lava gate).
- store/feature-graphic.webp (1024x500 v12 key art), store/itch-cover.webp (630x500, knight greathelm + shield), store/icon-512.webp, store/icon-256.webp, store/icon-192.png, store/favicon-32.png (use the icon as favicon), store/store-shot-1..5.webp (720x1280).
- shots/shot1_combat.webp, shot2_boss.webp, shot3_synergy.webp, shot4_deck.webp, shot5_chapters.webp (720x1280 raw gameplay). NOTE: shot2_boss and store-shot-2 have a black rectangle where the boss arena failed to render; do NOT use those two.
- video/trailer-16x9.mp4 (1280x720, 37.8 s, 3.4 MB) + trailer-16x9-poster.webp; video/trailer-9x16.mp4 (540x960) + poster. Real v12 gameplay trailer. Optional: a trailer section with a brass frame, preload="none" or metadata, controls, playsinline. Do not autoplay with sound.
- fonts/Cinzel-VariableFont_wght.woff, fonts/CinzelDecorative-Bold.woff, fonts/CinzelDecorative-Black.woff, fonts/CormorantGaramond-VariableFont_wght.woff.

Old v3 files (public/assets/reel-squad/v3_*) must no longer be referenced anywhere in src/ or index.html. After the redesign, delete unreferenced v3 files from public/assets/reel-squad/ (keep the fonts there if still used).

## Suggested direction (your judgement on layout)
- Hero: parallax stage on a v12 arena (e.g. arena_bg Twilight Sanctum or arena_sanctum eclipse), v12 inked squad sprites and a v12 boss, title "REEL SQUAD" in gold Cinzel / Cinzel Decorative styled like the key-art logo, genre line in spaced Cinzel caps. Retune particle colours to embers, gold dust, ghostly teal/violet that fit the inked art. Alternatively the feature graphic can serve as key art somewhere (it already contains the logo, so don't double the title over it). Keep the console row with tagline + Coming Soon plates, restyled as brass/iron plates.
- Roster/cards: the Clash-style portrait cards (portraits-deck) in brass frames with tilt.
- Slot reels: keep the 3D drum spinner, reskin as the game's forged-iron slot machine with brass frame and round reel medallions; symbols from v12 icons/portraits/units.
- Add the 10 hybrid fusions with their real sprites.
- Optional: gameplay screenshots / store shots in brass-framed phone frames, and the trailer.
- Price section (€2.99, pay once, no ads), Next Releases, footer: restyle to the palette.

Keep copy truthful to the game: 5 chapters, 13 heroes, 10 hybrid fusions, 73 relics, no ads, no real-money gambling, €2.99. Tagline in the game: "Spin heroes, fuse hybrids, smash bosses".

## Finish
- Run npm run build (0 errors), npm run lint, npm test.
- Serve dist (e.g. `npx vite preview --port 4173`) and take screenshots with `node scripts/shoot.mjs screenshots v12check-` (uses Playwright + /usr/bin/google-chrome; expects http://localhost:4173/). Look at the screenshots yourself, fix problems, iterate at least once.
- Write a short V12_NOTES.md listing what changed.
- Do NOT git commit, push, or deploy. Do not touch any other repository.
