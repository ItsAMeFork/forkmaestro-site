# V3: what was added and where

No new packages. CSS 3D and 2D canvas do everything, so three.js was not needed.

| What you see | Where |
| --- | --- |
| Hero on six depth planes that tilt with the mouse, drift when idle and shift with scroll | `src/fx/heroStage.ts`, `src/components/Hero.tsx` |
| Portal vortex, dragon embers and firelight, lightning on the staff, torch sparks, mist | `src/fx/heroStage.ts`, `src/fx/particles.ts` |
| Three 3D drums, Spin key, lever, slam, coins, flash, lamps | `src/components/SlotMachine.tsx` (replaces `Roster.tsx`), `src/fx/burst.ts` |
| Rules of the reels, with tests (`npm test`) | `src/lib/slots.ts`, `scripts/slots.test.mjs` |
| Unit card with tilt, light sweep and floating sprite | `src/components/UnitCard.tsx`, `src/fx/useTilt.ts` |
| Arena crossfade, arena particles, tilting frame | `src/components/ArenaSwitcher.tsx`, `src/fx/arenaFx.ts` |
| Staggered scroll reveals | `src/fx/useReveal.ts`, `data-reveal` in the components |
| Reduced motion, pausing off screen and in hidden tabs | `src/fx/motion.ts` |

## Reel facts

- Taken from the game: Storm Paladin (Knight next to Storm Mage, 175 health, 22 damage), the crown as a wild that completes unit triples, three crowns counting as a Knight.
- Only on this site: bosses and relics on the reels, and the odds. About six pulls in ten hit something, and the first pull is always a Storm Paladin. Change this in `roll()` and `spin()`.
- The pictures on the drums are `reelSymbols` in `src/data/games.ts`. There must be exactly eight.

## Choices that differ from the brief

- The hero planes do not share one `preserve-3d` parent. Each plane gets the same camera in its own transform. It looks the same, but without a graphics card the frame rate went from about 10 to 45 fps. The drums, card and arena frame do use `preserve-3d`.
- The title slides but does not rotate, so its edges stay sharp.

## Polish pass

| Problem | Now | Where |
| --- | --- | --- |
| Previous unit showed as a ghost while the reels rolled | The arena goes dark, the crown pulses and the card asks "Who leads?" The new unit steps in at full strength, without a fade | `UnitCard.tsx`, `.unit-dusk` and `.unit-crown` in `styles.css` |
| Card tilt hard to see, grey glare | 14 degrees instead of 9, sprite 110px in front instead of 60, painting slides the other way, soft gold sweep behind the sprite | `useTilt.ts`, `UnitCard.tsx`, `.glare-light` |
| Hero depth hard to see | Each plane also slides: from edge to edge the sky moves about 109px left and the Knight about 108px right | `PLANES` in `heroStage.ts` |
| Little movement on phones | The scene looks around by itself (sky about 57px, Knight about 56px), stronger scroll drift, 6px breathing | `pose()` in `heroStage.ts`, `breathe` |
| Win was over too quickly | 1.3s flash, glowing winning pictures, more and larger coins that stay up for 1.2 to 2.2s | `SlotMachine.tsx`, `burst.ts`, `win-light` |

Measured without a graphics card: 54 fps at 1440x900 and 61 fps at 390x844.

## Not tested

Real phones, Safari, Firefox, and frame rate on a real graphics card.
