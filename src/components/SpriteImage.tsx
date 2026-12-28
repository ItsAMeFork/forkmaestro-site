import type { Sprite } from '../data/games';

interface Props {
  sprite: Sprite;
  className?: string;
  mirrored?: boolean;
  /** Pass true when the same sprite is already described elsewhere. */
  decorative?: boolean;
}

export function SpriteImage({ sprite, className = '', mirrored = false, decorative }: Props) {
  return (
    <span className={`sprite ${className}`} aria-hidden={decorative || undefined}>
      <img
        className={mirrored ? 'mirrored' : undefined}
        src={sprite.src}
        alt={decorative ? '' : sprite.alt}
        width={sprite.width}
        height={sprite.height}
        draggable={false}
      />
    </span>
  );
}
