/** Rules of the reel toy. They follow the game: crowns are wild, fusions need neighbours. */
export type SymbolKind = 'unit' | 'boss' | 'curse' | 'relic' | 'wild';

export interface SlotSymbol {
  id: string;
  name: string;
  kind: SymbolKind;
}

export interface Fusion {
  a: string;
  b: string;
  name: string;
}

export interface Outcome {
  kind: 'triple' | 'fusion' | 'plain';
  /** Symbol shown on the unit card. */
  lead: string;
  fusion?: Fusion;
  /** Reels that take part in the win. */
  reels: number[];
  title: string;
  text: string;
}

const list = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;

export function evaluate(row: SlotSymbol[], fusions: Fusion[]): Outcome {
  const units = row.filter((s) => s.kind === 'unit');
  const bosses = row.filter((s) => s.kind === 'boss');
  const curse = row.find((s) => s.kind === 'curse');
  const crowns = row.filter((s) => s.kind === 'wild');
  const first = row[0] as SlotSymbol;
  const all = [0, 1, 2];

  if (crowns.length === 3) {
    return {
      kind: 'triple',
      lead: 'crown',
      reels: all,
      title: 'Triple crown!',
      text: 'Three wilds in a row. The game pays them out as a Knight champion.',
    };
  }
  const unit = units[0];
  if (unit && units.length + crowns.length === 3 && units.every((s) => s.id === unit.id)) {
    return {
      kind: 'triple',
      lead: unit.id,
      reels: all,
      title: `Triple ${unit.name}!`,
      text: crowns.length
        ? `The crown is wild, so a golden ${unit.name} champion joins the fight.`
        : `Three in a row. A golden ${unit.name} champion joins the fight.`,
    };
  }
  if (row.every((s) => s.id === first.id)) {
    return {
      kind: 'triple',
      lead: first.id,
      reels: all,
      title: `Triple ${first.name}!`,
      text:
        first.kind === 'boss'
          ? 'Three at once. In the game you only have to face one.'
          : first.kind === 'curse'
            ? 'Three curses in a row. In the game, each one calls an Ambush Raider.'
            : 'Three in a row. Your Keep has never looked richer.',
    };
  }
  for (const left of [0, 1]) {
    const pair = [row[left]?.id, row[left + 1]?.id];
    const fusion = fusions.find((f) => pair.includes(f.a) && pair.includes(f.b));
    if (fusion) {
      return {
        kind: 'fusion',
        lead: fusion.a,
        fusion,
        reels: [left, left + 1],
        title: `${fusion.name}!`,
        text: `${row[left]?.name} and ${row[left + 1]?.name} landed side by side and fused.`,
      };
    }
  }

  const plain: Pick<Outcome, 'kind' | 'reels'> = { kind: 'plain', reels: [] };
  const twin = units.find((s, i) => units.some((other, j) => j > i && other.id === s.id));
  if (twin) {
    return {
      ...plain,
      lead: twin.id,
      title: `Two of a kind`,
      text: `One more ${twin.name} or a crown makes a triple.`,
    };
  }
  if (unit) {
    const names = units.map((s) => s.name);
    const boss = bosses[0];
    return {
      ...plain,
      lead: unit.id,
      title: units.length === 3 ? 'Full squad' : `${list(names)}`,
      text: boss
        ? `${boss.name} is waiting for ${units.length > 1 ? 'them' : 'you'}.`
        : curse
          ? `The ${curse.name} calls an Ambush Raider. ${units.length > 1 ? 'They' : list(names)} will have to deal with it.`
          : units.length === 3
            ? `${list(names)} all fight for you.`
            : `${units.length > 1 ? 'They fight' : 'Ready to fight'} for you. Pull again for more.`,
    };
  }
  const boss = bosses[0];
  return {
    ...plain,
    lead: (boss ?? curse ?? row.find((s) => s.kind === 'relic') ?? first).id,
    title: boss ? 'Boss ambush' : curse ? 'Ambush' : 'All treasure',
    text: 'Nobody showed up to fight for you. Pull again.',
  };
}

const PLAIN_CHANCE = 0.42;

/** Picks three symbols. A toy should pay out often: about six pulls in ten hit something. */
export function roll(symbols: SlotSymbol[], fusions: Fusion[], random = Math.random): string[] {
  const any = (from: SlotSymbol[]) => (from[Math.floor(random() * from.length)] as SlotSymbol).id;
  const luck = random();
  const fusion = fusions[Math.floor(random() * fusions.length)];

  if (luck < PLAIN_CHANCE || !fusion) return [any(symbols), any(symbols), any(symbols)];
  if (luck < 0.74) return fusionRow(fusion, any(symbols), random);
  const id = any(symbols.filter((s) => s.kind !== 'wild'));
  const row = [id, id, id];
  const crown = symbols.find((s) => s.kind === 'wild');
  const isUnit = symbols.find((s) => s.id === id)?.kind === 'unit';
  if (crown && isUnit && random() < 0.35) row[Math.floor(random() * 3)] = crown.id;
  return row;
}

export function fusionRow(fusion: Fusion, third: string, random = Math.random): string[] {
  const pair = random() < 0.5 ? [fusion.a, fusion.b] : [fusion.b, fusion.a];
  return random() < 0.5 ? [...pair, third] : [third, ...pair];
}
