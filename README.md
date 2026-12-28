# ForkMaestro site

Showcase for released ForkMaestro games, with REEL SQUAD as the featured title. Vite + React + TypeScript, static output.

```bash
npm install
npm run dev      # local preview with live reload
npm run build    # type check + build into dist/
npm run preview  # look at the built version
npm run lint
npm test         # rules of the reels
```

## Turn "Coming Soon" into a real link

Open `src/data/games.ts`, find the game and fill in the full address:

```ts
demoUrl: 'https://example.com/reel-squad-demo/',
storeUrl: 'https://play.google.com/store/apps/details?id=your.app.id',
```

- `demoUrl` set: the plate becomes a gold **Play Free Demo** button.
- `storeUrl` set: the plate becomes a gold **Get it on Google Play** button.
- `undefined`: it stays a "Coming Soon" plate that cannot be clicked.

When the demo is live, also update the text `terms` in the same file and the description in `index.html`. Then run `npm run build` and upload again.

## Add a released game

1. Put the art in `public/assets/<game-id>/`.
2. Add one object to `releasedGames` in `src/data/games.ts`:

```ts
{
  id: 'my-game',
  title: 'MY GAME',
  genre: 'Genre in a few words',
  tagline: 'One line you can picture.',
  price: '€3.99',
  image: `${import.meta.env.BASE_URL}assets/my-game/key-art.jpg`,
  demoUrl: undefined,
  storeUrl: undefined,
}
```

It appears above "Next Releases". The first game with a `showcase` block gets the full page (hero, arenas, roster, price). To feature another game, give it a `showcase` and move it to the top of the list. Only list games that are released.

## Upload to one.com

1. Run `npm run build`.
2. In the one.com control panel, open **File Manager** (or connect with SFTP).
3. Open the web root of the domain, the folder that holds the current `index.html`. Download a copy of what is there first.
4. Upload everything **inside** `dist/`, so `index.html` and the `assets` folder sit directly in that folder.
5. Open the site and refresh with Ctrl+F5.

All paths are relative, so a subfolder such as `/games/` works too. Opening `dist/index.html` by double-clicking does not work, because browsers block scripts from local files. Use `npm run preview`.

## Good to know

- Design rules: `DESIGN_SYSTEM.md`.
- Game facts (stats, prices, relic effects) were copied from the game's source. If the balance changes, update `src/data/games.ts`.
- `*_solid.webp` sprites are made by `scripts/back_sprites.py` (Python with Pillow and NumPy). They restore dark areas that are transparent in the originals:

```bash
python3 scripts/back_sprites.py public/assets/reel-squad \
  v3_units_assassin:4 v3_units_stormmage:3 v3_units_boss_obsidian:5 v3_units_boss_abyss:3
```

- `v3_units_knight_clean.webp` is made by `scripts/clean_key.py`, which removes leftover magenta key pixels:

```bash
python3 scripts/clean_key.py public/assets/reel-squad v3_units_knight
```

- Fonts: Germania One and Rajdhani, both SIL Open Font License.
