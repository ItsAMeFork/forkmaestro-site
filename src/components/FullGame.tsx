import type { Game, Showcase } from '../data/games';
import { GetGame } from './GetGame';

export function FullGame({ game, showcase }: { game: Game; showcase: Showcase }) {
  return (
    <section id="price" className="section price" aria-labelledby="price-title">
      <div className="wrap">
        <div className="price-plate forged" data-reveal>
          <div className="price-offer">
            <h2 id="price-title">
              <span className="price-tag">{game.price}</span> Pay once, play all of it
            </h2>
            <ul className="contents">
              {showcase.contents.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="game-description">
              Eclipse Legends is a dark-fantasy slot auto-battler. Pull the lever, send your heroes
              onto the battlefield, and fuse them into powerful hybrids to defeat the Eclipse Lord.
            </p>
            <p className="terms">{showcase.terms}</p>
          </div>
          <div className="price-art">
            <img
              src={game.image}
              alt="Eclipse Legends key art: a flaming paladin and an assassin face the Eclipse Lord under a black sun"
              width={1024}
              height={500}
              loading="lazy"
            />
            <GetGame game={game} />
          </div>
        </div>
      </div>
    </section>
  );
}
