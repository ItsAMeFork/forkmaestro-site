import { useRef } from 'react';
import type { Card, Sprite } from '../data/games';
import { useTilt } from '../fx/useTilt';
import { SpriteImage } from './SpriteImage';

interface Props {
  card: Card;
  /** Stands in for the unit while the reels roll. Null when the result is known. */
  waiting: Sprite | null;
}

/** Trading card for whoever leads the squad. The sprite floats in front of its painting. */
export function UnitCard({ card, waiting }: Props) {
  const ref = useRef<HTMLElement>(null);
  useTilt(ref, 14);

  return (
    <article className="unit-card tilt" ref={ref} data-waiting={waiting ? '' : undefined}>
      <div className="unit-window">
        <img
          className="unit-backdrop tilt-far"
          src={card.backdrop}
          alt=""
          width={960}
          height={720}
        />
        <span className="unit-dusk" />
      </div>
      {waiting ? (
        <div className="unit-art" key="waiting">
          <SpriteImage sprite={waiting} className="unit-crown" decorative />
        </div>
      ) : (
        <div className="unit-art" key={card.name} data-count={card.sprites.length}>
          {card.sprites.map((sprite) => (
            <SpriteImage key={sprite.src} sprite={sprite} mirrored={card.mirrored} />
          ))}
        </div>
      )}
      <div className="unit-text">
        <h3>{waiting ? 'Who leads?' : card.name}</h3>
        <p className="unit-role">{waiting ? 'The reels decide' : card.role}</p>
        <p>{waiting ? 'Whoever answers the lever steps into this arena.' : card.line}</p>
        {!waiting && card.stats.length > 0 && (
          <dl className="stats">
            {card.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <span className="glare" aria-hidden="true">
        <span className="glare-light" />
      </span>
    </article>
  );
}
