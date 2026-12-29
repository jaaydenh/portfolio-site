'use client';

import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeftIcon, PlayIcon } from '@heroicons/react/24/outline';
import { StudyPage } from './library';
import { showcases, type Rect, type View } from './room-media';
import type { Project } from './projects';

// Screens, hit targets and the camera share the original artwork's coordinates.
const width = 1672,
  height = 941;
function box(x: number, y: number, w: number, h: number): CSSProperties {
  return {
    position: 'absolute',
    left: (x / width) * 100 + '%',
    top: (y / height) * 100 + '%',
    width: (w / width) * 100 + '%',
    height: (h / height) * 100 + '%',
  };
}

function camera(frame?: Rect): CSSProperties {
  const [x, y, w, h] = frame ?? [0, 0, width, height];
  const length = (n: number) =>
    `min(${(n * (frame ? 91 : 100)) / w}cqw, ${
      (n * (frame ? 89 : 100)) / h
    }cqh)`;
  return {
    width: length(width),
    height: length(height),
    left: 'calc(50% - ' + length(x + w / 2) + ')',
    top: 'calc(50% - ' + length(y + h / 2) + ')',
  };
}

function ObjectButton({ view, select }: { view: View; select: () => void }) {
  const [x, y, w, h] = view.area ?? view.frame;
  const [px, py] = view.pin ?? [x + w / 2, y + h / 2];
  return (
    <button
      className="room-object"
      aria-label={view.name}
      style={box(x, y, w, h)}
      onClick={select}
    >
      <span
        className="tool-pin"
        style={{
          left: ((px - x) / w) * 100 + '%',
          top: ((py - y) / h) * 100 + '%',
        }}
      >
        <i />
        <span className="tool-tip">{view.name}</span>
      </span>
    </button>
  );
}

function RoomDetails({ id }: { id: string }) {
  return (
    <div className="equipment" aria-hidden="true">
      {id === 'hooks' && (
        <div className="slate" style={box(1384, 498, 165, 83)}>
          CHECKOUT
        </div>
      )}
      {id === 'writing' && (
        <div className="manuscript" style={box(691, 342, 291, 145)}>
          <small>12 APR 2025</small>
          <b>How AI tools are changing my workflow</b>
        </div>
      )}
      {id === 'games' &&
        showcases.games.views.slice(0, 3).map(({ name }, i) => (
          <div
            key={name}
            className={'cabinet-title cab-' + i}
            style={box([321, 710, 1114][i], 171, 270, 59)}
          >
            {name}
          </div>
        ))}
    </div>
  );
}

function Surface({
  view,
  active,
  paused,
  page,
  open,
}: {
  view: View;
  active: boolean;
  paused: boolean;
  page: number;
  open: (n: number) => void;
}) {
  const { surface, kind, source, name, start } = view;
  const frame = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [large, enlarge] = useState(false);
  useLayoutEffect(() => {
    const el = frame.current!;
    el.scrollTo(0, 0);
    if (!active) {
      enlarge(false);
      return;
    }
    el.focus({ preventScroll: true });
    if (!start) return;
    // Stay on the checkout form as the phone grows and the full capture loads.
    const image = el.querySelector('img')!;
    const observer = new ResizeObserver(() => {
      el.scrollTop = image.clientHeight * start;
    });
    observer.observe(image);
    return () => observer.disconnect();
  }, [active, start]);
  const canZoom =
    active &&
    [
      'monitor',
      'camera-glass',
      'chat-roll',
      'chat-prototype',
      'arcade-glass',
    ].includes(surface);
  return (
    <div
      className={'product-screen ' + surface + (active ? ' current' : '')}
      style={box(...view.frame)}
      ref={frame}
      role="region"
      tabIndex={active ? -1 : undefined}
      aria-label={name}
      aria-hidden={!active}
    >
      {kind === 'film' && active ? (
        <video
          playsInline
          autoPlay={!paused}
          controls
          muted
          poster="/work/coder-frame.png"
          src={source}
          aria-label="Coder Agents product walkthrough"
        />
      ) : kind === 'article' || kind === 'report' ? (
        <>
          {kind === 'article' && !loaded && (
            <div className="article-loading">
              <small>12 April 2025</small>
              <b>Frontend Dev in 2025</b>Loading the essay…
            </div>
          )}
          <iframe
            title={name}
            src={source}
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
          />
        </>
      ) : kind === 'sheet' ? (
        <StudyPage screen={page} />
      ) : (
        <div className={'capture' + (large ? ' magnified' : '')}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            draggable={false}
            src={kind === 'film' ? '/work/coder-frame.png' : source}
            alt={active ? name + ' screenshot' : ''}
          />
          {kind === 'film' && <PlayIcon className="play-mark" />}
          {active &&
            surface === 'handset' &&
            source === '/work/trading-sharks.png' && (
              <button
                className="store-offer"
                aria-label="Open one-on-one coaching offer"
                onClick={() => open(1)}
              >
                <span>View offer →</span>
              </button>
            )}
          {active && source === '/work/coaching.png' && (
            <button
              className="store-back"
              aria-label="Return to storefront"
              onClick={() => open(0)}
            />
          )}
          {active && surface === 'handset' && page === 1 && (
            <button
              className="offer-checkout"
              aria-label="View checkout screenshot"
              onClick={() => open(2)}
            >
              View checkout ↓
            </button>
          )}
          {canZoom && (
            <button
              className="magnifier"
              aria-label={large ? 'Fit screenshot' : 'Enlarge screenshot'}
              onClick={(event) => {
                const el = frame.current!;
                const bounds = event.currentTarget.getBoundingClientRect();
                const x = event.detail
                  ? (event.clientX - bounds.x) / bounds.width
                  : 0.5;
                const y = event.detail
                  ? (event.clientY - bounds.y) / bounds.height
                  : 0.5;
                enlarge(!large);
                requestAnimationFrame(() => {
                  el.scrollTo(
                    el.scrollWidth * x - el.clientWidth / 2,
                    el.scrollHeight * y - el.clientHeight / 2,
                  );
                });
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}

export function RoomScene({
  room,
  screen,
  open,
  paused,
  onPlate,
}: {
  room: Project;
  screen: number;
  open: (view: number) => void;
  paused: boolean;
  onPlate?: (state: 'ready' | 'failed') => void;
}) {
  const { views } = showcases[room.id];
  const current = views[screen];
  return (
    <>
      <div
        className="room-art"
        style={camera(current?.focus ?? current?.frame)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="room-plate"
          draggable={false}
          src={'/rooms/' + room.id + '.webp'}
          alt=""
          onLoad={() => onPlate?.('ready')}
          onError={() => onPlate?.('failed')}
        />
        <RoomDetails id={room.id} />
        {views.map((v, i) => {
          if (i !== screen && (!v.preview || v.frame === current?.frame))
            return null;
          return (
            <Surface
              key={v.name}
              view={v}
              page={i}
              active={i === screen}
              paused={paused}
              open={open}
            />
          );
        })}
        {!current &&
          views.map(
            (v, i) =>
              (v.area || v.pin) && (
                <ObjectButton key={v.name} view={v} select={() => open(i)} />
              ),
          )}
      </div>
      {current && (
        <button className="leave-object" onClick={() => open(-1)}>
          <ArrowLeftIcon /> Room
        </button>
      )}
    </>
  );
}
