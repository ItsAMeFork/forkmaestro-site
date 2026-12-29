import type { Game } from '../data/games';

interface SlotProps {
  url?: string;
  linkLabel: string;
  name: string;
}

/** A raised crimson key when there is a URL, otherwise a sunk status plate that cannot be pressed. */
function Slot({ url, linkLabel, name }: SlotProps) {
  if (url) {
    return (
      <a className="key key-crimson get-link" href={url} target="_blank" rel="noopener">
        {linkLabel}
      </a>
    );
  }
  return (
    <p className="plate">
      <span className="lamp" aria-hidden="true" />
      <span>
        <strong>{name}</strong> <span className="plate-status">Coming Soon</span>
      </span>
    </p>
  );
}

export function GetGame({ game }: { game: Game }) {
  return (
    <div className="get">
      <Slot url={game.demoUrl} linkLabel="Play Free Demo" name="Free Demo" />
      <Slot url={game.storeUrl} linkLabel="Get it on Google Play" name="Google Play" />
    </div>
  );
}
