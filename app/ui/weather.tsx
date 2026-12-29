import { useEffect, useRef } from 'react';

function Reel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 685)`}>
      <circle r="36.5" stroke="#ffd4aa" strokeWidth="1.4" fill="url(#metal)" />
      <g className="spool">
        {[0, 120, 240].map((angle) => (
          <path
            key={angle}
            transform={`rotate(${angle})`}
            fill="#281b19"
            stroke="#b8957b"
            d="M-6-11 Q0-8 6-11 L17-24 Q0-36-17-24 Z"
          />
        ))}
      </g>
      <circle r="11" fill="#1c1817" stroke="#f0aa72" strokeWidth="1" />
      <circle r="4" fill="url(#metal)" />
    </g>
  );
}

// Positions follow the physical props in each bay. Each view box matches a bay in the wide or portrait artwork.
export function RoomEffects({
  id,
  portrait,
}: {
  id: string;
  portrait: boolean;
}) {
  switch (id) {
    case 'hooks':
      return (
        <svg
          viewBox={portrait ? '43 452 400 347' : '104 292 486 283'}
          preserveAspectRatio="none"
        >
          <circle
            className="record"
            cx={portrait ? 146 : 248}
            cy={portrait ? 625 : 420}
            r="3.2"
            fill="#fe3826"
          />
          <g transform={portrait ? 'translate(-112 198)' : undefined}>
            <g
              className="steam"
              fill="none"
              stroke="white"
              strokeLinecap="round"
              strokeWidth="3.5"
            >
              <path d="M453 460c9-13-12-17 1-32s-6-13 0-25" />
              <path d="M442 463c-2-11 11-12 3-25s-6-11 1-23" />
            </g>
          </g>
        </svg>
      );
    case 'coder-agents':
      return (
        <svg
          viewBox={portrait ? '443 452 400 347' : '590 292 491 283'}
          preserveAspectRatio="none"
        >
          {(portrait
            ? [
                [522, 570],
                [716, 557],
                [766, 557],
                [717, 618],
              ]
            : [
                [687, 380],
                [927, 374],
                [980, 374],
                [927, 429],
              ]
          ).map(([x, y]) => (
            <g key={x + '-' + y} transform={`translate(${x} ${y})`}>
              <rect
                className="scan"
                width="36"
                height="2.5"
                rx="1"
                fill="#bcffff"
              />
            </g>
          ))}
          {[0, 1, 2, 3, 4, 5, 6].map((n) => (
            <rect
              className="led"
              key={n}
              x={(portrait ? 469 : 632) + n * 4}
              y={portrait ? 605 : 442}
              width="2"
              height="4"
              fill="#75ffff"
              style={{ animationDelay: n * -0.21 + 's' }}
            />
          ))}
        </svg>
      );
    case 'chroma-snap':
      return (
        <svg
          viewBox={portrait ? '43 799 400 367' : '1081 292 487 283'}
          preserveAspectRatio="none"
        >
          <g transform={portrait ? 'translate(-1098 559)' : undefined}>
            <path
              className="press"
              d="M1353 504l11-40h61l-11 40z"
              fill="#fa7134"
            />
            <path
              className="press"
              d="M1363 465h47l-26 31q-20-5-21-31"
              fill="#6f68ab"
            />
            <path
              className="press"
              d="M1410 465h14l-8 28h-28z"
              fill="#ffca65"
            />
          </g>
        </svg>
      );
    case 'creator-twin':
      return (
        <svg
          viewBox={portrait ? '443 799 400 367' : '104 575 486 289'}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="metal" x1="0%" y1="0%" x2="86%" y2="100%">
              <stop stopColor="#93624d" />
              <stop stopColor="#ffe5c9" offset=".48" />
              <stop stopColor="#ae795c" offset="1" />
            </linearGradient>
          </defs>
          <g
            transform={portrait ? 'translate(245 174) scale(1.119)' : undefined}
          >
            <Reel x={338} />
            <Reel x={433} />
          </g>
        </svg>
      );
    case 'writing':
      return (
        <svg
          viewBox={portrait ? '43 1166 400 374' : '590 575 491 289'}
          preserveAspectRatio="none"
        >
          <g
            transform={portrait ? 'translate(-565 646) scale(.998)' : undefined}
          >
            <g className="letter">
              <path
                d="M793 756l-1-34 53 1 1 33z"
                fill="#fff3cb"
                stroke="#cfac82"
              />
              <path
                className="type"
                d="M799 730h39m-39 4h34m-34 4h38m-38 4h23"
                stroke="#704733"
                strokeWidth="1.3"
                fill="none"
              />
            </g>
          </g>
        </svg>
      );
    default:
      return (
        <svg
          viewBox={portrait ? '443 1166 400 374' : '1081 575 487 289'}
          preserveAspectRatio="none"
        >
          <path
            className="neon"
            strokeWidth="3"
            stroke="#e0ffff"
            fill="none"
            d={
              portrait
                ? 'M610 1188l-22 34h19l-18 37 46-48h-22l21-23'
                : 'M1306 590l-21 30 23-2-17 34 41-43-26 3 22-25'
            }
          />
          <g
            className="game-screen"
            transform={
              portrait
                ? 'translate(550 1333) skewX(5)'
                : 'translate(1232 709) skewX(5)'
            }
          >
            {[1, 2, 3, 4].map((n) => (
              <rect
                key={n}
                x={-5 * n}
                y={-4 * n}
                width={10 * n}
                height={8 * n}
                stroke="#9cffff"
                fill="none"
                strokeWidth="1.7"
              />
            ))}
          </g>
        </svg>
      );
  }
}

export function Rain({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext('2d');
    if (!element || !ctx) return;
    let frame = 0;
    let prev = performance.now();
    const drops = Array.from({ length: 210 }, () => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.55 + Math.random() * 0.95,
      curb: 0.93 + Math.random() * 0.068,
    }));
    function draw(now: number) {
      if (!element || !ctx) return;
      const w = element.clientWidth,
        h = element.clientHeight;
      if (w !== element.width || h !== element.height) {
        element.width = w;
        element.height = h;
      }
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = '#d5e8ff';
      for (const d of drops) {
        d.y += dt * d.speed;
        d.x -= dt * d.speed * 0.075;
        const y = d.y * h,
          x = d.x * w;
        const hit = (d.y - d.curb) * h;
        ctx.globalAlpha = d.speed * 0.16;
        ctx.beginPath();
        if (hit <= 0) {
          ctx.moveTo(x, y);
          ctx.lineTo(x + 1.8 * d.speed, y - 15 * d.speed);
        } else {
          ctx.ellipse(x, d.curb * h, hit * 0.26, hit * 0.06, 0, 0, Math.PI * 2);
          if (hit > 26) {
            d.y = 0;
            d.x = Math.random() * 1.08;
          }
        }
        ctx.stroke();
      }
      if (!paused) frame = requestAnimationFrame(draw);
    }
    draw(prev);
    return () => cancelAnimationFrame(frame);
  }, [paused]);
  return <canvas className="rain" ref={canvas} aria-hidden="true" />;
}
