# Critique: v1 to v2

Judged against a $10k indie game showcase in which REEL SQUAD is the star.

**Verdict on v1:** the desktop hero, the lever and the gold price field were already good enough. The phone hero, the text collisions, the dark units on a dark reel and the "Coming | later" box were not.

## Problems found and fixed

| # | Problem in v1 | Cause | Fix |
| --- | --- | --- | --- |
| 1 | Text ran into the "Next Releases" heading. "Look around" and "Pay once" had the same fault. | A scroll animation moved each heading down 28px while its text stayed put. It was not a margin problem. | Removed the animation. |
| 2 | "Coming / later" read as two unrelated words in an empty box. | Two separate cells. | One wide reel at rest: "Coming later" on the lit middle row, cut-off neighbours above and below. |
| 3 | Phone hero: Assassin missing, Mage tiny, dragon dominant. | The Assassin was `display: none` below 900px. | New group layout. Mage behind, Assassin and Knight side by side, smaller dragon. All four are readable. |
| 4 | Arena text looked weak on desktop. | 20px medium weight beside a 63px heading. | 24px semibold on desktop, 21px on phones. |
| 5 | The Assassin and Obsidian Overlord vanished on the reel. | Near-black sprites on a near-black window. | The reel and phone thumbnails now have a lit dusk-purple background. |
| 6 | Pink specks on the Knight's hip and leg in the hero. | Leftover chroma-key pixels in the game file. | `scripts/clean_key.py` writes a clean copy. The original is untouched. |
| 7 | The Abyssal Emperor was lost in his cavern. | Dark on dark. | He is brightened in that arena, with CSS only. |
| 8 | "Look around before the boss arrives" stood next to a boss who had already arrived. | Copy contradicted the picture. | "Pick an arena, meet its boss". |
| 9 | Arenas were listed as chapter 1, 5, 4. | Data order. | Now 1, 4, 5. |
| 10 | Roster names were centred by accident. | A leftover grid rule. | Left-aligned. |
| 11 | Two near-identical purple sections in a row. | Similar field colours. | The roster is now iron black. |
| 12 | "Relics that bend the rules" could describe any game. | Vague copy. | "Six of the 73 relics". |

## Checked and kept

- **Solid sprites:** compared with the originals on purple and gold. Same drawing; only the see-through blacks are filled. The originals fall apart on a coloured background.
- **Desktop hero layout, lever, price section and Coming Soon plates:** kept.
- **ForkMaestro:** only in the nav and footer.

## Verified on the build

- `npm run build`: 0 errors. Lint: 0 errors, 11 style warnings.
- 1440x900 and 390x844: no console errors, failed requests or broken images.
- No sideways scroll at 360, 390, 430, 768, 1024, 1440 and 1920px wide.
- No heading touches the text below it at any scroll position, on desktop, phone and with reduced motion.
- The lever and arena switch work, also with reduced motion.

The design detector gave two notes, both left as they are: the gold edge on the hero console and the small overshoot on the lever. Both are part of the slot-cabinet idea.

## Still open

- **Eclipse Lord:** his flame has hard yellow patches. That is in the game's own file, so it needs a better export from the game.
- **Short phones (about 660px high):** the Coming Soon plates fall just below the first screen. The art gets the space.
- **Not tested:** real phones, Safari, Firefox and Lighthouse. The GitHub and Patreon addresses match the brief but were not opened.
