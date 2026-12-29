import { ArcadeExample } from './library';
import { games } from './games';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import { talk } from './talk';
import { roles } from './experience';

export function Games() {
  return (
    <div className="games">
      {' '}
      {games.map(([name, slug, description, url]) => (
        <a href={url} key={slug}>
          <Image
            src={`/${slug}.png`}
            width={640}
            height={360}
            sizes="(max-width: 760px) 44vw, 26vw"
            alt=""
          />
          <div>
            <b>
              {name} <ArrowUpRightIcon />
            </b>
            <p>{description}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
function ArchivePrint({ id, label }: { id: string; label: string }) {
  return (
    <a className="archive-print" href={'/#' + id}>
      <Image src={'/rooms/' + id + '.webp'} width={670} height={377} alt="" />
      <span>
        {label} <ArrowUpRightIcon />
      </span>
    </a>
  );
}
export function Writing() {
  return (
    <section className="section writing" id="writing">
      <div className="side">
        <h2>Talks &amp; writing</h2>
        <div className="inline-links">
          <a href="https://jaayden.com/blog">
            All posts <ArrowUpRightIcon />
          </a>
          <a href="https://jaayden.com/blog/rss.xml">
            RSS <ArrowUpRightIcon />
          </a>
        </div>
        <ArchivePrint id="writing" label="Enter the study" />
      </div>
      <div className="publications">
        <article id="talk">
          <span className="mono">
            {talk.event} · <time dateTime={talk.date}>20 Nov 2026</time> ·{' '}
            {talk.duration}
          </span>
          <h3>
            <a href={talk.url}>
              When the AI Writes <em>the UI</em> <ArrowUpRightIcon />
            </a>
          </h3>
          <p>{talk.description}</p>
          <a className="watch-talk" href={talk.url}>
            Watch on GitNation <ArrowUpRightIcon />
          </a>
        </article>
        <article>
          <time className="mono" dateTime="2025-04-12">
            12 April 2025
          </time>
          <h3>
            <a href="https://jaayden.com/blog/ai-for-frontend-dev">
              Frontend dev in 2025: How AI tools are changing{' '}
              <em>my workflow</em> <ArrowUpRightIcon />
            </a>
          </h3>
          <p>
            Where I use AI in frontend work, what I leave to human judgment, and
            how I give a coding assistant the context it needs.
          </p>
        </article>
      </div>
    </section>
  );
}
export function GameArchive() {
  return (
    <section className="section" id="games">
      <div className="side">
        <h2>Games</h2>
        <ArchivePrint id="games" label="Enter the arcade" />
      </div>
      <div>
        <Games />
        <ArcadeExample />
      </div>
    </section>
  );
}
export function About() {
  return (
    <section className="section" id="about">
      <div className="side">
        <h2>About</h2>
        <div className="inline-links">
          <a href="/resume">
            Résumé <ArrowUpRightIcon />
          </a>
          <a href="/resume#contributions">
            GitHub activity <ArrowUpRightIcon />
          </a>
        </div>
      </div>
      <div>
        <p className="bio">
          I’m Jaayden, a senior software engineer at Coder and the founder of
          MindIsle Games. I build developer tools, storefronts for creators and
          multiplayer games.
        </p>
        <p>
          I helped developers track parallel tasks in{' '}
          <a
            className="text-link"
            href="https://github.com/coder/xum/pulls?q=is%3Apr+author%3Ajaaydenh+is%3Amerged"
          >
            Mux
          </a>{' '}
          and built shared projects, skills and code review tools in{' '}
          <a className="text-link" href="/#coder-agents">
            Coder Agents
          </a>
          .
        </p>
        <p>
          Away from the keyboard, I spend time on strength training, injury
          prevention and the science of longevity.
        </p>
        <h3 className="mono list-title">Experience</h3>
        {roles.map(({ dates, company, url, stack, title, paragraphs }) => (
          <details key={company}>
            <summary>
              <span className="mono" title={dates}>
                {dates
                  .match(/\d{4}|Present/g)
                  ?.map((year, i) =>
                    year === 'Present' ? 'now' : i === 0 ? year : year.slice(2),
                  )
                  .join('–')}
              </span>
              <b>{company}</b>
              <span>{title}</span>
            </summary>
            <div className="history">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="role-stack">{stack}</p>
              {url && (
                <a href={url}>
                  {company} <ArrowUpRightIcon />
                </a>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
