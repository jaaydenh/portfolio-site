import { ArrowUpRightIcon, ArrowUpIcon } from '@heroicons/react/24/outline';
import { About, Writing, GameArchive } from '../ui/archive';
import Runner from '../ui/runner';
import Work from '../ui/work';

import '../ui/interior.css';
import './index.css';

export const metadata = {
  title: 'Work, talks and writing — Jaayden Halko',
  alternates: {
    canonical: '/overview',
    types: { 'application/rss+xml': '/blog/rss.xml' },
  },
};

export default function Page() {
  return (
    <div className="portfolio-index">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <main id="top" className="wrap">
        <header className="mast">
          <div className="identity">
            <svg
              width="38"
              height="30"
              viewBox="0 0 38 30"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6 2H17V19Q17 28 8 28H0V21H7Q10 21 10 18V9H6ZM19 2H26V12H31V2H38V28H31V18H26V28H19Z" />
            </svg>
            <span>
              Software engineer <i>&amp;</i> entrepreneur
            </span>
          </div>
          <nav aria-label="Main">
            <a href="/">Workshop</a>
            <a href="#writing">Talks &amp; writing</a>
            <a href="/resume">Résumé</a>
            <a href="#contact">
              Contact <ArrowUpRightIcon />
            </a>
          </nav>
        </header>
        <h1>
          <a
            className="name"
            href="/resume"
            aria-label="Jaayden Halko’s résumé"
          >
            Jaayden <Runner /> Halko
          </a>
        </h1>
        <div className="index-byline">
          <p>
            Senior Software Engineer at <a href="/resume#experience">Coder</a>{' '}
            <span>·</span> Founder of <a href="#games">MindIsle Games</a>
          </p>
          <a href="/resume#contributions">
            GitHub activity <ArrowUpRightIcon />
          </a>
        </div>
        <Work />
        <Writing />
        <GameArchive />
        <About />
      </main>
      <footer id="contact">
        <div className="wrap">
          <div className="contact-row">
            <h2>
              Get in <em>touch.</em>
            </h2>
            <div>
              <a href="https://www.linkedin.com/in/jaaydenhalko/">
                LinkedIn <ArrowUpRightIcon />
              </a>
              <a href="https://github.com/jaaydenh">
                GitHub <ArrowUpRightIcon />
              </a>
            </div>
          </div>
          <div className="colophon">
            <span>© 2026 Jaayden Halko</span>
            <a href="#top">
              Back to top <ArrowUpIcon />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
