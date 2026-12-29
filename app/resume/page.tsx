import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  ArrowDownTrayIcon,
} from '@heroicons/react/24/outline';
import { talk } from '../ui/talk';
import { roles } from '../ui/experience';
import { projects } from '../ui/projects';
import { contributionCalendar } from './calendar';
import { profile } from './profile';
import Graph from './graph';
import './resume.css';

export const metadata = {
  title: 'Résumé and GitHub contributions — Jaayden Halko',
  description:
    'Full-stack engineering, entrepreneurship and technical leadership across developer tools, creator commerce and multiplayer games.',
  alternates: { canonical: '/resume' },
};
export const revalidate = 3600;

export default async function Resume() {
  const calendar = await contributionCalendar();
  return (
    <main className="resume-page">
      <div className="cv">
        <nav aria-label="Résumé navigation">
          <a href="/">
            <ArrowLeftIcon /> Workshop
          </a>
          <div>
            <a href="#speaking">Speaking</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contributions">GitHub activity</a>
          </div>
          <a href="/resume.pdf" download="Jaayden-Halko-Resume.pdf">
            <ArrowDownTrayIcon /> Résumé PDF
          </a>
        </nav>
        <header className="cv-head">
          <div>
            <h1>{profile.name}</h1>
            <h2>
              {profile.title} <em>&amp;</em> entrepreneur
            </h2>
          </div>
          <div>
            <p>{profile.summary}</p>
            <div className="cv-links">
              {profile.links.map(([label, url]) => (
                <a key={label} href={url}>
                  {label} <ArrowUpRightIcon />
                </a>
              ))}
            </div>
          </div>
        </header>
        <Graph calendar={calendar} />
        <section id="speaking" className="cv-section">
          <h2>Speaking</h2>
          <article className="cv-item">
            <div>
              <time dateTime={talk.date} className="cv-date">
                Nov 2026
              </time>
              <h3>{talk.event}</h3>
            </div>
            <div>
              <h4>
                <a href={talk.url}>
                  {talk.title} <ArrowUpRightIcon />
                </a>
              </h4>
              <p>{talk.description}</p>
              <a className="recording" href={talk.url}>
                Watch on GitNation · {talk.duration} <ArrowUpRightIcon />
              </a>
            </div>
          </article>
        </section>
        <section id="projects" className="cv-section">
          <h2>Recent projects</h2>
          <div>
            {projects.map((project) => (
              <article className="cv-item" key={project.id}>
                <div>
                  <h3>
                    <a href={'/#' + project.id}>
                      {project.name} <ArrowUpRightIcon />
                    </a>
                  </h3>
                  <span>{project.role}</span>
                </div>
                <div>
                  <p>{project.resume}</p>
                  <small>{project.stack}</small>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="experience" className="cv-section">
          <h2>Experience</h2>
          <div>
            {roles.map((job) => (
              <article key={job.company} className="cv-item">
                <div>
                  <div className="cv-date">{job.dates}</div>
                  <h3>{job.company}</h3>
                </div>
                <div>
                  <h4>{job.title}</h4>
                  {job.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <small>{job.stack}</small>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="cv-section">
          <h2>Education</h2>
          <div className="cv-item">
            <div className="cv-date">{profile.education.year}</div>
            <div>
              <h4>{profile.education.school}</h4>
              <p>{profile.education.degree}</p>
            </div>
          </div>
        </section>
        <footer>
          <a href="/">
            <ArrowLeftIcon /> Back to the workshop
          </a>
          <a href="/resume.pdf">
            View résumé PDF <ArrowUpRightIcon />
          </a>
        </footer>
      </div>
    </main>
  );
}
