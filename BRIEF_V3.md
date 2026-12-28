# ForkMaestro showcase — v3 upgrade brief: wizardry, live effects, 3D feel

The owner (Jesse) saw the current site and said: "Can't you add some wizardry nice effects or 3d shit like those examples".
He wants to KEEP this exact REEL SQUAD real-art foundation: ForkMaestro stays a small wordmark in nav/footer only, REEL SQUAD + its real painted art stay front and center, only REEL SQUAD listed, no dead links (Free Demo / Google Play stay "Coming Soon" plates unless demoUrl/storeUrl are set in src/data/games.ts), GitHub + Patreon in footer, relative paths (base './') for one.com.

A backup of the current v2 is in _backup_v2/. The v2 design system is DESIGN_SYSTEM.md, the v2 critique is CRITIQUE.md, the original brief is BRIEF.md. Do not regress anything v2 fixed (no text overlaps, no horizontal scroll, crisp pixel art, readable mobile hero squad).

Upgrade with real, high-craft 3D & visual wizardry, 60fps and crisp on desktop AND mobile, zero generic AI slop (no indigo-violet SaaS gradients, no glassmorphism cards, no neon-on-black gamer cliché overload; effects must belong to the painted dark-fantasy slot-machine world and the existing palette).

## 1. Multi-layer 3D parallax hero stage + live canvas/WebGL wizardry
- Put the painted castle background, the REEL SQUAD title, Storm Mage, Assassin, Knight and Dragon Boss on distinct 3D perspective depth planes (CSS 3D transforms, preserve-3d) that subtly tilt and shift with cursor movement on desktop, and drift with scroll + gentle idle breathing on mobile and desktop. Keep it subtle and tasteful; sprites must stay crisp (pixelated rendering, no blur from fractional scaling; prefer translate3d in whole-ish pixels).
- Layer a live transparent 60fps Canvas (2D is fine, WebGL optional) VFX overlay directly over the hero scene, pointer-events none:
  - swirling arcane purple energy sparks & vortex particles radiating from the right-side portal;
  - rising glowing fire embers & flickering flame light from the Dragon Boss's fire breath;
  - crackling cyan arcane sparks around the Storm Mage's staff orb;
  - subtle drifting dark-fantasy mist across the cobblestones.
  Anchor effect emitters to the art in scene coordinates so they stay aligned at every viewport size (desktop 1440x900 and mobile 390x844 have different crops/layouts; measure element positions or use the same positioning math as the sprites). Pause when offscreen (IntersectionObserver) and when the tab is hidden; cap DPR at 2; respect prefers-reduced-motion (static or minimal).

## 2. Interactive 3D slot-reel toy ("Pull the Lever")
- Upgrade the existing roster/lever section (or add a dedicated showcase) into a sleek, tactile interactive 3D slot-reel: THREE reels side by side rendered as 3D cylinders / perspective drums (CSS 3D rotateX on a cylinder, or canvas), using the real sprites: v3_units_knight.webp, v3_units_assassin.webp, v3_units_stormmage.webp (and bosses), v3_relics_gilded_reels.webp, v3_icons_crown.webp (plus other real relic icons already in public/assets/reel-squad/).
- Visitors click/tap SPIN (and/or pull the lever): reels spin with motion blur, stop one after another, slam into place with subtle screen-shake, a golden particle burst, and a hybrid/squad synergy flash (e.g. three matching = "TRIPLE!" jackpot flash; Knight + Storm Mage = "Storm Paladin" hybrid callout if that fusion is real in the game — check /workspace/reel-squad-pages/game.js for real fusion names; otherwise use a generic squad synergy line). Show the result text.
- Must work on mobile (tap), keyboard accessible, reduced-motion friendly. Keep the existing unit info (name, role, line, stats) reachable, e.g. the result shows the landed unit's info, or keep the roster picker.

## 3. 3D holographic tilt & depth-pop + smooth scroll choreography
- Arena switcher (Moonlit Castle / Abyss / Astral): smooth crossfade transitions + ambient particle tinting per arena (purple arcane for Castle, molten red embers for Abyss, golden stardust for Astral), via a light canvas overlay on the arena frame.
- Unit & boss showcase cards/thumbnails (and/or the arena frame / result panel): real 3D mouse/touch perspective tilt (perspective(1000px) rotateX/rotateY), dynamic specular glare sweep, and depth-popped (translateZ) sprites that float above the card on hover/tap. Don't tilt so far that pixel art gets blurry or layout shifts.
- Smooth scroll-triggered staggered reveals throughout the page (IntersectionObserver; must never leave content invisible if JS fails or reduced motion is on; must not cause heading/text overlaps like the v2 bug).

## 4. Performance & quality
- Animate only transform/opacity; use requestAnimationFrame; no layout thrash; keep bundle reasonable (avoid heavy 3D libraries unless really needed; three.js is allowed only if justified, prefer CSS 3D + canvas).
- npm run build must pass with 0 errors, dist/ self-contained with relative paths.
- Test with headless Chrome: google-chrome at /usr/bin/google-chrome; playwright at /mnt/bot/box/.npm/_npx/9833c18b2d85bc59/node_modules/playwright (example scripts/shoot.mjs). Serve dist with: npx vite preview --port 4173 --strictPort. Check no console errors, no broken images, no horizontal scroll at 390 and 1440, effects visible, reduced motion OK.
- Save any screenshots you take under _logs/ only (not screenshots/). Do not record the final video; I will.
- Update DESIGN_SYSTEM.md with the motion/VFX rules added.
- Write a short V3_NOTES.md listing what was added and where.

Work autonomously; do not ask questions. Finish with a short summary.
