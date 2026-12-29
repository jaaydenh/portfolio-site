import { useRef } from 'react';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import type { Project } from './projects';

export default function ProjectStory({
  project,
  number,
  roomMotion,
}: {
  project: Project;
  number: number;
  roomMotion?: boolean;
}) {
  const work = useRef<HTMLDivElement>(null);
  return (
    <article className="project-story" aria-label={project.name + ' overview'}>
      <div className="project-intro">
        <header>
          <span>{project.category}</span>
          <span>№ {String(number).padStart(2, '0')}</span>
        </header>
        <h3>{project.name}</h3>
        <p className="purpose">{project.summary}</p>
        <div className="credit">
          <span>My role</span>
          <strong>{project.role}</strong>
          {roomMotion !== undefined && (
            <button
              className="jump-to-work"
              onClick={() => {
                work.current?.focus({ preventScroll: true });
                work.current?.scrollIntoView({
                  block: 'start',
                  behavior: roomMotion ? 'smooth' : 'instant',
                });
              }}
            >
              My work ↓
            </button>
          )}
        </div>
      </div>
      <div className="project-body" ref={work} tabIndex={-1}>
        <div className="contributions">
          {project.work.map(([topic, body]) => (
            <p key={topic}>
              <b>{topic}</b> {body}
            </p>
          ))}
        </div>
        <p className="materials">{project.stack}</p>
        <div className="evidence">
          {project.links.map(([label, url]) => (
            <a key={url} href={url}>
              {label} <ArrowUpRightIcon />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
