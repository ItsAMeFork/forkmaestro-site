# ForkMaestro showcase — build brief (follow exactly)

You are building the **ForkMaestro** indie game studio showcase website in this folder (/workspace/forkmaestro-site) with **Vite + React + TypeScript**. Static output only (dist/), to be uploaded to one.com shared hosting. Use `base: './'` in vite.config.ts so all asset paths are relative.

Follow Jack Roberts' 4-level anti-AI-slop workflow. The tutorial transcript is at `_ref/transcript.txt` (read it). Summary:
- Level 1: give the model a DESIGN SYSTEM, not a prompt. No generic "AI slop": no indigo-to-violet gradients, no row of three identical feature cards, no rounded frosted-glass SaaS cards, no Inter-everywhere, no AI-buzzword headlines.
- Level 2: custom visuals + a judging loop: build, screenshot, ruthlessly critique against the gold standard, refine.
- Level 3: typography is decisive. Pair intentional display + body fonts (commercial-free).
- Level 4: copy slop killer, 5 rules: (1) Don't make me think, (2) Name the hook first, (3) Be specific, (4) One ask per screen, (5) Write lines you can picture.

## Non-negotiable rules from the owner (Jesse)
1. "The games speak for me." "I don't want the dev name to be the centerpiece."
   - **ForkMaestro** appears ONLY as a small, clean, understated studio wordmark in the top nav and in the footer. NEVER as a giant hero headline.
   - **REEL SQUAD** and its REAL painted pixel-art assets are the centerpiece of the hero.
2. Use the REAL REEL SQUAD assets in `public/assets/reel-squad/` (also originals in `_ref/reel_squad_assets/`). Look at them with the Read tool before designing:
   - Arenas 960x720 painted pixel art: `v3_arena_bg.jpg` (Moonlit Castle: purple sky, moon, violet portal), `v3_arena_abyss.jpg` (Abyss: crimson cavern, magenta portal), `v3_arena_astral.jpg` (Astral: starry night, golden rings, golden portal)
   - Transparent unit/boss sprites: `v3_units_knight.webp`, `v3_units_assassin.webp`, `v3_units_stormmage.webp`, `v3_units_boss_dragon.webp` (black/red dragon breathing fire), `v3_units_boss_obsidian.webp` (obsidian dragon breathing fire)
   - `v3_icons_crown.webp`, `v3_relics_gilded_reels.webp`
   - Game fonts: `Orbitron-VariableFont_wght.woff`, `Rajdhani-Medium/SemiBold/Bold.woff` (the game's own fonts; good candidates for display/UI type, or pair with another free font if it fits better).
   - Render pixel art crisply: `image-rendering: pixelated` (or crisp-edges) when upscaling sprites. Do NOT invent fake game art, do NOT use stock images, do NOT use AI image generation. Only these real assets.
   - If you want more real REEL SQUAD art, the full game asset folder is at /workspace/reel-squad-pages/assets/v3/ (more arenas: caldera, frostpeak, sanctum, volcano; unit icons; 70+ relic icons). You may copy a few extra REAL ones from there into public/assets/reel-squad/ if it genuinely improves the page (e.g. a relic strip). Optional.
3. Catalog scope:
   - ONLY **REEL SQUAD** as the featured title. Do NOT list Spotlight Street or THE TOMB or any unreleased prototype.
   - REEL SQUAD facts: genre "Dark-Fantasy Slot Auto-Battler". Tagline: "Spin squads, fuse hybrids, smash bosses!" The full game is EUR 2.99. A free Chapter 1 demo exists but is not publicly hosted right now (the old GitHub Pages link is dead). So: NO dead links anywhere. Show clean "Free Demo & Google Play Coming Soon" CTAs (non-clickable status, styled as tactile game UI, not broken buttons).
   - Data lives in `src/data/games.ts`: export `releasedGames` with fields including `demoUrl?: string` and `storeUrl?: string` (both empty/undefined now). When a URL is set, the CTA becomes a real link ("Play Free Demo" / "Get it on Google Play"). Adding a future released game = adding one object to `releasedGames`. Document this in README.md.
   - Footer: small ForkMaestro wordmark, GitHub link https://github.com/ItsAMeFork and Patreon link https://www.patreon.com/F0rk749 (real links, open in new tab, rel noopener).
4. Content sections (keep it focused, editorial, not a SaaS landing page):
   - Hero: full-bleed painted arena with real unit & boss sprites layered in (with depth / atmospheric vignette), the game title REEL SQUAD, genre, tagline, and the Coming Soon CTA. ForkMaestro only small in nav.
   - Interactive arena switcher: visitors switch between the 3 real painted arenas (Moonlit Castle, Abyss, Astral) with a smooth crossfade; sprites can react.
   - Roster / bestiary: inspect real units & bosses (Knight, Assassin, Storm Mage, Dragon Boss, Obsidian Boss) with crisp sprites; selecting one shows it large with a short specific line.
   - A clean "Next Releases" strip for future ForkMaestro games (coming later; no fake titles).
   - Footer.
   - Respect prefers-reduced-motion. Must look great at 1440x900 desktop and 390x844 mobile. No horizontal scroll on mobile. No text overlapping art awkwardly.

## Deliverables
- DESIGN_SYSTEM.md: tokens (palette pulled from the painted art, type scale, spacing, borders/shadows for tactile physical controls, motion), do/don't list.
- The full site source, `npm run build` succeeds with 0 errors, producing self-contained `dist/`.
- README.md with how to add demo/store links and future games, and how to upload dist/ to one.com.
- Do not put `_ref/` or screenshots into dist.

Work autonomously; do not ask questions. Make bold, specific design decisions.
