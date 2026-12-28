import type { ArenaMood } from '../fx/arenaFx';
import type { Fusion, SymbolKind } from '../lib/slots';

const reelSquad = (file: string) => `${import.meta.env.BASE_URL}assets/reel-squad/${file}`;

export interface Sprite {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Arena {
  id: string;
  name: string;
  /** Short line on the switcher key, for example the chapter. */
  chapter: string;
  description: string;
  image: string;
  /** Section background while this arena is selected. */
  field: string;
  /** Colour and behaviour of the light in this arena. */
  mood: ArenaMood;
  hero: Sprite;
  boss: Sprite;
}

export interface RosterEntry {
  id: string;
  name: string;
  role: string;
  line: string;
  stats: { label: string; value: string }[];
  sprite: Sprite;
  /** Bosses are drawn mirrored so they face the squad. */
  isBoss?: boolean;
}

export interface Relic {
  name: string;
  effect: string;
  image: string;
}

/** One picture on the reels, plus what the unit card says when it leads the result. */
export interface ReelSymbol {
  id: string;
  name: string;
  kind: SymbolKind;
  sprite: Sprite;
  card: Card;
}

export interface Card {
  name: string;
  role: string;
  line: string;
  stats: { label: string; value: string }[];
  /** One sprite, or two when a fusion is shown. */
  sprites: Sprite[];
  /** Painting behind the sprite. */
  backdrop: string;
  mirrored?: boolean;
}

/** Extra content for the featured game. Other games only need the basic fields. */
export interface Showcase {
  hook: string;
  heroArena: string;
  heroSquad: { back: Sprite; middle: Sprite; front: Sprite };
  heroBoss: Sprite;
  arenas: Arena[];
  roster: RosterEntry[];
  /** Order of the pictures around each drum. Exactly eight. */
  reelSymbols: ReelSymbol[];
  fusions: (Fusion & { card: Card })[];
  relicsTitle: string;
  relics: Relic[];
  contents: string[];
  terms: string;
}

export interface Game {
  id: string;
  title: string;
  genre: string;
  tagline: string;
  price: string;
  /** Key art, used when the game is listed under the featured one. */
  image: string;
  /** Set a full https:// URL to turn "Free Demo: coming soon" into a real link. */
  demoUrl?: string;
  /** Set a full https:// URL to turn "Google Play: coming soon" into a real link. */
  storeUrl?: string;
  showcase?: Showcase;
}

const knight: Sprite = {
  src: reelSquad('v3_units_knight_clean.webp'),
  alt: 'Knight in steel plate with a blue plume, a lion shield and a broadsword',
  width: 256,
  height: 231,
};
const assassin: Sprite = {
  src: reelSquad('v3_units_assassin_solid.webp'),
  alt: 'Hooded assassin with red eyes and two burning violet daggers',
  width: 256,
  height: 251,
};
const stormMage: Sprite = {
  src: reelSquad('v3_units_stormmage_solid.webp'),
  alt: 'Mage in a blue hooded robe holding a staff that crackles with lightning',
  width: 256,
  height: 247,
};
const cinderDragon: Sprite = {
  src: reelSquad('v3_units_boss_dragon.webp'),
  alt: 'Black dragon with crimson wings breathing fire',
  width: 256,
  height: 203,
};
const obsidianOverlord: Sprite = {
  src: reelSquad('v3_units_boss_obsidian_solid.webp'),
  alt: 'Obsidian dragon with lava glowing through its cracked hide, breathing fire',
  width: 256,
  height: 221,
};
const eclipseLord: Sprite = {
  src: reelSquad('v3_units_boss_eclipse.webp'),
  alt: 'The Eclipse Lord, a black dragon with violet wings',
  width: 256,
  height: 203,
};
const abyssalEmperor: Sprite = {
  src: reelSquad('v3_units_boss_abyss_solid.webp'),
  alt: 'The Abyssal Emperor, a horned armoured giant with a crackling magenta sword',
  width: 247,
  height: 256,
};
const chronoSeraph: Sprite = {
  src: reelSquad('v3_units_boss_chrono.webp'),
  alt: 'The Chrono Seraph, a winged golden knight carrying an hourglass',
  width: 252,
  height: 256,
};

const CASTLE = reelSquad('v3_arena_bg.jpg');
const ASTRAL = reelSquad('v3_arena_astral.jpg');
const ABYSS = reelSquad('v3_arena_abyss.jpg');

const roster: RosterEntry[] = [
  {
    id: 'knight',
    name: 'Knight',
    role: 'Tank, holds the front line',
    line: 'Bashes with his shield and knocks foes back. Fuse him with a Storm Mage and you get a Storm Paladin.',
    stats: [
      { label: 'Health', value: '95' },
      { label: 'Damage', value: '12' },
    ],
    sprite: knight,
  },
  {
    id: 'assassin',
    name: 'Assassin',
    role: 'Boss killer',
    line: 'Sprints in with two daggers, crits on 40% of hits and finishes off anything already bleeding.',
    stats: [
      { label: 'Health', value: '56' },
      { label: 'Damage', value: '18' },
    ],
    sprite: assassin,
  },
  {
    id: 'storm-mage',
    name: 'Storm Mage',
    role: 'Lightning caster',
    line: 'Throws lightning from the back row. Each bolt jumps from one foe to the next, so swarms melt.',
    stats: [
      { label: 'Health', value: '52' },
      { label: 'Damage', value: '14' },
    ],
    sprite: stormMage,
  },
  {
    id: 'cinder-dragon',
    name: 'Cinder Dragon',
    role: 'Dragon boss, wave 7',
    line: 'Cinder Breath burns whoever stands in front. Put someone there who can take it.',
    stats: [
      { label: 'Health', value: '1280' },
      { label: 'Damage', value: '22' },
    ],
    sprite: cinderDragon,
    isBoss: true,
  },
  {
    id: 'obsidian-overlord',
    name: 'Obsidian Overlord',
    role: 'Obsidian boss, end of chapter 3',
    line: 'More than twice the health of the Cinder Dragon. Magma Rupture splits the floor under your front line.',
    stats: [
      { label: 'Health', value: '2850' },
      { label: 'Damage', value: '36' },
    ],
    sprite: obsidianOverlord,
    isBoss: true,
  },
];

const relicSprite = (file: string, alt: string): Sprite => ({
  src: reelSquad(file),
  alt,
  width: 128,
  height: 128,
});

const fromRoster = (id: string, backdrop: string): ReelSymbol => {
  const entry = roster.find((item) => item.id === id);
  if (!entry) throw new Error(`No roster entry "${id}"`);
  const { name, role, line, stats, sprite, isBoss } = entry;
  return {
    id,
    name,
    kind: isBoss ? 'boss' : 'unit',
    sprite,
    card: { name, role, line, stats, sprites: [sprite], backdrop, mirrored: isBoss },
  };
};

const treasure = (
  id: string,
  kind: SymbolKind,
  name: string,
  role: string,
  line: string,
  sprite: Sprite,
): ReelSymbol => ({
  id,
  name,
  kind,
  sprite,
  card: { name, role, line, stats: [], sprites: [sprite], backdrop: CASTLE },
});

const reelSymbols: ReelSymbol[] = [
  fromRoster('knight', CASTLE),
  treasure(
    'gilded-reels',
    'relic',
    'Gilded Reels',
    'Relic',
    '1 spin in 5 showers you with 6 gold.',
    relicSprite('v3_relics_gilded_reels.webp', 'Three golden slot reels'),
  ),
  fromRoster('storm-mage', CASTLE),
  fromRoster('cinder-dragon', ABYSS),
  fromRoster('assassin', ASTRAL),
  treasure(
    'crown',
    'wild',
    'Wild Crown',
    'Wild symbol',
    'Stands in for any unit. Two Knights and a crown count as three Knights.',
    relicSprite('v3_icons_crown.webp', 'Golden crown'),
  ),
  fromRoster('obsidian-overlord', ABYSS),
  treasure(
    'phoenix-feather',
    'relic',
    'Phoenix Feather',
    'Relic',
    'Your Keep falls, then stands up again and burns every foe.',
    relicSprite('v3_relics_phoenix.webp', 'Burning phoenix feather'),
  ),
];

/** Real fusion from the game. Its two units have to land next to each other. */
const fusions = [
  {
    a: 'knight',
    b: 'storm-mage',
    name: 'Storm Paladin',
    card: {
      name: 'Storm Paladin',
      role: 'Hybrid of Knight and Storm Mage',
      line: 'A shield that shocks whatever it hits, and lightning that jumps on to the next foe.',
      stats: [
        { label: 'Health', value: '175' },
        { label: 'Damage', value: '22' },
      ],
      sprites: [stormMage, knight],
      backdrop: ASTRAL,
    },
  },
];

/**
 * Released games only. The first game with a `showcase` gets the full page;
 * every other game is listed below it. To add a game, add one object.
 */
export const releasedGames: Game[] = [
  {
    id: 'reel-squad',
    title: 'REEL SQUAD',
    genre: 'Dark-Fantasy Slot Auto-Battler',
    tagline: 'Spin squads, fuse hybrids, smash bosses!',
    price: '€2.99',
    image: reelSquad('v3_arena_bg.jpg'),
    demoUrl: undefined,
    storeUrl: undefined,
    showcase: {
      hook: 'Pull the lever. Whatever lands on the reels fights for you.',
      heroArena: reelSquad('v3_arena_bg.jpg'),
      heroSquad: { back: stormMage, middle: assassin, front: knight },
      heroBoss: cinderDragon,
      arenas: [
        {
          id: 'castle',
          name: 'Moonlit Castle',
          chapter: 'Chapter 1',
          description:
            'A torch burns by the gate. The Eclipse Lord lands in front of the violet portal and breathes in.',
          image: reelSquad('v3_arena_bg.jpg'),
          field: '#372549',
          mood: 'arcane',
          hero: knight,
          boss: eclipseLord,
        },
        {
          id: 'astral',
          name: 'Astral',
          chapter: 'Chapter 4',
          description:
            'Frost on the stones, golden rings in the sky. The Chrono Seraph walks in holding an hourglass.',
          image: reelSquad('v3_arena_astral.jpg'),
          field: '#1b2150',
          mood: 'stardust',
          hero: stormMage,
          boss: chronoSeraph,
        },
        {
          id: 'abyss',
          name: 'Abyss',
          chapter: 'Chapter 5',
          description:
            'Lava runs between the flagstones. The Abyssal Emperor drags a sword taller than your Assassin.',
          image: reelSquad('v3_arena_abyss.jpg'),
          field: '#3d0925',
          mood: 'molten',
          hero: assassin,
          boss: abyssalEmperor,
        },
      ],
      roster,
      reelSymbols,
      fusions,
      relicsTitle: 'Six of the 73 relics',
      relics: [
        {
          name: 'Twin Lever',
          effect: '1 spin in 4 brings every unit twice.',
          image: reelSquad('v3_relics_twin.webp'),
        },
        {
          name: 'Phoenix Feather',
          effect: 'Your Keep falls, then stands up again and burns every foe.',
          image: reelSquad('v3_relics_phoenix.webp'),
        },
        {
          name: 'Gilded Reels',
          effect: '1 spin in 5 showers you with 6 gold.',
          image: reelSquad('v3_relics_gilded_reels.webp'),
        },
        {
          name: 'Blood Chalice',
          effect: 'Units heal a quarter of their health on every kill.',
          image: reelSquad('v3_relics_chalice.webp'),
        },
        {
          name: 'Thunderclap Core',
          effect: 'Lightning jumps to 3 more foes.',
          image: reelSquad('v3_relics_thunder_core.webp'),
        },
        {
          name: 'Loaded Dice',
          effect: 'Nudges the reels towards a triple.',
          image: reelSquad('v3_relics_dice.webp'),
        },
      ],
      contents: ['5 chapters', '13 units to spin', '10 hybrid fusions', '73 painted relics'],
      terms: 'No ads. No real-money gambling. Chapter 1 will be the free demo.',
    },
  },
];
