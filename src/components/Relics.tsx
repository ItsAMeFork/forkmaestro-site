import type { Showcase } from '../data/games';

export function Relics({ showcase }: { showcase: Showcase }) {
  return (
    <section className="section relic-room" aria-labelledby="relics-title">
      <div className="wrap relic-grid">
        <div data-reveal>
          <h2 id="relics-title">73 relics to bend the odds</h2>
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
        </div>
        <div
          className="relic-wall forged"
          role="img"
          aria-label="All 73 relics from the game"
          data-reveal
        >
          {showcase.relicWall.map((image) => (
            <img key={image} src={image} alt="" width={128} height={128} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  );
}
