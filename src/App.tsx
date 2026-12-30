import { useState } from 'react';
import { ArenaSwitcher } from './components/ArenaSwitcher';
import { Footage } from './components/Footage';
import { Footer } from './components/Footer';
import { FullGame } from './components/FullGame';
import { Hero } from './components/Hero';
import { Hybrids } from './components/Hybrids';
import { Nav } from './components/Nav';
import { Releases } from './components/Releases';
import { Relics } from './components/Relics';
import { SlotMachine } from './components/SlotMachine';
import { releasedGames } from './data/games';
import { useReveal } from './fx/useReveal';

function FriendInvite() {
  const [code] = useState(() => {
    const value = new URLSearchParams(window.location.search).get('addfriend') ?? '';
    return /^[A-Za-z0-9]{4,16}$/.test(value) ? value.toUpperCase() : '';
  });
  if (!code) return null;
  return (
    <aside className="invite-banner" role="status">
      A friend invited you to Eclipse Legends. Add them in the game with Friend Code{' '}
      <strong>{code}</strong>.
    </aside>
  );
}

export function App() {
  useReveal();
  const featured = releasedGames.find((game) => game.showcase);
  const others = releasedGames.filter((game) => game !== featured);

  return (
    <>
      <a className="skip" href="#main">
        Skip to the game
      </a>
      <Nav />
      <main id="main">
        {featured?.showcase && (
          <>
            <Hero game={featured} showcase={featured.showcase} />
            <ArenaSwitcher arenas={featured.showcase.arenas} />
            <SlotMachine showcase={featured.showcase} />
            <Hybrids showcase={featured.showcase} />
            <Relics showcase={featured.showcase} />
            <Footage showcase={featured.showcase} />
            <FullGame game={featured} showcase={featured.showcase} />
          </>
        )}
        <Releases games={others} />
      </main>
      <FriendInvite />
      <Footer />
    </>
  );
}
