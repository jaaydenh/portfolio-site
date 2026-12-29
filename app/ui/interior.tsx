'use client';

import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';
import { RoomScene } from './room-scene';
import { showcases } from './room-media';
import ProjectStory from './project-story';
import type { Project } from './projects';

type RoomProps = {
  room: Project;
  index: number;
  close: () => void;
  move: (step: number) => void;
  paused: boolean;
};

export function Interior({ room, index, close, move, paused }: RoomProps) {
  const { intro, action, views, introLink } = showcases[room.id];
  const [screen, open] = useState(-1);
  const [expanded, setExpanded] = useState(false);
  const [plate, setPlate] = useState<'loading' | 'ready' | 'failed'>('loading');
  const title = useRef<HTMLHeadingElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const last = useRef(-1);
  const current = views[screen];
  const next = (screen + 1) % views.length;
  const link = current ? current.link : introLink ?? views[0].link;
  useLayoutEffect(() => {
    title.current?.focus({ preventScroll: true });
  }, []);
  useLayoutEffect(() => {
    const el = stage.current!;
    if (screen < 0 && last.current >= 0) {
      const origin = views[last.current];
      const target =
        origin.area || origin.pin
          ? origin
          : views.find((v) => v.frame === origin.frame);
      el
        .querySelector<HTMLButtonElement>(
          '[aria-label="' + target?.name + '"].room-object',
        )
        ?.focus({ preventScroll: true });
    }
    if (screen >= 0 || last.current >= 0)
      el.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    last.current = screen;
  }, [screen, views, expanded]);
  useLayoutEffect(() => {
    function navigate(e: KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey || e.defaultPrevented) return;
      if (e.key === 'Escape') {
        if (current) open(-1);
        else close();
        return;
      }
      if (
        e.target instanceof Element &&
        e.target.closest('input, select, textarea, video,iframe')
      )
        return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const step = e.key === 'ArrowLeft' ? -1 : 1;
        if (current) open((screen + step + views.length) % views.length);
        else move(step);
      }
    }
    window.addEventListener('keydown', navigate);
    return () => window.removeEventListener('keydown', navigate);
  }, [close, move, current, screen, views]);

  return (
    <section
      className={
        'interior' +
        (plate !== 'loading' ? ' entered' : '') +
        (expanded ? ' expanded' : ' reading')
      }
      data-focused={current ? room.id : undefined}
      aria-labelledby="room-title"
    >
      <div className="room-layout">
        <div className="stage" ref={stage}>
          <div
            className="room-view"
            style={
              { '--plate': 'url(/rooms/' + room.id + '.webp)' } as CSSProperties
            }
          >
            <div className="room-sign">
              <span>0{index + 1}</span>
              <h2 ref={title} id="room-title" tabIndex={-1}>
                {room.name}
              </h2>
            </div>
            <RoomScene
              room={room}
              screen={screen}
              open={open}
              paused={paused}
              onPlate={setPlate}
            />
            {plate === 'failed' && !current && (
              <a className="room-fallback" href={'/overview#' + room.id}>
                Open the text version of {room.name}
              </a>
            )}
          </div>
          <div className="demo-caption">
            <div aria-live="polite">
              <strong>
                {current
                  ? current.name + ' · ' + (screen + 1) + ' / ' + views.length
                  : room.id === 'hooks'
                  ? 'Trading Sharks'
                  : room.name}
              </strong>
              <p>{current?.caption ?? intro}</p>
            </div>
            <div className="media-actions">
              {link && (
                <a href={link[1]} target="_blank" rel="noreferrer">
                  {link[0]} <ArrowUpRightIcon />
                </a>
              )}
              {current && (
                <button
                  className="keycap"
                  aria-label="Previous view"
                  onClick={() =>
                    open((screen + views.length - 1) % views.length)
                  }
                >
                  <ChevronLeftIcon />
                </button>
              )}
              <button className="keycap advance" onClick={() => open(next)}>
                {current ? views[next].name : action} <ChevronRightIcon />
              </button>
            </div>
          </div>
        </div>
        {!expanded && (
          <div
            className="room-paper"
            role="region"
            tabIndex={0}
            aria-label={room.name + ' project details'}
          >
            <ProjectStory
              project={room}
              number={index + 1}
              roomMotion={!paused}
            />
          </div>
        )}
      </div>
      <div className="control-desk console">
        <button className="keycap exit-room" onClick={close}>
          <ArrowLeftIcon /> Workshop
        </button>
        <div className="room-index">Room 0{index + 1} / 06</div>
        <div className="switches room-nav">
          {room.id !== 'writing' && (
            <a className="keycap demo-link" href={'/overview#demo-' + room.id}>
              Try demo <ArrowUpRightIcon />
            </a>
          )}
          <button
            className="keycap expand-stage"
            aria-pressed={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? 'Overview' : 'Full room'}
          </button>
          <button
            className="keycap"
            aria-label="Previous room"
            onClick={() => move(-1)}
          >
            <ChevronLeftIcon />
          </button>
          <button
            className="keycap"
            aria-label="Next room"
            onClick={() => move(1)}
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
