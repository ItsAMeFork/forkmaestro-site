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
      <Footer />
    </>
  );
}
