import { useState, type ReactNode } from 'react';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { Exhibit, type ExhibitState } from './exhibit';

function Source({ repo, children }: { repo: string; children: ReactNode }) {
  return (
    <>
      {children}{' '}
      <a href={'https://github.com/jaaydenh/' + repo + '#readme'}>
        Source <ArrowUpRightIcon />
      </a>
    </>
  );
}

export function usePrintShop(initial = -1): ExhibitState {
  const [screen, open] = useState(initial);
  const [story, choose] = useState(0);
  const [marked, mark] = useState(false);
  const [approved, approve] = useState(false);
  const [fixed, fix] = useState(false);
  const [merged, merge] = useState(false);
  const pending = Number(!approved) + Number(!fixed);
  const titles = ['Button / Primary', 'Cart / Compact'];
  function review(i: number) {
    choose(i);
    mark(false);
    open(1);
  }
  function reset() {
    approve(false);
    fix(false);
    merge(false);
    choose(0);
    mark(false);
    open(0);
  }
  const captures = (
    <>
      <small>Storybook　/　Chromium</small>
      <h4>
        {merged
          ? 'Baseline updated'
          : pending
          ? 'Review the storefront'
          : 'All checks passed'}
      </h4>
      <p>
        The designer requested a coral button. Check that the mobile cart still
        fits before merging.
      </p>
      <div className="capture-list">
        {titles.map((name, i) => (
          <button key={name} onClick={() => review(i)}>
            <i />
            {name}
            <strong>
              {i
                ? fixed
                  ? 'Fixed'
                  : 'Changed'
                : approved
                ? 'Approved'
                : 'Changed'}{' '}
              →
            </strong>
          </button>
        ))}
      </div>
      <button className="primary" onClick={() => open(2)}>
        View GitHub check →
      </button>
    </>
  );
  const compare = (
    <>
      <small>Visual review　/　{titles[story]}</small>
      <div className="proofs">
        {['Base', 'Branch'].map((label, i) => {
          const changed = (i === 1 || merged) && (!story || !fixed);
          return (
            <div key={label}>
              <small>{label}</small>
              <div className="sample-shot">
                {story === 1 && <b>1 item · $8</b>}
                <span
                  className={
                    (changed ? (story ? 'overflowing' : 'coral') : '') +
                    (marked && i && !merged && (!story || !fixed)
                      ? ' marked'
                      : '')
                  }
                >
                  {story ? 'Checkout' : 'Buy now'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <p role="status">
        {merged
          ? 'The approved images match the main branch.'
          : story
          ? fixed
            ? 'The new capture fits inside the mobile cart.'
            : marked
            ? 'The branch adds 36px of left margin. The button runs off the right edge.'
            : 'Look at the right edge of the cart.'
          : approved
          ? 'The color change is approved.'
          : marked
          ? 'The button changed from navy to coral, as requested.'
          : 'The branch should use the new brand color.'}
      </p>
      <div className="exhibit-row">
        {(story ? fixed : approved) ? (
          <button className="primary" onClick={() => open(2)}>
            Check status →
          </button>
        ) : (
          <>
            <button aria-pressed={marked} onClick={() => mark(!marked)}>
              {marked ? 'Hide' : 'Show'} diff
            </button>
            <button
              className="primary"
              onClick={() => {
                if (story) fix(true);
                else approve(true);
                open(2);
              }}
            >
              {story ? 'Fix margin & rerun' : 'Approve color'}
            </button>
          </>
        )}
      </div>
    </>
  );
  const check = (
    <>
      <small>GitHub check　/　storefront</small>
      <h4>
        {merged
          ? 'New baseline saved'
          : pending
          ? 'Merge blocked'
          : 'Ready to merge'}
      </h4>
      <p>
        {merged
          ? 'The main branch produced the same images. Future changes will be compared with this version.'
          : pending
          ? 'Every changed component needs approval or a fix.'
          : 'The reviewer accepted the new color. The cart matches its original layout. Merge and confirm the new images on main.'}
      </p>
      <div className="checklist">
        <div>{approved ? '✓ Approved' : '○ Pending'} · Button color</div>
        <div>{fixed ? '✓ Passed' : '○ Pending'} · Mobile cart</div>
      </div>
      {merged ? (
        <button onClick={reset}>Review again</button>
      ) : pending ? (
        <button className="primary" onClick={() => review(approved ? 1 : 0)}>
          Review {approved ? 'cart' : 'button'} →
        </button>
      ) : (
        <button className="primary" onClick={() => merge(true)}>
          Simulate merge & verify
        </button>
      )}
    </>
  );
  return {
    theme: 'chroma-proof',
    place: 'Press',
    tabs: ['Captures', 'Compare', 'Check'],
    screen,
    open,
    next: merged ? 0 : pending ? 0 : 2,
    action: merged ? 'See results' : pending ? 'Review build' : 'Check status',
    prompt: merged
      ? 'The new reference images are saved.'
      : pending
      ? 'A restyle changed two components. Review both snapshots before the branch can merge.'
      : 'Both changes are resolved. Confirm the baseline after merging.',
    credit: (
      <Source repo="chroma-snap">
        {
          [
            'I built the CLI and GitHub Action that capture Storybook components in Chromium at different viewport sizes.',
            'I built the comparison worker and review UI. This example recreates two changes in the browser.',
            'I built approval checks and baseline promotion. The approved image becomes the reference after a matching build on the base branch.',
          ][screen]
        }
      </Source>
    ),
    content: (
      <div className="exhibit-stack">
        <div className="build-line">
          <b>Chroma Snap</b>
          <span>{pending ? pending + ' pending' : '✓ Passed'}</span>
        </div>
        {[captures, compare, check][screen]}
        <span className="demo-disclaimer">
          Simulated branch · brand-refresh
        </span>
      </div>
    ),
  };
}

const clips = [
  {
    at: '01:24',
    title: 'Watery salsa',
    question: 'Why is my salsa runny?',
    terms: /watery|runny|liquid|thick|thin|drain|soggy|salt|tomato/i,
    quote:
      'My little trick? Salt the diced tomatoes. Give them ten minutes in a strainer before adding the onion.',
    plain: 'Salt the diced tomatoes and drain for ten minutes before mixing.',
    voice:
      'My little trick? Give those tomatoes ten minutes with a pinch of salt in a strainer. Now add your onion.',
  },
  {
    at: '03:10',
    title: 'Milder onions',
    question: 'How can I soften the onion flavor?',
    terms: /onion|strong|mild|sharp|bite|soak/i,
    quote:
      'If the onion takes over, I soak the diced pieces in cold water for five minutes and drain them.',
    plain: 'Soak diced onion in cold water for five minutes, then drain.',
    voice:
      'Is that onion stealing the show? Five minutes in cold water, then drain it. That’s my little trick.',
  },
  {
    at: '05:42',
    title: 'Finishing touches',
    question: 'When do I add lime?',
    terms: /lime|lemon|juice|citrus|acid|sour|finish/i,
    quote:
      'I squeeze in half a lime right at the end. Taste it before you reach for the other half.',
    plain: 'Add half a lime at the end, taste and adjust.',
    voice:
      'My little trick? Save the lime for last. Squeeze in half, taste, then decide if you need the rest.',
  },
];

export function useStudio(initial = -1): ExhibitState {
  const [screen, open] = useState(initial);
  const [query, setQuery] = useState('');
  const [asked, ask] = useState('');
  const [match, setMatch] = useState(0);
  const [voice, setVoice] = useState(true);
  const clip = clips[match];
  function submit(question: string) {
    const q = question.trim();
    if (!q) return;
    const index = clips.findIndex((c) => c.question === q);
    const id = index >= 0 ? index : clips.findIndex((c) => c.terms.test(q));
    setMatch(id);
    ask(q);
    setQuery('');
    open(0);
  }
  const form = (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit(query);
      }}
      className="twin-form"
    >
      <input
        aria-label="Ask about salsa"
        placeholder="Ask about salsa…"
        value={query}
        maxLength={100}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button className="primary" disabled={!query.trim()}>
        Ask
      </button>
    </form>
  );
  const chat = asked ? (
    <>
      <strong className="twin-question">{asked}</strong>
      <div className="twin-response" role="status">
        {clip
          ? voice
            ? clip.voice
            : clip.plain
          : 'I couldn’t find that in this lesson. Try asking about runny salsa, onions or lime.'}
      </div>
      <div className="exhibit-row">
        {clip && (
          <>
            <button onClick={() => open(1)}>Source · {clip.at}</button>
            <button onClick={() => open(2)}>Compare style</button>
          </>
        )}
        <button onClick={() => ask('')}>New question</button>
      </div>
      {form}
    </>
  ) : (
    <>
      <small>Sample channel　/　Cocina de Casa</small>
      <h4>Ask the cooking archive</h4>
      <div className="exhibit-stack questions">
        {clips.map((c) => (
          <button key={c.at} onClick={() => submit(c.question)}>
            {c.question}
          </button>
        ))}
      </div>
      {form}
    </>
  );
  const archive = (
    <>
      <small>Transcript　/　Salsa fresca</small>
      <h4>{asked && clip ? 'Matching passage' : 'Inside the lesson'}</h4>
      {clips.map((c, i) => (
        <button
          key={c.at}
          className="reel-entry"
          aria-pressed={!!asked && i === match}
          onClick={() => submit(c.question)}
        >
          <b>
            {c.at}　{c.title}
          </b>
          <span>{c.quote}</span>
        </button>
      ))}
      <p>Select a passage to ask its sample question.</p>
    </>
  );
  const profile = (
    <>
      <small>Style profile　/　Cocina de Casa</small>
      <h4>Same facts, different voice</h4>
      <p>
        Start with a question, address the viewer directly and give a short
        instruction.
      </p>
      <div className="exhibit-row">
        {['Plain', 'Creator style'].map((name, i) => (
          <button
            aria-pressed={voice === !!i}
            key={name}
            onClick={() => setVoice(!!i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="twin-response" role="status">
        {voice ? (clip || clips[0]).voice : (clip || clips[0]).plain}
      </div>
      <button
        className="primary"
        onClick={() => submit((clip || clips[0]).question)}
      >
        Use in chat →
      </button>
    </>
  );
  return {
    theme: 'twin-deck',
    place: 'Studio',
    tabs: ['Ask', 'Tape', 'Voice'],
    screen,
    open,
    next: 0,
    action: asked ? 'Open reply' : 'Ask a question',
    prompt:
      'Ask a cooking channel a question. Trace the answer to a video passage and compare two writing styles.',
    credit: (
      <Source repo="creator-twin">
        {
          [
            'I built the Next.js chat and FastAPI service that combine retrieved passages with a creator’s style.',
            'I split YouTube transcripts into passages in SQLite and indexed them in Pinecone for semantic search.',
            'I analyzed vocabulary, sentence patterns and repeated phrases separately from the factual content.',
          ][screen]
        }
      </Source>
    ),
    content: (
      <div className="exhibit-stack">
        <div className="track-title">
          <i />
          Creator Twin<span>Text demo</span>
        </div>
        {[chat, archive, profile][screen]}
        <span className="demo-disclaimer">
          Sample transcript · Local keyword search and scripted replies
        </span>
      </div>
    ),
  };
}
export function Comparison() {
  return <Exhibit demo={usePrintShop(0)} />;
}
export function Transcript() {
  return <Exhibit demo={useStudio(0)} />;
}
