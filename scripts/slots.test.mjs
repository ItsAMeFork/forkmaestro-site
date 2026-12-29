import assert from 'node:assert/strict';
import { test } from 'node:test';
import { evaluate, fusionRow, roll } from '../src/lib/slots.ts';

const S = {
  knight: { id: 'knight', name: 'Knight', kind: 'unit' },
  mage: { id: 'storm-mage', name: 'Storm Mage', kind: 'unit' },
  assassin: { id: 'assassin', name: 'Assassin', kind: 'unit' },
  dragon: { id: 'dragon', name: 'Cinder Dragon', kind: 'boss' },
  crown: { id: 'crown', name: 'Wild Crown', kind: 'wild' },
  skull: { id: 'skull', name: 'Cursed Skull', kind: 'curse' },
  relic: { id: 'relic', name: 'Gilded Reels', kind: 'relic' },
};
const fusions = [{ a: 'knight', b: 'storm-mage', name: 'Storm Paladin' }];
const play = (...row) => evaluate(row, fusions);

test('three of a kind is a triple, for every kind', () => {
  for (const s of Object.values(S)) assert.equal(play(s, s, s).kind, 'triple');
});
test('a crown completes a unit triple, not a boss or relic triple', () => {
  assert.equal(play(S.knight, S.crown, S.knight).title, 'Triple Knight!');
  assert.equal(play(S.crown, S.crown, S.mage).lead, 'storm-mage');
  assert.equal(play(S.dragon, S.crown, S.dragon).kind, 'plain');
  assert.equal(play(S.relic, S.crown, S.relic).kind, 'plain');
});
test('Storm Paladin needs neighbours, in either order', () => {
  assert.deepEqual(play(S.knight, S.mage, S.dragon).reels, [0, 1]);
  assert.deepEqual(play(S.dragon, S.mage, S.knight).reels, [1, 2]);
  assert.equal(play(S.knight, S.dragon, S.mage).kind, 'plain');
  assert.equal(play(S.knight, S.knight, S.dragon).kind, 'plain');
});
test('a cursed skull never completes or fuses anything, but it does get a mention', () => {
  assert.equal(play(S.knight, S.skull, S.knight).kind, 'plain');
  assert.equal(play(S.knight, S.skull, S.mage).kind, 'plain');
  assert.match(play(S.knight, S.assassin, S.skull).text, /Ambush Raider/);
  assert.equal(play(S.skull, S.relic, S.crown).lead, 'skull');
});
test('every possible row has a lead that landed, a title and a text', () => {
  const all = Object.values(S);
  for (const a of all)
    for (const b of all)
      for (const c of all) {
        const out = play(a, b, c);
        assert.ok([a.id, b.id, c.id].includes(out.lead), `${a.id} ${b.id} ${c.id}`);
        assert.ok(out.title && out.text);
      }
});
test('rolls only return known symbols, and a fusion row always fuses', () => {
  const all = Object.values(S);
  const byId = (id) => all.find((s) => s.id === id);
  for (let i = 0; i < 2000; i++) {
    const row = roll(all, fusions).map(byId);
    assert.equal(row.filter(Boolean).length, 3);
    const fused = fusionRow(fusions[0], 'dragon').map(byId);
    assert.equal(evaluate(fused, fusions).kind, 'fusion');
  }
});
