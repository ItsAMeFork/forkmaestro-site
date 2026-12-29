import type { Sprite } from '../data/games';

interface Props {
  sprite: Sprite;
  className?: string;
  /** Pass true when the same sprite is already described elsewhere. */
  decorative?: boolean;
  lazy?: boolean;
}

export function SpriteImage({ sprite, className = '', decorative, lazy }: Props) {
  return (
    <span className={`sprite ${className}`} aria-hidden={decorative || undefined}>
      <img
        src={sprite.src}
        alt={decorative ? '' : sprite.alt}
        width={sprite.width}
        height={sprite.height}
        loading={lazy ? 'lazy' : undefined}
        draggable={false}
      />
    </span>
  );
}
