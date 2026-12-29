'use client';
import { useEffect, useRef, useState } from 'react';
import { games } from './games';
import { Exhibit, type ExhibitState } from './exhibit';

const prompts = [
  ['Reference files', 'Start with Cart.tsx and the existing Button component.'],
  [
    'Give an example',
    'At 375px the checkout label wraps onto two lines. Match the compact button on the product page.',
  ],
  [
    'Check the result',
    'Test at 375px and desktop width. Show both screenshots and report any changes to other buttons.',
  ],
];
const notes = [
  [
    'Hooks',
    'Selling access to a recipe',
    'A download and a subscription can contain the same file. The difference is how a fan gets access. In Hooks, creators can put a product in their VIP library and also sell it separately. That gives one recipe two routes to the reader.',
    'hooks',
  ],
  [
    'Coder Agents',
    'A shortcut that waits',
    'A shortcut above a chat box looks like a command. I made it add the skill to the draft first. That leaves room to name the files, narrow the task or change your mind before the agent starts.',
    'coder-agents',
  ],
  [
    'Chroma Snap',
    'When a screenshot becomes a standard',
    'Approving a screenshot says a reviewer wants the change. A merge might still alter it. Chroma Snap promotes the image only after a matching build on the base branch.',
    'chroma-snap',
  ],
  [
    'Creator Twin',
    'An archive and a voice',
    'A transcript serves two purposes. It tells you what someone said and how they like to say it. I kept those inputs separate so a single style profile could work across many different answers.',
    'creator-twin',
  ],
];
export function StudyPage({ screen }: { screen: number }) {
  const [selected, select] = useState<boolean[]>([false, false, false]);
  const [note, setNote] = useState(0);
  const [copied, setCopied] = useState('');
  const draft = [
    'Fix the checkout button.',
    ...prompts.filter((_, i) => selected[i]).map((p) => p[1]),
  ].join(' ');
  const [name, title, body, slug] = notes[note];
  const practice = (
    <>
      <small>Writing exercise　/　A sample prompt</small>
      <h4>Give the assistant context</h4>
      <p>Choose what to add to a vague request.</p>
      <div className="exhibit-row">
        {prompts.map(([label], i) => (
          <button
            key={label}
            aria-pressed={selected[i]}
            onClick={() => {
              setCopied('');
              select(selected.map((v, j) => (i === j ? !v : v)));
            }}
          >
            {selected[i] ? '✓ ' : '+ '}
            {label}
          </button>
        ))}
      </div>
      <blockquote aria-live="polite">{draft}</blockquote>
      <button
        className="primary"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(draft);
            setCopied('Copied');
          } catch {
            setCopied('Select the text above to copy');
          }
        }}
      >
        {copied || 'Copy prompt'}
      </button>
    </>
  );
  const fieldNotes = (
    <>
      <small>
        {name}　/　Note {note + 1} of 4
      </small>
      <h4>{title}</h4>
      <p>{body}</p>
      <div className="exhibit-row">
        <button onClick={() => setNote((note + 3) % 4)}>← Previous</button>
        <button onClick={() => setNote((note + 1) % 4)}>Next →</button>
        <a href={'/#' + slug}>Enter {name} ↗</a>
      </div>
    </>
  );
  const letter = (
    <>
      <small>From the desk of Jaayden Halko</small>
      <h4>Read the next essay</h4>
      <p>
        Follow the blog in a feed reader. Copy this address into the reader’s
        subscription field.
      </p>
      <a href="https://jaayden.com/blog/rss.xml">
        https://jaayden.com/blog/rss.xml
      </a>
      <a href="https://jaayden.com/blog">Browse the blog ↗</a>
    </>
  );
  return (
    <div className="exhibit writing-desk">
      <div className="exhibit-page">
        <div className="exhibit-stack">
          {[practice, fieldNotes, letter][screen - 1]}
        </div>
      </div>
    </div>
  );
}

export function ArcadeExample() {
  const demo = useArcade();
  const details = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function showExample() {
      if (location.hash === '#demo-games' && details.current) {
        details.current.open = true;
        details.current.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    }
    showExample();
    window.addEventListener('hashchange', showExample);
    return () => window.removeEventListener('hashchange', showExample);
  }, []);
  return (
    <details id="demo-games" ref={details}>
      <summary>Try the multiplayer examples</summary>
      <div className="worked-example">
        <h3>Multiplayer lab</h3>
        <p>{demo.prompt}</p>
        <Exhibit demo={demo} />
      </div>
    </details>
  );
}

const clues = ['Juggling', 'Surfing', 'Playing guitar', 'Walking a dog'];
const labels = ['Fourzy', 'Heads Up!', 'Ask Away', 'More games'];
function useArcade(): ExhibitState {
  const [screen, open] = useState(0);
  const [moves, play] = useState<number[]>([]);
  const [online, connect] = useState(true);
  const [seen, setSeen] = useState(0);
  const [side, swap] = useState(false);
  const [round, deal] = useState(0);
  const [answer, answerAsHost] = useState('');
  const [guess, guessAsGuest] = useState('');
  const [bonus, select] = useState(false);
  const [name, slug, , url] = games[screen < 0 ? 0 : screen];
  const board = (count: number, guest: boolean) => (
    <div>
      <small>
        {guest ? 'Guest' : 'Host'} · {count} moves
      </small>
      <div className="move-grid">
        {Array.from({ length: 9 }, (_, i) => {
          const move = moves.slice(0, count).indexOf(i);
          return (
            <button
              key={i}
              aria-label={
                'Square ' + (i + 1) + (move >= 0 ? ', move ' + (move + 1) : '')
              }
              disabled={guest || move >= 0}
              onClick={() => {
                play([...moves, i]);
                if (online) setSeen(moves.length + 1);
              }}
            >
              {move < 0 ? '·' : move + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
  const sync = (
    <>
      <p>
        Put a move on the host board. Disconnect the guest, play another move
        and reconnect to catch up.
      </p>
      <div className="mirror-boards">
        {board(moves.length, false)}
        {board(seen, true)}
      </div>
      <div className="exhibit-row">
        <button
          className="primary"
          onClick={() => {
            if (!online) setSeen(moves.length);
            connect(!online);
          }}
        >
          {online ? 'Disconnect guest' : 'Reconnect guest'}
        </button>
        <button
          onClick={() => {
            play([]);
            setSeen(0);
            connect(true);
          }}
        >
          Reset
        </button>
      </div>
      <p role="status">
        {online
          ? 'Both players see the same moves.'
          : moves.length - seen + ' moves waiting for the guest.'}
      </p>
    </>
  );
  const views = (
    <>
      <p>
        On a video call, the guesser and their friends need different views of
        the same round.
      </p>
      <div className="party-view">
        <small>{side ? 'Friends’ screen' : 'Guesser’s screen'}</small>
        <strong>{side ? clues[round] : 'What am I?'}</strong>
        {side
          ? 'Act out the word without saying it.'
          : 'Your friends can see the secret word.'}
      </div>
      <div className="exhibit-row">
        <button className="primary" onClick={() => swap(!side)}>
          {side ? 'Show guesser’s view' : 'Show friends’ view'}
        </button>
        <button
          onClick={() => {
            deal((round + 1) % clues.length);
            swap(true);
          }}
        >
          Next word
        </button>
      </div>
    </>
  );
  const reveal = (
    <>
      <p>
        How well do two people on a call know each other? Try both roles with
        one device.
      </p>
      <div className="party-view">
        <small>
          {!answer
            ? 'Host · Pick in private'
            : !guess
            ? 'Guest · Guess the host’s choice'
            : 'Round result'}
        </small>
        <strong>
          {!guess
            ? 'A day off. Where to?'
            : answer === guess
            ? 'You matched!'
            : 'Different plans!'}
        </strong>
        {guess
          ? 'Host chose ' + answer + '. Guest guessed ' + guess + '.'
          : answer
          ? 'The host’s answer stays hidden until you guess.'
          : 'Choose a place, then pass the device.'}
      </div>
      <div className="exhibit-row">
        {guess ? (
          <button
            onClick={() => {
              answerAsHost('');
              guessAsGuest('');
            }}
          >
            Play again
          </button>
        ) : (
          ['Beach', 'Mountains', 'City'].map((s) => (
            <button
              key={s}
              onClick={() => (answer ? guessAsGuest(s) : answerAsHost(s))}
            >
              {s}
            </button>
          ))
        )}
      </div>
    </>
  );
  const archive = (
    <>
      <div className="exhibit-row">
        <button aria-pressed={!bonus} onClick={() => select(false)}>
          Catlife
        </button>
        <button aria-pressed={bonus} onClick={() => select(true)}>
          Beadle
        </button>
      </div>
      <h4>{bonus ? 'Five guesses' : '200,000 daily players'}</h4>
      <p>
        {bonus
          ? 'I worked on Beadle, a daily browser game where Beatles fans try to identify a song in five guesses.'
          : 'I led three developers at Playco and helped scale Catlife on Facebook Instant Games. My work included release automation and retention experiments in Amplitude.'}
      </p>
      <a href={bonus ? games[3][3] : 'https://www.play.co/'}>
        {bonus ? 'Visit Beadle' : 'Visit Playco'} ↗
      </a>
    </>
  );
  return {
    theme: 'arcade-lab',
    place: 'Arcade',
    tabs: labels,
    screen,
    open,
    next: 0,
    action: 'Try multiplayer',
    prompt:
      'What does each player see? Try a disconnected board, a secret word and a private answer across three multiplayer games.',
    credit: [
      'I founded MindIsle, hired a five-person team and led development of Fourzy’s Unity client and online multiplayer services.',
      'I helped ship Heads Up! on Zoom at Playco. The game gives friends a way to play charades during a call.',
      'I helped bring Ask Away to Zoom at Playco so friends could answer questions about each other in real time.',
      bonus
        ? 'I also worked on games for the browser.'
        : 'At Playco I led engineers building social games for Facebook and Zoom.',
    ][screen],
    content: (
      <div className="exhibit-stack">
        {screen === 3 ? (
          archive
        ) : (
          <>
            <div className="cabinet-head">
              <a
                href={url}
                style={{ backgroundImage: 'url(/rooms/' + slug + '.webp)' }}
                aria-label={'Visit ' + name}
              />
              <div>
                <small>Multiplayer example</small>
                <h4>{name}</h4>
                <a href={url}>Original game ↗</a>
              </div>
            </div>
            {[sync, views, reveal][screen]}
            <span className="demo-disclaimer">
              Illustration of a design problem · Local simulation
            </span>
          </>
        )}
      </div>
    ),
  };
}
