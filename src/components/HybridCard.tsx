import { type CSSProperties, useRef } from 'react';
import type { Hero, Hybrid } from '../data/games';
import { useTilt } from '../fx/useTilt';
import { SpriteImage } from './SpriteImage';

/** One recipe: two medallions that slide together, and the hybrid that steps out of the frame. */
export function HybridCard({ hybrid, parents }: { hybrid: Hybrid; parents: Hero[] }) {
  const ref = useRef<HTMLElement>(null);
  useTilt(ref, 12);

  return (
    <article className="hybrid tilt" ref={ref} style={{ '--glow': hybrid.glow } as CSSProperties}>
      <span className="hybrid-light" aria-hidden="true" />
      <SpriteImage sprite={hybrid.sprite} className="hybrid-art" lazy />
      <div className="hybrid-recipe" aria-hidden="true">
        {parents.map((parent) => (
          <img key={parent.id} src={parent.icon} alt="" width={128} height={128} loading="lazy" />
        ))}
      </div>
      <h3>{hybrid.name}</h3>
      <p className="hybrid-parents">{parents.map((parent) => parent.name).join(' + ')}</p>
      <p className="hybrid-line">{hybrid.line}</p>
      <span className="glare" aria-hidden="true">
        <span className="glare-light" />
      </span>
    </article>
  );
}
