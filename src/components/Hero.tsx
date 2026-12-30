import { assetBase } from '../lib/base';
import { useEffect, useRef } from 'react';
import type { Game, Showcase } from '../data/games';
import { startHeroStage } from '../fx/heroStage';
import { useReducedMotion } from '../fx/motion';
import { GetGame } from './GetGame';
import { SpriteImage } from './SpriteImage';

export function Hero({ game, showcase }: { game: Game; showcase: Showcase }) {
  const reduced = useReducedMotion();
  const scene = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const bossPlane = useRef<HTMLDivElement>(null);
  const backPlane = useRef<HTMLDivElement>(null);
  const middlePlane = useRef<HTMLDivElement>(null);
  const frontPlane = useRef<HTMLDivElement>(null);
  const portalCanvas = useRef<HTMLCanvasElement>(null);
  const frontCanvas = useRef<HTMLCanvasElement>(null);
  const { back, middle, front } = showcase.heroSquad;

  useEffect(() => {
    if (
      !scene.current ||
      !sky.current ||
      !title.current ||
      !bossPlane.current ||
      !backPlane.current ||
      !middlePlane.current ||
      !frontPlane.current ||
      !portalCanvas.current ||
      !frontCanvas.current
    )
      return;
    return startHeroStage(
      {
        scene: scene.current,
        planes: {
          sky: sky.current,
          title: title.current,
          boss: bossPlane.current,
          back: backPlane.current,
          middle: middlePlane.current,
          front: frontPlane.current,
        },
        portalCanvas: portalCanvas.current,
        frontCanvas: frontCanvas.current,
      },
      reduced,
    );
  }, [reduced]);

  return (
    <section id="eclipse-legends" className="hero" aria-labelledby="game-title">
      <div className="scene" ref={scene}>
        <div className="plane" ref={sky}>
          <div className="scene-stage">
            <img src={showcase.heroArena} alt="" width={960} height={720} fetchPriority="high" />
            <canvas className="portal-fx" ref={portalCanvas} />
          </div>
          <div className="scene-scrim" />
        </div>
        <div className="plane" ref={title}>
          <div className="hero-title">
            <h1 id="game-title">
              <img
                className="hero-logo"
                src={`${assetBase}assets/reel-squad/v12/store/eclipse-legends-logo.webp`}
                alt={game.title}
                width={1024}
                height={764}
              />
            </h1>
            <p>{game.genre}</p>
          </div>
        </div>
        <div className="plane" ref={bossPlane}>
          <SpriteImage sprite={showcase.heroBoss} className="hero-boss" />
        </div>
        <div className="plane" ref={backPlane}>
          <SpriteImage sprite={back} className="hero-back" />
        </div>
        <div className="plane" ref={middlePlane}>
          <SpriteImage sprite={middle} className="hero-middle" />
        </div>
        <div className="plane" ref={frontPlane}>
          <SpriteImage sprite={front} className="hero-front" />
        </div>
        <canvas className="scene-fx" ref={frontCanvas} />
      </div>
      <div className="console">
        <div className="wrap console-row">
          <div>
            <p className="tagline">{game.tagline}</p>
            <p className="hook">{showcase.hook}</p>
          </div>
          <GetGame game={game} />
        </div>
      </div>
    </section>
  );
}
