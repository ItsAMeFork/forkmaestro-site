import { useEffect, useMemo, useRef, useState } from 'react';
import type { Card, ReelSymbol, Showcase } from '../data/games';
import { type Burst, createBurst } from '../fx/burst';
import { useReducedMotion } from '../fx/motion';
import { evaluate, fusionRow, type Outcome, roll } from '../lib/slots';
import { UnitCard } from './UnitCard';

const FACES = 8; // Pictures per drum. styles.css places them 45 degrees apart.
const STEP = 360 / FACES;
const REELS = [0, 1, 2];
const START = ['assassin', 'knight', 'crown'];

/** Seconds until each reel slams home, and how far it travels. */
const STOPS = [1.05, 1.55, 2.15];
const TURNS = [3, 5, 7];
const SPIN_UP = 0.28;
const SETTLE = 0.42;

/** Reel position (in pictures) after `t` seconds: spin up, run flat out, slam, bounce. */
function reelAt(t: number, from: number, to: number, stop: number) {
  if (t >= stop + SETTLE) return to;
  if (t >= stop) {
    const after = t - stop;
    return to + 0.2 * Math.exp(-9 * after) * Math.sin(24 * after);
  }
  const speed = (to - from) / (stop - SPIN_UP / 2);
  return t < SPIN_UP ? from + (speed * t * t) / (2 * SPIN_UP) : from + speed * (t - SPIN_UP / 2);
}

/** Vertical smear of a sprite, painted once: motion blur without a live filter. */
function useSmears(symbols: ReelSymbol[]) {
  const [smears, setSmears] = useState<Record<string, string>>({});
  useEffect(() => {
    let alive = true;
    for (const { id, sprite, kind } of symbols) {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 96;
        const ctx = canvas.getContext('2d');
        if (!ctx || !alive) return;
        if (kind === 'boss') {
          ctx.translate(96, 0);
          ctx.scale(-1, 1);
        }
        const height = (96 * image.height) / image.width;
        for (let i = -22; i <= 22; i++) {
          ctx.globalAlpha = 0.13 * (1 - Math.abs(i) / 24);
          ctx.drawImage(image, 0, (96 - height) / 2 + i * 1.5, 96, height);
        }
        // Fade out towards the top and bottom, so one picture runs into the next.
        const ends = ctx.createLinearGradient(0, 0, 0, 96);
        ends.addColorStop(0, 'transparent');
        ends.addColorStop(0.3, '#000');
        ends.addColorStop(0.7, '#000');
        ends.addColorStop(1, 'transparent');
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'destination-in';
        ctx.fillStyle = ends;
        ctx.fillRect(0, 0, 96, 96);
        setSmears((all) => ({ ...all, [id]: canvas.toDataURL() }));
      };
      image.src = sprite.src;
    }
    return () => {
      alive = false;
    };
  }, [symbols]);
  return smears;
}

interface Result {
  kind: Outcome['kind'];
  title: string;
  text: string;
  card: Card;
}

export function SlotMachine({ showcase }: { showcase: Showcase }) {
  const { reelSymbols: symbols, fusions, roster } = showcase;
  const reduced = useReducedMotion();
  const smears = useSmears(symbols);
  const indexOf = (id: string) =>
    Math.max(
      0,
      symbols.findIndex((s) => s.id === id),
    );
  const knight = symbols[0] as ReelSymbol;
  const crown = symbols[indexOf('crown')] as ReelSymbol;

  const [spinning, setSpinning] = useState(false);
  const [picked, setPicked] = useState<string | null>(knight.id);
  const [result, setResult] = useState<Result>({
    kind: 'plain',
    title: 'Three reels, one squad',
    text: 'Line up three of a kind, or land a Knight next to a Storm Mage.',
    card: knight.card,
  });

  const cabinet = useRef<HTMLDivElement>(null);
  const flash = useRef<HTMLSpanElement>(null);
  const windows = useRef<(HTMLDivElement | null)[]>([]);
  const drums = useRef<(HTMLDivElement | null)[]>([]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const burst = useRef<Burst | null>(null);
  const positions = useRef(START.map(indexOf));
  const pulls = useRef(0);
  const raf = useRef(0);

  // The first paint already has the right faces up front; after that the drums move by script.
  const startAngles = useMemo(
    () =>
      START.map(
        (id) =>
          -STEP *
          Math.max(
            0,
            symbols.findIndex((s) => s.id === id),
          ),
      ),
    [symbols],
  );

  useEffect(() => {
    if (canvas.current) burst.current = createBurst(canvas.current);
    return () => {
      burst.current?.dispose();
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const turn = (reel: number, position: number) => {
    positions.current[reel] = position;
    const drum = drums.current[reel];
    if (drum) drum.style.transform = drumTransform(-STEP * position);
  };

  const light = (reels: number[], kind: Outcome['kind'] | 'off') => {
    if (cabinet.current) cabinet.current.dataset.result = kind;
    for (const reel of REELS) {
      const faces = drums.current[reel]?.children ?? [];
      const up = (((positions.current[reel] ?? 0) % FACES) + FACES) % FACES;
      Array.from(faces).forEach((face, i) => {
        face.toggleAttribute('data-won', reels.includes(reel) && i === Math.round(up));
      });
    }
  };

  /** Rolls reels to new pictures. Resolves through `done` once the last one has settled. */
  const run = (
    moves: { reel: number; to: number; stop: number }[],
    done: () => void,
    fast: boolean,
  ) => {
    const from = [...positions.current];
    const landed = new Set<number>();
    const start = performance.now();
    const end = Math.max(...moves.map((move) => move.stop)) + SETTLE;
    let told = false;
    cancelAnimationFrame(raf.current);

    const tick = (now: number) => {
      const t = Math.max(0, (now - start) / 1000);
      for (const { reel, to, stop } of moves) {
        turn(reel, reelAt(t, from[reel] ?? 0, to, stop));
        drums.current[reel]?.toggleAttribute('data-fast', fast && t > SPIN_UP * 0.6 && t < stop);
        if (t < stop || landed.has(reel)) continue;
        landed.add(reel);
        const slot = windows.current[reel];
        if (slot) burst.current?.slam(slot);
        shake(fast ? 3 + reel * 2 : 2);
      }
      if (!told && landed.size === moves.length) {
        told = true;
        done();
      }
      if (t < end) {
        raf.current = requestAnimationFrame(tick);
        return;
      }
      // Fold the position back into one turn, so numbers never grow.
      for (const { reel, to } of moves) turn(reel, to % FACES);
    };
    raf.current = requestAnimationFrame(tick);
  };

  /** The cabinet takes the hit, not the page. */
  const shake = (force: number) => {
    cabinet.current?.animate(
      [
        { transform: 'translate3d(0, 0, 0)' },
        { transform: `translate3d(${force * -0.4}px, ${force}px, 0)`, offset: 0.18 },
        { transform: `translate3d(${force * 0.4}px, ${force * -0.5}px, 0)`, offset: 0.45 },
        { transform: `translate3d(0, ${force * 0.25}px, 0)`, offset: 0.72 },
        { transform: 'translate3d(0, 0, 0)' },
      ],
      { duration: 260, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
    );
  };

  const settle = (ids: string[]) => {
    const row = ids.map((id) => symbols[indexOf(id)] as ReelSymbol);
    const outcome = evaluate(row, fusions);
    const fused = fusions.find((f) => f.name === outcome.fusion?.name);
    const lead = symbols[indexOf(outcome.lead)] as ReelSymbol;
    setSpinning(false);
    setPicked(fused ? null : lead.id);
    setResult({ ...outcome, card: fused?.card ?? lead.card });
    // Positions are final numbers here, even while the last reel still bounces.
    ids.forEach((id, reel) => {
      positions.current[reel] = indexOf(id);
    });
    light(outcome.reels, outcome.kind);
    if (outcome.kind === 'plain' || reduced) return;
    burst.current?.win(
      outcome.reels.map((reel) => windows.current[reel]).filter((el) => el !== null) as Element[],
      outcome.kind,
    );
    shake(outcome.kind === 'triple' ? 11 : 8);
    // One flash that holds: a hit of light, then a slow afterglow.
    flash.current?.animate(
      [
        { opacity: 0 },
        { opacity: 0.75, offset: 0.07 },
        { opacity: 0.3, offset: 0.4 },
        { opacity: 0 },
      ],
      { duration: 1300 },
    );
  };

  const spin = () => {
    if (spinning) return;
    // The first pull always shows the fusion, because that is the idea of the game.
    const fusion = fusions[0];
    const ids =
      pulls.current++ === 0 && fusion ? fusionRow(fusion, 'cinder-dragon') : roll(symbols, fusions);
    if (reduced) {
      ids.forEach((id, reel) => {
        turn(reel, indexOf(id));
      });
      settle(ids);
      return;
    }
    setSpinning(true);
    setPicked(null);
    light([], 'off');
    const moves = ids.map((id, reel) => {
      const now = Math.round(positions.current[reel] ?? 0);
      const ahead = (indexOf(id) - (now % FACES) + FACES) % FACES;
      return {
        reel,
        to: now + (TURNS[reel] ?? 3) * FACES + ahead,
        stop: STOPS[reel] ?? 1,
      };
    });
    run(moves, () => settle(ids), true);
  };

  const choose = (id: string) => {
    if (spinning) return;
    const symbol = symbols[indexOf(id)] as ReelSymbol;
    cancelAnimationFrame(raf.current);
    REELS.forEach((reel) => {
      turn(reel, Math.round(positions.current[reel] ?? 0) % FACES);
    });
    light([], 'off');
    setPicked(id);
    setResult({ kind: 'plain', title: symbol.name, text: symbol.card.role, card: symbol.card });
    const now = positions.current[1] ?? 0;
    const ahead = (indexOf(id) - now + FACES) % FACES;
    if (!ahead) return;
    if (reduced) turn(1, indexOf(id));
    else run([{ reel: 1, to: now + ahead, stop: 0.36 }], () => {}, false);
  };

  return (
    <section id="squad" className="section roster" aria-labelledby="squad-title">
      <div className="wrap roster-grid">
        <h2 id="squad-title" data-reveal>
          Pull the lever and see who shows up
        </h2>

        <div className="cabinet-place" data-reveal>
          <div className="cabinet" ref={cabinet} data-result="off">
            <div className="bulbs" aria-hidden="true">
              {Array.from({ length: 13 }, (_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: a fixed row of identical lamps
                <span key={i} style={{ animationDelay: `${(i % 4) * 110}ms` }} />
              ))}
            </div>
            <div className="reels" aria-hidden="true">
              {REELS.map((reel) => (
                <div
                  className="reel"
                  key={reel}
                  ref={(el) => {
                    windows.current[reel] = el;
                  }}
                >
                  <div
                    className="drum"
                    ref={(el) => {
                      drums.current[reel] = el;
                    }}
                    style={{ transform: drumTransform(startAngles[reel] ?? 0) }}
                  >
                    {symbols.map((symbol, i) => (
                      <div
                        className="face"
                        key={symbol.id}
                        data-kind={symbol.kind}
                        style={{
                          transform: `rotateX(${i * STEP}deg) translateZ(var(--radius))`,
                        }}
                      >
                        <img
                          className={symbol.kind === 'boss' ? 'face-art mirrored' : 'face-art'}
                          src={symbol.sprite.src}
                          alt=""
                          width={symbol.sprite.width}
                          height={symbol.sprite.height}
                          draggable={false}
                        />
                        {smears[symbol.id] && (
                          <img className="face-smear" src={smears[symbol.id]} alt="" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <span className="flash" ref={flash} />
            </div>
            <button
              type="button"
              className="lever"
              data-pulled={spinning || undefined}
              aria-disabled={spinning}
              onClick={spin}
            >
              <span className="lever-slot" aria-hidden="true">
                <span className="lever-arm" />
              </span>
              <span className="lever-label">Pull</span>
            </button>
            <div className="deck">
              <div className="readout" role="status" data-kind={spinning ? 'off' : result.kind}>
                <p className="readout-title" key={`${pulls.current}-${spinning}-${result.title}`}>
                  {spinning ? 'Rolling' : result.title}
                </p>
                <p className="readout-text">{spinning ? 'Who is it going to be?' : result.text}</p>
              </div>
              <button
                type="button"
                className="key key-gold spin"
                aria-disabled={spinning}
                onClick={spin}
              >
                Spin
              </button>
            </div>
            <canvas className="cabinet-fx" ref={canvas} />
          </div>
        </div>

        <div className="unit-place" data-reveal>
          <UnitCard card={result.card} waiting={spinning ? crown.sprite : null} />
        </div>

        <fieldset className="roster-names" data-reveal>
          <legend className="sr-only">Choose a unit or boss to read about</legend>
          {roster.map((item) => (
            <button
              key={item.id}
              type="button"
              className="key roster-name"
              aria-label={item.name}
              aria-pressed={item.id === picked}
              onClick={() => choose(item.id)}
            >
              <img
                className={item.isBoss ? 'mirrored' : undefined}
                src={item.sprite.src}
                alt=""
                width={item.sprite.width}
                height={item.sprite.height}
              />
              <span>{item.name}</span>
            </button>
          ))}
        </fieldset>
      </div>
    </section>
  );
}

function drumTransform(degrees: number) {
  return `translateZ(calc(var(--radius) * -1)) rotateX(${degrees.toFixed(2)}deg)`;
}
