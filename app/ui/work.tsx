'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { AgentExample } from './agent-demo';
import { HooksExample } from './hooks-demo';
import { Comparison, Transcript } from './demos';
import ProjectStory from './project-story';
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';
import { RoomScene } from './room-scene';
import { showcases } from './room-media';
import { projects } from './projects';

const demos = [HooksExample, AgentExample, Comparison, Transcript];

export default function Work() {
  const [index, setIndex] = useState(0);
  const [demo, setDemo] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    function readHash() {
      const id = window.location.hash.slice(1).replace(/^demo-/, '');
      const match = projects.findIndex((project) => project.id === id);
      if (match === -1) return;
      const showDemo = window.location.hash.startsWith('#demo-');
      setDemo(showDemo);
      if (showDemo) {
        requestAnimationFrame(
          () =>
            document
              .getElementById('demo-' + id)
              ?.scrollIntoView({ block: 'start' }),
        );
      }
      setIndex(match);
    }
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, []);
  function select(next: number, showDemo = false) {
    setDemo(showDemo);
    setIndex(next);
    window.history.replaceState(
      window.history.state,
      '',
      (showDemo ? '#demo-' : '#') + projects[next].id,
    );
  }
  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const target = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: projects.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    const next = (target + projects.length) % projects.length;
    select(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="work" aria-label="Selected work">
      <div className="work-nav">
        <h2 className="mono">
          <span aria-hidden="true">✳</span> Selected work
        </h2>
        <div role="tablist" aria-label="Projects">
          {projects.map(({ name, id }, i) => (
            <button
              key={name}
              role="tab"
              id={id}
              aria-controls={`panel-${i}`}
              aria-selected={index === i}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              tabIndex={index === i ? 0 : -1}
              onKeyDown={navigate}
              onClick={() => select(i)}
            >
              <sup aria-hidden="true">0{i + 1}</sup>
              {name}
            </button>
          ))}
        </div>
      </div>
      {projects.map(({ name, id }, i) => (
        <div
          role="tabpanel"
          className="project"
          key={name}
          hidden={i !== index}
          id={`panel-${i}`}
          aria-labelledby={id}
        >
          <ProjectStory project={projects[i]} number={i + 1} />
          {index === i && (
            <ProjectPreview
              index={i}
              demo={demo}
              toggle={() => select(i, !demo)}
            />
          )}
        </div>
      ))}
    </section>
  );
}

function ProjectPreview({
  index,
  demo,
  toggle,
}: {
  index: number;
  demo: boolean;
  toggle: () => void;
}) {
  const project = projects[index];
  const Demo = demos[index];
  const { views, action, intro } = showcases[project.id];
  const [screen, open] = useState(-1);
  const view = views[screen];
  const next = (screen + 1) % views.length;
  const preview = useRef<HTMLDivElement>(null);
  const prior = useRef(-1);
  useEffect(() => {
    if (screen < 0 && prior.current >= 0)
      preview.current
        ?.querySelector<HTMLButtonElement>('.advance')
        ?.focus({ preventScroll: true });
    if (screen >= 0 || prior.current >= 0)
      preview.current?.scrollIntoView({
        block: 'nearest',
        behavior: 'instant',
      });
    prior.current = screen;
  }, [screen]);

  return (
    <div
      className="index-preview"
      id={'demo-' + project.id}
      ref={preview}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !demo && view) open(-1);
      }}
    >
      <div className="preview-tools">
        <div>
          <button
            aria-pressed={!demo}
            onClick={() => {
              if (demo) toggle();
              else open(-1);
            }}
          >
            Project tour
          </button>
          <button
            aria-pressed={demo}
            onClick={() => {
              if (!demo) toggle();
            }}
          >
            Try demo
          </button>
        </div>
        <a href={'/#' + project.id}>
          Enter room <ArrowUpRightIcon />
        </a>
      </div>
      {demo ? (
        <div className="worked-example">
          <h3>{project.demo}</h3>
          <p>{project.explanation}</p>
          <Demo />
        </div>
      ) : (
        <>
          <div className="room-view" data-surface={view?.surface}>
            <RoomScene room={project} screen={screen} open={open} paused />
          </div>
          <div className="tour-footer">
            <div aria-live="polite">
              <strong>
                {view
                  ? view.name
                  : project.id === 'hooks'
                  ? 'Trading Sharks'
                  : project.name}
              </strong>
              {view && (
                <span className="mono">
                  0{screen + 1} / 0{views.length}
                </span>
              )}
            </div>
            <div className="tour-controls">
              {view && (
                <button
                  aria-label="Previous view"
                  onClick={() =>
                    open((screen + views.length - 1) % views.length)
                  }
                >
                  <ChevronLeftIcon />
                </button>
              )}
              <button className="advance" onClick={() => open(next)}>
                {view ? views[next].name : action} <ChevronRightIcon />
              </button>
            </div>
            <p>
              {view?.caption ?? intro}{' '}
              {view?.link && (
                <a href={view.link[1]} target="_blank" rel="noreferrer">
                  {view.link[0]} <ArrowUpRightIcon />
                </a>
              )}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
