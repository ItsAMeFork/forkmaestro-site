import type { Game } from '../data/games';
import { GetGame } from './GetGame';

/** Released games after the featured one, then the empty slot for the next. */
export function Releases({ games }: { games: Game[] }) {
  return (
    <section className="section releases" aria-labelledby="releases-title">
      <div className="wrap">
        {games.map((game) => (
          <article className="release" key={game.id}>
            <img src={game.image} alt="" loading="lazy" />
            <div>
              <h3>{game.title}</h3>
              <p>
                {game.genre}. {game.tagline}
              </p>
              <GetGame game={game} />
            </div>
          </article>
        ))}
        <div className="next">
          <div data-reveal>
            <h2 id="releases-title">Next Releases</h2>
            <p>The next game takes this slot on the day you can play it.</p>
          </div>
          <div className="reel-lip forged" data-reveal>
            <p className="next-reel" data-text="Coming later">
              Coming later
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
