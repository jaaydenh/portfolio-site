'use client';

import { useState, useRef, useEffect, type CSSProperties } from 'react';
import {
  ArrowUpRightIcon,
  ListBulletIcon,
  PauseIcon,
  PlayIcon,
  XMarkIcon,
  CloudIcon,
} from '@heroicons/react/24/outline';
import { Interior } from './interior';
import { rooms } from './projects';
import { RoomEffects, Rain } from './weather';
import { MarqueeLights, WallLights } from './lights';

const captions = [
  'Trading Sharks · Storefront',
  'Agent projects and skills',
  'Visual testing for Storybook',
  'Chat with a video archive',
  'React Summit US · Essays',
  'Social and multiplayer games',
];
const directory = [...rooms, { id: 'contact', name: 'Get in touch' }];
const lookup = (hash: string) =>
  directory.findIndex(({ id }) => hash === '#' + id);

// The bays are bounded by the centres of the steel beams in the original artwork.
function bayStyle(i: number) {
  function coords(
    columns: number[],
    floors: number[],
    width: number,
    height: number,
    prefix: string,
  ) {
    const count = columns.length - 1;
    const col = i % count,
      row = Math.floor(i / count);
    return {
      [prefix + 'x']: (columns[col] / width) * 100 + '%',
      [prefix + 'y']: (floors[row] / height) * 100 + '%',
      [prefix + 'w']: ((columns[col + 1] - columns[col]) / width) * 100 + '%',
      [prefix + 'h']: ((floors[row + 1] - floors[row]) / height) * 100 + '%',
    };
  }
  return {
    ...coords([104, 590, 1081, 1568], [292, 575, 864], 1672, 941, '--'),
    ...coords([43, 443, 843], [452, 799, 1166, 1540], 887, 1774, '--p'),
  } as CSSProperties;
}

export default function Workshop() {
  const [current, setCurrent] = useState(-1);
  const [lit, setLit] = useState(-1);
  const [raining, setRaining] = useState(false);
  const [portrait, setPortrait] = useState<boolean | null>(null);
  const [paused, setPaused] = useState(true);
  const sheet = useRef<HTMLDialogElement>(null);
  const entry = directory[current];
  const inside = current >= 0 && current < rooms.length;
  const lastRoom = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const sync = () => {
      if (location.hash === '#about') {
        location.replace('/resume');
        return;
      }
      setCurrent(lookup(location.hash));
    };
    sync();
    window.addEventListener('hashchange', sync);
    const tall = window.matchMedia('(max-aspect-ratio:9/10)');
    const align = () => setPortrait(tall.matches);
    align();
    tall.addEventListener('change', align);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPaused(reduced.matches);
    const adapt = () => setPaused(reduced.matches);
    reduced.addEventListener('change', adapt);
    return () => {
      window.removeEventListener('hashchange', sync);
      tall.removeEventListener('change', align);
      reduced.removeEventListener('change', adapt);
    };
  }, []);

  useEffect(() => {
    const panel = sheet.current;
    if (!panel) return;
    if (current < rooms.length) {
      panel.close();
      if (current >= 0) {
        lastRoom.current = document.querySelector(
          `[data-room="${rooms[current].id}"]`,
        );
      } else {
        lastRoom.current?.focus({ preventScroll: true });
        lastRoom.current = null;
      }
      return;
    }
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
  }, [current]);

  const open = (id: string) => {
    setLit(-1);
    const hash = '#' + id;
    if (current < 0)
      window.history.pushState(
        { ...window.history.state, workshop: true },
        '',
        hash,
      );
    else window.history.replaceState(window.history.state, '', hash);
    setCurrent(lookup(hash));
  };
  const close = () => {
    if (window.history.state?.workshop) window.history.back();
    else {
      window.history.replaceState(
        window.history.state,
        '',
        location.pathname + location.search,
      );
      setCurrent(-1);
    }
  };

  const move = (by: number) =>
    open(rooms[(current + by + rooms.length) % rooms.length].id);

  return (
    <main
      className={`workshop ${inside ? 'inside' : ''} ${paused ? 'still' : ''} ${
        raining ? 'wet' : ''
      }`}
    >
      <a className="skip" href="/overview">
        Go to text view
      </a>
      <noscript>
        <a className="noscript" href="/overview">
          Read the portfolio without JavaScript →
        </a>
      </noscript>
      <h1 className="sr-only">
        Jaayden Halko — Software engineer &amp; entrepreneur
      </h1>
      <div
        className="exterior"
        ref={(node) => {
          if (node) node.inert = inside;
        }}
      >
        <div className="backlot">
          <div
            className={`set ${lit >= 0 ? 'spotlight' : ''}`}
            data-current={entry?.id}
          >
            <div className="skyline">
              <i className="lamp tank" />
              <i className="lamp mast-light" />
              <a
                className="marquee"
                aria-label="Jaayden Halko’s résumé and GitHub contributions"
                title="Résumé and GitHub contributions"
                href="/resume"
              />
              {portrait !== null && (
                <MarqueeLights portrait={portrait} paused={paused || !!entry} />
              )}
              <div className="nameplate">
                Software engineer <span>&amp;</span> entrepreneur
              </div>
            </div>
            {portrait !== null && (
              <WallLights portrait={portrait} paused={paused || !!entry} />
            )}
            <nav className="rooms" aria-label="Explore Jaayden’s work">
              {rooms.map(({ name, id }, i) => (
                <button
                  key={id}
                  style={bayStyle(i)}
                  className={`bay ${lit === i ? 'lit' : ''}`}
                  data-room={id}
                  onMouseEnter={() => setLit(i)}
                  onMouseLeave={() => setLit(-1)}
                  onFocus={() => setLit(i)}
                  onBlur={() => setLit(-1)}
                  aria-label={`Enter ${name}`}
                  onClick={() => open(id)}
                >
                  <span className="art" aria-hidden="true">
                    {portrait !== null && (
                      <RoomEffects id={id} portrait={portrait} />
                    )}
                  </span>
                  <span className="plaque">{name}</span>
                </button>
              ))}
            </nav>

            {raining && <Rain paused={paused || !!entry} />}
          </div>
        </div>
        <div className="console">
          <div className="switches">
            <a className="keycap" href="/overview">
              <ListBulletIcon /> Index
            </a>
            <a className="keycap" href="/resume">
              Résumé
            </a>
            <button className="keycap" onClick={() => open('contact')}>
              Contact <ArrowUpRightIcon />
            </button>
          </div>
          <a
            className="readout"
            href="/resume#contributions"
            aria-label="GitHub contributions"
          >
            <span key={lit}>
              {lit >= 0 ? captions[lit] : 'GitHub contributions ↗'}
            </span>
          </a>
          <div className="switches effects">
            <button
              className="keycap"
              aria-label="Rain"
              aria-pressed={raining}
              onClick={() => setRaining(!raining)}
            >
              <CloudIcon />
              <span>Rain</span>
              <i />
            </button>
            <button
              className="keycap"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? 'Play motion' : 'Pause motion'}
            >
              {paused ? <PlayIcon /> : <PauseIcon />}
            </button>
          </div>
        </div>
      </div>
      {inside && (
        <Interior
          key={entry.id}
          room={rooms[current]}
          index={current}
          close={close}
          move={move}
          paused={paused}
        />
      )}
      <dialog
        className="sheet"
        ref={sheet}
        aria-labelledby="file-title"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {entry && !inside && (
          <div className="paper">
            <header className="file-bar">
              <span className="file-serial">JH</span>
              <h2 id="file-title" aria-live="polite">
                {entry.name}
              </h2>
              <span className="folio-brand">Jaayden Halko</span>
              <button
                className="dismiss"
                aria-label="Close and return to workshop"
                onClick={close}
              >
                <XMarkIcon />
              </button>
            </header>
            <div className="file-body" key={entry.id}>
              {entry.id === 'contact' && (
                <div className="address">
                  <h3>
                    Jaayden <em>Halko</em>
                  </h3>
                  <p>Software engineer &amp; entrepreneur</p>
                  <div>
                    <a href="https://www.linkedin.com/in/jaaydenhalko/">
                      Message me on LinkedIn <ArrowUpRightIcon />
                    </a>
                    <a href="https://github.com/jaaydenh">
                      GitHub <ArrowUpRightIcon />
                    </a>
                    <a href="/resume">
                      Résumé <ArrowUpRightIcon />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </main>
  );
}
