import type { Showcase } from '../data/games';

export function Footage({ showcase }: { showcase: Showcase }) {
  const { video, poster, shots } = showcase.footage;
  return (
    <section className="section footage" aria-labelledby="footage-title">
      <div className="wrap">
        <h2 id="footage-title" data-reveal>
          See a run in motion
        </h2>
        <div className="footage-row">
          <figure className="footage-film" data-reveal>
            <div className="screen forged">
              {/* biome-ignore lint/a11y/useMediaCaption: music only, nobody speaks */}
              <video
                src={video}
                poster={poster}
                width={1280}
                height={720}
                controls
                playsInline
                preload="none"
                aria-label="Eclipse Legends gameplay trailer, 34 seconds, music only"
              />
            </div>
            <figcaption>Gameplay trailer, 34 seconds, with music</figcaption>
          </figure>
          {shots.map((shot) => (
            <figure className="footage-shot" key={shot.image} data-reveal>
              <div className="screen forged">
                <img src={shot.image} alt={shot.alt} width={720} height={1280} loading="lazy" />
              </div>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
