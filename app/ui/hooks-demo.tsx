import { useRef, useState } from 'react';
import {
  ArrowDownTrayIcon,
  LockClosedIcon,
  DocumentTextIcon,
  PlayIcon,
  PauseIcon,
} from '@heroicons/react/24/outline';
import { Exhibit, type ExhibitState } from './exhibit';

const files = [
  [
    'Recipe',
    'Salsa fresca · Makes four servings\n\nDice three tomatoes and half a red onion. Add a handful of chopped cilantro and the juice of one lime. Season with salt and serve with tortilla chips.',
  ],
  [
    'Shopping list',
    '3 tomatoes\n1 red onion\n1 bunch of cilantro\n1 lime\nSalt\nTortilla chips',
  ],
];
function RecipeArt() {
  return (
    <svg aria-hidden="true" className="recipe-art" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="6" fill="#f6b035" />
      <path d="M0 80 Q40 48 100 74 V100 H0" fill="#156552" />
      <ellipse cx="52" cy="79" rx="34" ry="7" fill="#0e403c" />
      <path
        d="M42 29C18 16 3 49 21 72Q36 89 56 78C91 85 95 24 65 26L50 31Z"
        fill="#cd3b1a"
      />
      <path d="M59 39Q75 62 52 79C77 84 93 45 75 30Z" fill="#a72a10" />
      <path
        d="M46 32Q37 26 24 32L40 34 29 44 48 36 66 47 58 33 73 27 53 28 60 9 54 8Z"
        fill="#124f39"
      />
      <path
        d="M28 42Q20 51 26 60"
        fill="none"
        stroke="#ff986b"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
function LessonPreview() {
  const player = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <div className="recipe-cover">
      <video
        ref={player}
        aria-label="Cooking lesson preview"
        src="/hooks-cooking.mp4"
        poster="/hooks-cooking.jpg"
        muted
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <small lang="es">Cocina de Casa</small>
      <button
        aria-label={playing ? 'Pause preview' : 'Play preview'}
        disabled={failed}
        onClick={() => {
          const video = player.current!;
          if (video.paused) video.play().catch(() => setFailed(true));
          else video.pause();
        }}
      >
        {failed ? 'Clip unavailable' : playing ? <PauseIcon /> : <PlayIcon />}
      </button>
    </div>
  );
}
const sampleHandle = 'cocinadecasa';
const prices = [5, 8, 12];

export function useHooksStore(initial = -1): ExhibitState {
  const [screen, open] = useState(initial);
  const [handle, setHandle] = useState(sampleHandle);
  const [price, setPrice] = useState(8);
  const [extra, setExtra] = useState(true);
  const [include, setInclude] = useState(true);
  const [published, setPublished] = useState(false);
  const [vip, setVip] = useState(false);
  const [sale, setSale] = useState<'kit' | 'vip' | null>(null);
  const [checkout, setCheckout] = useState(false);
  const kit = files.slice(0, extra ? 2 : 1);
  const amount = vip ? 15 : price;
  const saleAmount = sale === 'vip' ? 15 : price;
  const unlocked = sale === 'kit' || (sale === 'vip' && include);
  const next = sale ? 2 : published ? 1 : 0;
  const action = ['Build the kit', 'Visit shop', 'View sales'][next];
  function visit(i: number) {
    setCheckout(false);
    open(i);
  }
  function reset() {
    setHandle(sampleHandle);
    setPrice(8);
    setExtra(true);
    setInclude(true);
    setPublished(false);
    setSale(null);
    setVip(false);
    visit(0);
  }
  const download = (
    <div className="downloads">
      {kit.map(([name, body]) => (
        <a
          key={name}
          download={name.toLowerCase().replace(' ', '-') + '.txt'}
          href={'data:text/plain;charset=utf-8,' + encodeURIComponent(body)}
        >
          <ArrowDownTrayIcon />
          {name}
        </a>
      ))}
    </div>
  );
  const studio = (
    <>
      <small>Creator studio　/　Digital product</small>
      <h4>Salsa fresca</h4>
      <label className="shop-url">
        <span>hooks.store/</span>
        <input
          aria-label="Store address"
          value={handle}
          placeholder="your-name"
          disabled={!!sale}
          maxLength={20}
          spellCheck={false}
          autoComplete="off"
          onChange={(e) => {
            setPublished(false);
            setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''));
          }}
        />
      </label>
      {!handle && <span role="status">Enter a name for the sample store.</span>}
      <div className="product-edits">
        <div>
          <DocumentTextIcon /> Recipe file <b>Included</b>
        </div>
        <label>
          <input
            type="checkbox"
            checked={extra}
            disabled={!!sale}
            onChange={(e) => {
              setPublished(false);
              setExtra(e.target.checked);
            }}
          />
          Add the shopping list
        </label>
        <label>
          <input
            type="checkbox"
            checked={include}
            disabled={!!sale}
            onChange={(e) => {
              setPublished(false);
              setInclude(e.target.checked);
            }}
          />
          Include in the VIP library
        </label>
        <label>
          Price in USD{' '}
          <select
            value={price}
            disabled={!!sale}
            onChange={(e) => {
              setPublished(false);
              setPrice(Number(e.target.value));
            }}
          >
            {prices.map((n) => (
              <option key={n} value={n}>
                ${n}
              </option>
            ))}
          </select>
        </label>
      </div>
      {sale ? (
        <button className="primary" onClick={reset}>
          Start a new demo
        </button>
      ) : (
        <button
          className="primary"
          disabled={!handle}
          onClick={() => {
            setPublished(true);
            setVip(false);
            visit(1);
          }}
        >
          {published ? 'Update' : 'Publish'} & view shop →
        </button>
      )}
    </>
  );
  const shop = (
    <>
      <div className="store-brand">
        <i />
        <div>
          <b lang="es">Cocina de Casa</b>
          <span>
            hooks.store/{handle || '…'}
            {vip ? '/vip' : ''}
          </span>
        </div>
      </div>
      <div className="shop-tabs">
        {['Shop', 'VIP'].map((s, i) => (
          <button
            key={s}
            aria-pressed={vip === !!i}
            onClick={() => {
              setVip(!!i);
              setCheckout(false);
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="recipe-offer">
        <RecipeArt />
        <div>
          <h4 lang="es">{vip ? 'Club de cocina' : 'Salsa fresca'}</h4>
          <p>
            {vip
              ? 'Weekly recipes and members-only cooking notes.' +
                (include
                  ? ' Includes the salsa kit.'
                  : ' The salsa kit is sold separately.')
              : kit.map(([n]) => n).join(' + ') +
                ' · ' +
                kit.length +
                (extra ? ' files' : ' file') +
                (include ? ' · Free for VIPs' : '')}
          </p>
        </div>
      </div>
      {vip && (
        <div className="vip-post">
          {sale === 'vip' ? (
            <>
              <b>Chef’s note</b> Salt the tomatoes first. Drain them after ten
              minutes for a thicker salsa.
            </>
          ) : (
            <>
              <LockClosedIcon /> The secret to a thicker salsa
              <br />
              Members only
            </>
          )}
        </div>
      )}
      {!published ? (
        <>
          <p>Draft preview. Publish the kit to try checkout.</p>
          <button className="primary" onClick={() => visit(0)}>
            Open studio →
          </button>
        </>
      ) : sale ? (
        <>
          {((!vip && unlocked) || (vip && sale === 'vip' && include)) && (
            <>
              <b>{vip ? 'VIP library · Salsa fresca' : 'Your downloads'}</b>
              {download}
            </>
          )}
          {vip && sale === 'kit' && (
            <p>This fan bought the kit only. VIP posts stay private.</p>
          )}
          {!vip && !unlocked && (
            <p>This purchase is separate from the VIP plan.</p>
          )}
          <button className="primary" onClick={() => visit(2)}>
            View creator sales →
          </button>
        </>
      ) : checkout ? (
        <>
          <b>
            Demo checkout · USD ${amount}
            {vip ? ' per month' : ' once'}
          </b>
          <p>No payment or account needed.</p>
          <div className="exhibit-row">
            <button onClick={() => setCheckout(false)}>Back</button>
            <button
              className="primary"
              onClick={() => {
                setSale(vip ? 'vip' : 'kit');
                setCheckout(false);
              }}
            >
              Simulate payment
            </button>
          </div>
        </>
      ) : (
        <button className="primary" onClick={() => setCheckout(true)}>
          {vip ? 'Join VIP' : 'Buy kit'} · ${amount}
          {vip ? ' / month' : ''} →
        </button>
      )}
    </>
  );
  const sales = (
    <>
      <small>Creator studio　/　Demo sales</small>
      <h4>${sale ? saleAmount : 0} gross sales</h4>
      <div className="product-edits">
        <div>
          One-time orders <b>{sale === 'kit' ? 1 : 0}</b>
        </div>
        <div>
          Active VIPs <b>{sale === 'vip' ? 1 : 0}</b>
        </div>
        <div>
          Monthly recurring revenue <b>${sale === 'vip' ? 15 : 0}</b>
        </div>
      </div>
      <p>
        {!sale
          ? 'Make a sample purchase to see it here.'
          : sale === 'kit'
          ? 'Your fan owns the kit. A one-time purchase adds no recurring revenue.'
          : 'Your fan joined VIP. The first payment counts toward sales and the subscription adds $15 per month.'}
      </p>
      {sale ? (
        <div className="exhibit-row">
          <button onClick={() => visit(1)}>Fan view</button>
          <button className="primary" onClick={reset}>
            Try another sale
          </button>
        </div>
      ) : (
        <button className="primary" onClick={() => visit(next)}>
          {action} →
        </button>
      )}
    </>
  );
  return {
    theme: 'hooks-store ' + ['studio-mode', 'shop-mode', 'ledger-mode'][screen],
    place: 'Kitchen',
    tabs: ['Studio', 'Storefront', 'Sales'],
    screen,
    open: visit,
    next,
    action,
    step: [vip, checkout, sale].join('-'),
    prompt: [
      'Turn a cooking lesson into a paid download. Sell it once or include it in a VIP membership.',
      'Your recipe is live. Try buying it as a fan or joining VIP.',
      'Your fan has access. See how the sale changes the creator’s earnings.',
    ][next],
    credit: [
      'I built store address editing, multi-file downloads and the option to include products in a VIP library.',
      vip
        ? 'I built the VIP sales page and locked post previews. Members can read the full post and access included products.'
        : 'I worked on the storefront, checkout recovery and delivery of multi-file products.',
      'I built the VIP members and earnings screens and worked on Stripe payments and bank payouts.',
    ][screen],
    content: (
      <div className="shop-layout">
        {screen === 0 && <LessonPreview />}
        <div className="exhibit-stack">
          {[studio, shop, sales][screen]}
          <span className="demo-disclaimer">
            Sample store · No real transactions
          </span>
        </div>
      </div>
    ),
  };
}

export function HooksExample() {
  return <Exhibit demo={useHooksStore(0)} />;
}
