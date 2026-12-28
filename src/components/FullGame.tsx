import type { Game, Showcase } from '../data/games';
import { GetGame } from './GetGame';

export function FullGame({ game, showcase }: { game: Game; showcase: Showcase }) {
  return (
    <section id="price" className="section price" aria-labelledby="price-title">
      <div className="wrap price-grid">
        <div data-reveal>
          <h2 id="price-title">
            <span className="price-tag">{game.price}</span> Pay once, play all of it
          </h2>
          <ul className="contents">
            {showcase.contents.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="terms">{showcase.terms}</p>
        </div>
        <div className="tray" data-reveal>
          <h3>{showcase.relicsTitle}</h3>
          <ul className="relics" data-reveal-group>
            {showcase.relics.map((relic) => (
              <li key={relic.name}>
                <img src={relic.image} alt="" width={128} height={128} loading="lazy" />
                <span>
                  <strong>{relic.name}</strong>
                  {relic.effect}
                </span>
              </li>
            ))}
          </ul>
          <GetGame game={game} />
        </div>
      </div>
    </section>
  );
}
