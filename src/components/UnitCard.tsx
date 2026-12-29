import { useRef } from 'react';
import type { Card } from '../data/games';
import { useTilt } from '../fx/useTilt';
import { SpriteImage } from './SpriteImage';

interface Props {
  card: Card;
  /** Medallion that stands in while the reels roll. Null when the result is known. */
  waiting: string | null;
}

/** Hero card for whoever leads the squad. Hybrids float in front of their arena. */
export function UnitCard({ card, waiting }: Props) {
  const ref = useRef<HTMLElement>(null);
  useTilt(ref, 14);

  return (
    <article className="unit-card forged tilt" ref={ref} data-waiting={waiting ? '' : undefined}>
      <div className="unit-window">
        <img
          className="unit-backdrop tilt-far"
          key={card.backdrop}
          src={card.backdrop}
          alt={card.kind === 'portrait' ? `Portrait of the ${card.name}` : ''}
          data-kind={card.kind}
        />
        <span className="unit-dusk" />
      </div>
      {waiting ? (
        <div className="unit-art" key="waiting">
          <img className="unit-medal unit-crown" src={waiting} alt="" width={128} height={128} />
        </div>
      ) : (
        card.sprite && (
          <div className="unit-art" key={card.name}>
            {card.kind === 'hybrid' ? (
              <SpriteImage sprite={card.sprite} />
            ) : (
              <img className="unit-medal" src={card.sprite.src} alt="" width={128} height={128} />
            )}
          </div>
        )
      )}
      <div className="unit-text">
        <h3>{waiting ? 'Who leads?' : card.name}</h3>
        <p className="unit-role">{waiting ? 'The reels decide' : card.role}</p>
        <p>{waiting ? 'Whoever answers the lever takes this card.' : card.line}</p>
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
