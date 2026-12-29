import type { Hero, Showcase } from '../data/games';
import { HybridCard } from './HybridCard';

export function Hybrids({ showcase }: { showcase: Showcase }) {
  const { heroes, hybrids } = showcase;
  const parentsOf = (ids: string[]) =>
    ids.map((id) => heroes.find((hero) => hero.id === id)).filter((hero): hero is Hero => !!hero);

  return (
    <section id="hybrids" className="section hybrids" aria-labelledby="hybrids-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 id="hybrids-title">Two heroes in, one hybrid out</h2>
          <p>Land the right pair side by side and they fuse. There are ten recipes.</p>
        </div>
        <ul className="hybrid-grid" data-reveal-group>
          {hybrids.map((hybrid) => (
            <li key={hybrid.id}>
              <HybridCard hybrid={hybrid} parents={parentsOf([hybrid.a, hybrid.b])} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
