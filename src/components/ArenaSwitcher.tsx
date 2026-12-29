import { type CSSProperties, useEffect, useRef, useState } from 'react';
import type { Arena } from '../data/games';
import { startArenaFx } from '../fx/arenaFx';
import { useReducedMotion } from '../fx/motion';
import { useTilt } from '../fx/useTilt';
import { SpriteImage } from './SpriteImage';

export function ArenaSwitcher({ arenas }: { arenas: Arena[] }) {
  const [activeId, setActiveId] = useState(arenas[0]?.id);
  const active = arenas.find((arena) => arena.id === activeId) ?? arenas[0];
  const mood = active?.mood ?? 'twilight';

  const reduced = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fx = useRef<ReturnType<typeof startArenaFx>>(null);
  const latestMood = useRef(mood);
  useTilt(frame, 5);

  useEffect(() => {
    if (!canvas.current) return;
    fx.current = startArenaFx(canvas.current, latestMood.current, reduced);
    return () => fx.current?.dispose();
  }, [reduced]);

  useEffect(() => {
    latestMood.current = mood;
    fx.current?.setMood(mood);
  }, [mood]);

  if (!active) return null;

  return (
    <section
      id="arenas"
      className="section arenas"
      style={{ backgroundColor: active.field }}
      aria-labelledby="arenas-title"
    >
      <div className="wrap arenas-grid">
        <div className="arenas-intro" data-reveal>
          <h2 id="arenas-title">Five chapters, five bosses</h2>
          <p className="arenas-text" aria-live="polite">
            {active.description}
          </p>
        </div>

        <fieldset className="arena-keys" data-reveal>
          <legend className="sr-only">Choose an arena</legend>
          {arenas.map((arena) => (
            <button
              key={arena.id}
              type="button"
              className="key arena-key"
              aria-pressed={arena === active}
              onClick={() => setActiveId(arena.id)}
            >
              <img src={arena.image} alt="" width={96} height={72} loading="lazy" />
              <span>
                <span className="key-name">{arena.name}</span>
                <span className="key-note">{arena.chapter}</span>
              </span>
            </button>
          ))}
        </fieldset>

        <div className="arena-place" data-reveal>
          <div className="arena-frame forged tilt" ref={frame}>
            <div className="arena-window">
              {arenas.map((arena) => (
                <div
                  key={arena.id}
                  className="arena-view"
                  data-arena={arena.id}
                  data-active={arena === active || undefined}
                  aria-hidden={arena !== active}
                >
                  <img
                    className="arena-painting"
                    src={arena.image}
                    alt={`${arena.name} arena`}
                    width={960}
                    height={720}
                    loading="lazy"
                  />
                </div>
              ))}
              <canvas className="arena-fx" ref={canvas} />
              <span className="glare" aria-hidden="true">
                <span className="glare-light" />
              </span>
            </div>
            {/* The cast stands outside the clipped window, so it can step out of the painting. */}
            {arenas.map((arena) => (
              <div
                key={arena.id}
                className="arena-cast"
                data-arena={arena.id}
                data-active={arena === active || undefined}
                aria-hidden={arena !== active}
                style={{ '--floor': `${arena.floor}%` } as CSSProperties}
              >
                <SpriteImage sprite={arena.boss} className="arena-boss" lazy />
                <SpriteImage sprite={arena.hero} className="arena-hero" lazy />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
