import { assetBase } from '../lib/base';
import type { ArenaMood } from '../fx/arenaFx';
import type { Fusion, SymbolKind } from '../lib/slots';

const reelSquad = (file: string) => `${assetBase}assets/reel-squad/${file}`;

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
  /** Where the flagstones are: distance from the bottom of the window, in percent. */
  floor: number;
  /** Colour and behaviour of the light in this arena. */
  mood: ArenaMood;
  hero: Sprite;
  boss: Sprite;
}

export interface Hero {
  id: string;
  name: string;
  role: string;
  line: string;
  stats: { label: string; value: string }[];
  /** Painted card portrait, 384x512. */
  portrait: string;
  /** The same portrait at 256x340, for the small deck cards. */
  thumb: string;
  /** Round medallion from the reels. */
  icon: string;
}

/** Two heroes that merge when their symbols land next to each other. */
export interface Hybrid extends Fusion {
  id: string;
  line: string;
  /** Light colour of the sprite, from the game's hybrid table. */
  glow: string;
  sprite: Sprite;
  card: Card;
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
  icon: string;
  card: Card;
}

export interface Card {
  name: string;
  role: string;
  line: string;
  stats: { label: string; value: string }[];
  /** Full painting that fills the card, or an arena when `sprite` stands in front of it. */
  backdrop: string;
  sprite?: Sprite;
  kind: 'portrait' | 'hybrid' | 'treasure';
}

/** Extra content for the featured game. Other games only need the basic fields. */
export interface Showcase {
  hook: string;
  heroArena: string;
  heroSquad: { back: Sprite; middle: Sprite; front: Sprite };
  heroBoss: Sprite;
  arenas: Arena[];
  heroes: Hero[];
  /** Order of the medallions around each drum. Exactly sixteen. */
  reelSymbols: ReelSymbol[];
  hybrids: Hybrid[];
  relics: Relic[];
  /** Every relic icon in the game. */
  relicWall: string[];
  footage: Footage;
  contents: string[];
  terms: string;
}

export interface Footage {
  video: string;
  poster: string;
  shots: { image: string; alt: string; caption: string }[];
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
  src: reelSquad('v12/units/knight.webp'),
  alt: 'Knight in black plate raising an ember sword behind a tall steel shield',
  width: 256,
  height: 255,
};
const pyromancer: Sprite = {
  src: reelSquad('v12/units/pyromancer.webp'),
  alt: 'Red-robed Pyromancer throwing a burst of fire',
  width: 256,
  height: 228,
};
const stormmage: Sprite = {
  src: reelSquad('v12/units/stormmage.webp'),
  alt: 'White-haired Stormmage casting blue lightning',
  width: 256,
  height: 187,
};
const golem: Sprite = {
  src: reelSquad('v12/units/golem.webp'),
  alt: 'Frost Golem of grey stone raising a fist',
  width: 226,
  height: 256,
};
const assassin: Sprite = {
  src: reelSquad('v12/units/assassin.webp'),
  alt: 'Hooded Assassin lunging with a dagger',
  width: 256,
  height: 215,
};
const cleric: Sprite = {
  src: reelSquad('v12/units/cleric.webp'),
  alt: 'Hooded Cleric swinging a spiked golden censer',
  width: 256,
  height: 228,
};
const cinderDragon: Sprite = {
  src: reelSquad('v12/units/boss_dragon.webp'),
  alt: 'The Cinder Dragon, black scales and torn red wings, breathing fire',
  width: 256,
  height: 229,
};
const eclipseLord: Sprite = {
  src: reelSquad('v12/units/boss_eclipse.webp'),
  alt: 'The Eclipse Lord, a faceless hooded giant with a halo and a dripping golden blade',
  width: 237,
  height: 256,
};
const glacierSovereign: Sprite = {
  src: reelSquad('v12/units/boss_glacier.webp'),
  alt: 'The Glacier Sovereign in ice armour with a frozen greatsword',
  width: 199,
  height: 256,
};
const obsidianOverlord: Sprite = {
  src: reelSquad('v12/units/boss_obsidian.webp'),
  alt: 'The Obsidian Overlord, cracked with lava, carrying a molten hammer',
  width: 250,
  height: 256,
};
const chronoSeraph: Sprite = {
  src: reelSquad('v12/units/boss_chrono.webp'),
  alt: 'The Chrono Seraph with wings of golden clock hands',
  width: 256,
  height: 236,
};
const abyssalEmperor: Sprite = {
  src: reelSquad('v12/units/boss_abyss.webp'),
  alt: 'The Abyssal Emperor in black robes with a crimson halo and a great axe',
  width: 228,
  height: 256,
};

const arena = (file: string) => reelSquad(`v12/arenas/${file}.webp`);
const TWILIGHT = arena('arena_bg');
const ECLIPSE = arena('arena_sanctum');
const VOLCANO = arena('arena_volcano');

const stats = (health: number, damage: number) => [
  { label: 'Health', value: String(health) },
  { label: 'Damage', value: String(damage) },
];

const hero = (
  id: string,
  name: string,
  role: string,
  line: string,
  health: number,
  damage: number,
): Hero => ({
  id,
  name,
  role,
  line,
  stats: stats(health, damage),
  portrait: reelSquad(`v12/portraits-deck/${id}.webp`),
  thumb: reelSquad(`v12/portraits/${id}.webp`),
  icon: reelSquad(`v12/icons/${id}.webp`),
});

/** Names, roles and numbers come from the game's own unit tables. */
const heroes: Hero[] = [
  hero(
    'knight',
    'Knight',
    'Tank',
    'Holds the front line. His shield bash knocks foes back.',
    95,
    12,
  ),
  hero('archer', 'Archer', 'Burst', 'Fast arrows from afar, and one in four is a crit.', 48, 9),
  hero(
    'pyromancer',
    'Pyromancer',
    'Magic, area damage',
    'Lobs fireballs that explode in the middle of the pack.',
    50,
    15,
  ),
  hero(
    'cleric',
    'Cleric',
    'Sustain',
    'Heals whoever is hurt worst and smites with holy bolts.',
    55,
    7,
  ),
  hero('bomber', 'Goblin Bomber', 'Area damage', 'Sprints in and detonates. Yes, himself.', 36, 46),
  hero(
    'golem',
    'Frost Golem',
    'Tank, control',
    'A heavy bruiser. Everything near him slows to a crawl.',
    170,
    16,
  ),
  hero(
    'totem',
    'Storm Totem',
    'Magic, area damage',
    'Never moves. Chain lightning arcs through whatever does.',
    80,
    11,
  ),
  hero(
    'vampire',
    'Vampire',
    'Sustain',
    'Fast and hungry. Heals for half the damage he deals.',
    62,
    15,
  ),
  hero(
    'necro',
    'Necromancer',
    'Magic, swarm',
    'Every kill gets back up as a small skeleton on your side.',
    52,
    9,
  ),
  hero(
    'stormmage',
    'Stormmage',
    'Magic, area damage',
    'His lightning jumps from foe to foe, so swarms melt.',
    52,
    14,
  ),
  hero(
    'assassin',
    'Assassin',
    'Burst',
    'Made for bosses. Crits on 40% of hits and executes the wounded.',
    56,
    18,
  ),
  hero('monk', 'Monk', 'Tank, breaker', 'Shatters shields and ignores armour.', 118, 14),
  hero('alchemist', 'Alchemist', 'Debuff', 'Melts enemy armour and stops it growing back.', 54, 11),
];

const hybrid = (
  id: string,
  a: string,
  b: string,
  name: string,
  line: string,
  health: number,
  damage: number,
  glow: string,
  width: number,
  height: number,
  alt: string,
): Hybrid => {
  const nameOf = (hero: string) => heroes.find((item) => item.id === hero)?.name ?? hero;
  const sprite = { src: reelSquad(`v12/hybrids/hybrid_${id}.webp`), alt, width, height };
  return {
    id,
    a,
    b,
    name,
    line,
    glow,
    sprite,
    card: {
      name,
      role: `${nameOf(a)} + ${nameOf(b)}`,
      line,
      stats: stats(health, damage),
      backdrop: ECLIPSE,
      sprite,
      kind: 'hybrid',
    },
  };
};

/** The first one is what the very first pull lands on. */
const hybrids: Hybrid[] = [
  hybrid(
    'inferno',
    'knight',
    'pyromancer',
    'Inferno Paladin',
    'A flaming cleave, and an aura of fire around him.',
    155,
    22,
    '#ff7a2a',
    256,
    244,
    'Horned paladin with a burning sword',
  ),
  hybrid(
    'stormpaladin',
    'knight',
    'stormmage',
    'Storm Paladin',
    'A shield that shocks, and arcs that chain onward.',
    175,
    22,
    '#6be6ff',
    238,
    256,
    'Armoured paladin with a shield of lightning',
  ),
  hybrid(
    'thunder',
    'archer',
    'totem',
    'Thunder Sniper',
    'Piercing arrows that carry chain lightning.',
    95,
    18,
    '#b58cff',
    256,
    248,
    'Hooded sniper with a crackling ballista bow',
  ),
  hybrid(
    'blight',
    'bomber',
    'necro',
    'Blight Bomber',
    'Detonates, then raises three skeletons.',
    78,
    52,
    '#9dff6b',
    256,
    249,
    'Plague-masked bomber holding a skull of green fire',
  ),
  hybrid(
    'glacier',
    'golem',
    'cleric',
    'Glacier Titan',
    'Freezes foes and pulses healing to the squad.',
    240,
    20,
    '#8fe3ff',
    235,
    256,
    'Ice giant in vestments swinging a frozen censer',
  ),
  hybrid(
    'bloodarchon',
    'vampire',
    'cleric',
    'Blood Archon',
    'Drains foes and sends the health back as a wave.',
    145,
    19,
    '#ff5c7a',
    250,
    256,
    'Red-robed archon with a staff trailing blood',
  ),
  hybrid(
    'stormcolossus',
    'golem',
    'totem',
    'Storm Colossus',
    'Storm fissures that chain between chilled foes.',
    270,
    22,
    '#a98cff',
    221,
    256,
    'Stone colossus wrapped in violet lightning',
  ),
  hybrid(
    'shadowvamp',
    'assassin',
    'vampire',
    'Shadow Vampire',
    'Lifesteal, and crits that execute from the shadows.',
    125,
    25,
    '#d060ff',
    256,
    226,
    'Winged vampire with two violet blades',
  ),
  hybrid(
    'infernomonk',
    'pyromancer',
    'monk',
    'Inferno Monk',
    'A blazing palm strike that shreds armour.',
    165,
    24,
    '#ff9838',
    256,
    227,
    'Monk with a fist of fire',
  ),
  hybrid(
    'frostalch',
    'golem',
    'alchemist',
    'Frost Alchemist',
    'Cryo-acid flasks that freeze and melt at once.',
    205,
    19,
    '#66ffc2',
    256,
    247,
    'Armoured alchemist holding a glowing frost flask',
  ),
];

const heroSymbol = (id: string): ReelSymbol => {
  const entry = heroes.find((item) => item.id === id);
  if (!entry) throw new Error(`No hero "${id}"`);
  const { name, role, line, icon, portrait } = entry;
  return {
    id,
    name,
    kind: 'unit',
    icon,
    card: { name, role, line, stats: entry.stats, backdrop: portrait, kind: 'portrait' },
  };
};

const special = (
  id: string,
  kind: SymbolKind,
  name: string,
  role: string,
  line: string,
  backdrop: string,
): ReelSymbol => {
  const icon = reelSquad(`v12/icons/${id}.webp`);
  return {
    id,
    name,
    kind,
    icon,
    card: {
      name,
      role,
      line,
      stats: [],
      backdrop,
      sprite: { src: icon, alt: '', width: 128, height: 128 },
      kind: 'treasure',
    },
  };
};

const reelSymbols: ReelSymbol[] = [
  heroSymbol('knight'),
  heroSymbol('archer'),
  heroSymbol('pyromancer'),
  heroSymbol('bomber'),
  special(
    'crown',
    'wild',
    'Wild Crown',
    'Wild symbol',
    'Completes a triple. Two Knights and a crown count as three Knights.',
    TWILIGHT,
  ),
  heroSymbol('cleric'),
  heroSymbol('golem'),
  heroSymbol('necro'),
  heroSymbol('stormmage'),
  special(
    'chest',
    'relic',
    'Gold Chest',
    'Treasure',
    'Bursts into 14 gold and hands you a bonus spin.',
    TWILIGHT,
  ),
  heroSymbol('vampire'),
  heroSymbol('monk'),
  heroSymbol('totem'),
  special(
    'skull',
    'curse',
    'Cursed Skull',
    'Curse',
    'The price of overclocking the reels. It calls an Ambush Raider down on you.',
    VOLCANO,
  ),
  heroSymbol('assassin'),
  heroSymbol('alchemist'),
];

const relic = (file: string, name: string, effect: string): Relic => ({
  name,
  effect,
  image: reelSquad(`v12/relics/${file}.webp`),
});

const RELIC_FILES =
  'abyss_crown abyssal_lock aegis_psalm arc_reactor berserker blood_pact bone_catapult bone_harv bulwark burst_sigil chalice champ_oath chaos_prism chrono_gear clover compound crit_cascade crown_mag cursed_gold daredevil demon_lever dice disc_lock dividend echo_spin eclipse_shard endless_horde exec_mark fever_coil frost_anchor frost_ring fusion_cat fusion_echo fusion_standard gilded_reels glacier_heart glass_cannon glass_crown grave_bloom grave_shift greel interest lethal_tempo merchant midas midas_curse obsidian_core overdrive overheal pack_instinct phoenix plague_vial prism_mirror ragnarok royal_banner shatterfrost siege_lens skull_crush skull_trans soul_lantern soul_tax sovereign sparks static_field static_trap storm_conduit swarm_bell thorns thunder_core twin vamp_pact vow_brand wild_surge'.split(
    ' ',
  );

/**
 * Released games only. The first game with a `showcase` gets the full page;
 * every other game is listed below it. To add a game, add one object.
 */
export const releasedGames: Game[] = [
  {
    id: 'reel-squad',
    title: 'ECLIPSE LEGENDS',
    genre: 'Dark-Fantasy Slot Auto-Battler',
    tagline: 'Spin heroes, fuse hybrids, smash bosses',
    price: '€2.99',
    image: reelSquad('v12/store/eclipse-legends-feature-graphic.webp'),
    demoUrl: undefined,
    storeUrl: undefined,
    showcase: {
      hook: 'Pull the lever. Whatever lands on the reels fights for you.',
      heroArena: ECLIPSE,
      heroSquad: { back: stormmage, middle: pyromancer, front: knight },
      heroBoss: cinderDragon,
      arenas: [
        {
          id: 'sanctum',
          name: 'Twilight Sanctum',
          chapter: 'Chapter 1',
          description:
            'A moonlit keep with two braziers still burning. The Eclipse Lord comes for it with a Void Nova.',
          image: TWILIGHT,
          field: '#1a1128',
          floor: 6,
          mood: 'twilight',
          hero: knight,
          boss: eclipseLord,
        },
        {
          id: 'frostpeak',
          name: 'Frostpeak Citadel',
          chapter: 'Chapter 2',
          description:
            'An ice fortress under the aurora. The Glacier Sovereign answers fire with a Permafrost Nova.',
          image: arena('arena_frostpeak'),
          field: '#0c1a24',
          floor: 7,
          mood: 'frost',
          hero: pyromancer,
          boss: glacierSovereign,
        },
        {
          id: 'caldera',
          name: 'Sunken Caldera',
          chapter: 'Chapter 3',
          description:
            'A bridge over a molten rift. The Obsidian Overlord splits the floor with Magma Rupture.',
          image: arena('arena_caldera'),
          field: '#210f0a',
          floor: 11,
          mood: 'molten',
          hero: golem,
          boss: obsidianOverlord,
        },
        {
          id: 'astral',
          name: 'Astral Observatory',
          chapter: 'Chapter 4',
          description:
            'A star map in a golden window. The Chrono Seraph steps out of it and calls the Starfall Beam.',
          image: arena('arena_astral'),
          field: '#0e1326',
          floor: 11,
          mood: 'stardust',
          hero: assassin,
          boss: chronoSeraph,
        },
        {
          id: 'abyss',
          name: 'Abyssal Throne',
          chapter: 'Chapter 5',
          description:
            'A cathedral with one blood-red window. The Abyssal Emperor ends the run with a Cataclysm Rift.',
          image: arena('arena_abyss'),
          field: '#1f0810',
          floor: 3,
          mood: 'abyss',
          hero: cleric,
          boss: abyssalEmperor,
        },
      ],
      heroes,
      reelSymbols,
      hybrids,
      relics: [
        relic('twin', 'Twin Lever', '1 spin in 4 brings every unit twice.'),
        relic(
          'phoenix',
          'Phoenix Feather',
          'Your Keep falls, then stands up again and burns every foe.',
        ),
        relic('gilded_reels', 'Gilded Reels', '1 spin in 5 showers you with 6 gold.'),
        relic('chalice', 'Blood Chalice', 'Units heal a quarter of their health on every kill.'),
        relic('thunder_core', 'Thunderclap Core', 'Lightning jumps to 3 more foes.'),
        relic('dice', 'Loaded Dice', 'Nudges the reels towards a triple or a hybrid.'),
      ],
      relicWall: RELIC_FILES.map((file) => reelSquad(`v12/relics/${file}.webp`)),
      footage: {
        // Cut before the end card: that one says the game is out, and it is not yet.
        video: reelSquad('v12/video/eclipse-legends-trailer-16x9.mp4'),
        poster: reelSquad('v12/video/eclipse-legends-trailer-poster.webp'),
        shots: [
          {
            image: reelSquad('v12/shots/shot1_combat.webp'),
            alt: 'Gameplay: heroes fight on the Twilight Sanctum bridge above three spinning reels',
            caption: 'Twilight Sanctum, reels rolling',
          },
          {
            image: reelSquad('v12/shots/shot5_chapters.webp'),
            alt: 'Gameplay: the Glacier Sovereign boss fight in Frostpeak, above the reels',
            caption: 'The Glacier Sovereign in Frostpeak',
          },
        ],
      },
      contents: ['5 chapters', '13 heroes', '10 hybrid fusions', '73 relics'],
      terms: 'No ads. No real-money gambling. Chapter\u00a01 will be the free demo.',
    },
  },
];
