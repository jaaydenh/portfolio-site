import { useEffect, useRef } from 'react';

// Socket centers in the two workshop illustrations, grouped by letter.
// prettier-ignore
const wide: [number, number][] = [
  [387, 75], [387, 95], [387, 121], [387, 143], [348, 165], [386, 165], [351, 184], [382, 187], [367, 194], // J
  [453, 75], [444, 96], [460, 95], [440, 118], [464, 118], [435, 140], [467, 141], [432, 164], [469, 164], [451, 165], [428, 188], [473, 188], // A
  [540, 75], [530, 95], [548, 95], [526, 119], [552, 119], [522, 141], [555, 142], [519, 163], [558, 163], [539, 165], [514, 187], [561, 188], // A
  [588, 70], [632, 70], [594, 89], [625, 89], [602, 108], [618, 108], [609, 127], [610, 149], [609, 170], [608, 191], // Y
  [674, 74], [689, 75], [705, 75], [712, 96], [673, 97], [711, 119], [673, 121], [710, 143], [673, 145], [673, 167], [711, 167], [704, 188], [674, 191], [688, 191], // D
  [781, 73], [758, 74], [756, 95], [758, 119], [776, 120], [756, 142], [756, 166], [758, 191], [780, 191], // E
  [828, 75], [871, 75], [872, 96], [831, 97], [843, 120], [872, 120], [827, 122], [848, 138], [871, 141], [826, 146], [856, 160], [869, 164], [826, 166], [867, 185], [825, 190], // N
  [959, 71], [1000, 71], [999, 94], [959, 95], [960, 119], [999, 118], [979, 126], [999, 142], [960, 143], [999, 164], [959, 166], [959, 190], [999, 190], // H
  [1064, 75], [1055, 96], [1071, 96], [1050, 120], [1076, 119], [1046, 142], [1079, 141], [1044, 164], [1081, 165], [1062, 166], [1039, 189], [1085, 189], // A
  [1129, 71], [1128, 91], [1128, 113], [1128, 136], [1128, 159], [1129, 184], [1158, 190], // L
  [1197, 71], [1239, 71], [1229, 90], [1197, 93], [1222, 106], [1197, 118], [1214, 120], [1210, 136], [1198, 140], [1217, 146], [1197, 165], [1226, 167], [1197, 190], [1236, 191], // K
  [1303, 75], [1285, 76], [1316, 88], [1279, 94], [1317, 109], [1279, 117], [1316, 131], [1279, 141], [1316, 152], [1279, 166], [1317, 174], [1288, 190], [1306, 191], // O
];

// prettier-ignore
const tall: [number, number][] = [
  [101, 273], [101, 289], [101, 307], [102, 322], [69, 331], [101, 332], [72, 344], [98, 345], [85, 350], // J
  [153, 273], [146, 288], [159, 288], [163, 304], [141, 306], [166, 316], [139, 321], [136, 331], [152, 331], [168, 331], [132, 348], [172, 349], // A
  [222, 273], [215, 288], [229, 288], [233, 304], [211, 305], [235, 313], [208, 317], [222, 331], [237, 331], [205, 331], [201, 349], [242, 348], // A
  [295, 271], [261, 272], [289, 286], [267, 287], [283, 299], [272, 299], [278, 315], [278, 332], [278, 349], // Y
  [327, 273], [341, 272], [355, 276], [360, 290], [327, 290], [360, 307], [327, 308], [327, 330], [359, 330], [354, 345], [327, 349], [341, 349], // D
  [394, 272], [415, 272], [393, 289], [394, 307], [410, 307], [393, 324], [393, 336], [394, 349], [413, 349], // E
  [451, 272], [487, 272], [453, 288], [487, 289], [464, 302], [451, 307], [487, 306], [470, 313], [450, 325], [476, 326], [487, 331], [486, 348], [450, 349], // N
  [548, 272], [581, 271], [581, 288], [547, 289], [548, 307], [581, 306], [565, 308], [581, 320], [547, 322], [581, 331], [547, 334], [581, 348], [547, 349], // H
  [632, 272], [625, 288], [639, 289], [621, 306], [643, 305], [646, 317], [618, 319], [616, 330], [631, 330], [648, 330], [652, 348], [611, 348], // A
  [682, 272], [682, 288], [682, 306], [682, 326], [683, 348], [694, 349], [706, 349], // L
  [769, 272], [735, 272], [760, 286], [736, 289], [754, 297], [736, 308], [748, 307], [754, 318], [736, 330], [761, 331], [736, 348], [769, 348], // K
  [817, 272], [804, 275], [830, 286], [799, 289], [830, 304], [799, 308], [830, 320], [799, 326], [799, 335], [830, 335], [805, 346], [819, 349], // O
];

type LightProps = {
  portrait: boolean;
  paused: boolean;
};

function useFlicker(sockets: [number, number][], paused: boolean) {
  const lights = useRef<SVGGElement>(null);
  const shade = useRef<SVGGElement>(null);

  useEffect(() => {
    if (paused) return;
    const bulbs = lights.current!;
    const glass = shade.current!;
    let animations: Animation[] = [];

    function flicker() {
      if (!document.hidden) {
        const index = Math.floor(Math.random() * sockets.length);
        const [x, y] = sockets[index];
        glass.setAttribute('transform', `translate(${x} ${y})`);

        // The bulbs are already lit in the painting. Darken the glass as
        // its halo fades, then let the filament ease back to full brightness.
        const double = Math.random() < 0.35;
        const dim = double
          ? [0, 0.85, 0.16, 0.68, 0.22, 0]
          : [0, 0.8, 0.57, 0.13, 0];
        const timing = {
          duration: (double ? 365 : 245) + Math.random() * 140,
          easing: 'ease-out',
        };
        animations = [
          bulbs.children[index].animate(
            { opacity: dim.map((d) => 1 - d) },
            timing,
          ),
          glass.animate({ opacity: dim }, timing),
        ];
      }
      timer = window.setTimeout(flicker, 3400 + Math.random() * 5700);
    }

    let timer = window.setTimeout(flicker, 1600 + Math.random() * 1800);
    return () => {
      window.clearTimeout(timer);
      animations.forEach((animation) => animation.cancel());
    };
  }, [paused, sockets]);

  return { lights, shade };
}

export function MarqueeLights({ portrait, paused }: LightProps) {
  const sockets = portrait ? tall : wide;
  const radius = portrait ? 4 : 5;
  const { lights, shade } = useFlicker(sockets, paused);

  return (
    <svg
      aria-hidden="true"
      className="marquee-lights"
      viewBox={portrait ? '0 0 887 461.24' : '0 0 1672 301.12'}
      preserveAspectRatio="none"
    >
      <defs>
        <radialGradient id="bulb-glow">
          <stop stopColor="#fffff4" />
          <stop offset=".08" stopColor="#fffbd4" stopOpacity=".98" />
          <stop offset=".14" stopColor="#ffdf77" stopOpacity=".8" />
          <stop offset=".23" stopColor="#ffab34" stopOpacity=".49" />
          <stop offset=".46" stopColor="#ff861e" stopOpacity=".18" />
          <stop offset=".73" stopColor="#ff7013" stopOpacity=".055" />
          <stop offset="1" stopColor="#ff600a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bulb-glass">
          <stop stopColor="#fe8d28" />
          <stop offset=".21" stopColor="#a94211" />
          <stop offset=".32" stopColor="#4d210f" />
          <stop offset=".41" stopColor="#642209" stopOpacity=".62" />
          <stop offset="1" stopColor="#862608" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g ref={lights} className="glow" fill="url(#bulb-glow)">
        {/* Vary the light by socket so a re-render never changes its brightness. */}
        {sockets.map(([x, y]) => (
          <circle
            key={x + '-' + y}
            cx={x}
            cy={y}
            r={radius * 7}
            fillOpacity={1 - ((x + y) % 7) * 0.05}
          />
        ))}
      </g>
      <g ref={shade} opacity="0">
        <circle r={radius * 3} fill="url(#bulb-glass)" />
      </g>
    </svg>
  );
}

// Each floor has a pair of downlights, including the third floor on mobile.
const wideLamps: [number, number][] = [
  [65, 342.5],
  [1614, 344.5],
  [65, 602.5],
  [1614, 601.5],
];
const tallLamps: [number, number][] = [
  [32, 496.5],
  [858, 496.5],
  [32, 845.5],
  [859, 845.5],
  [32, 1211.5],
  [858, 1211.5],
];

export function WallLights({ portrait, paused }: LightProps) {
  const sockets = portrait ? tallLamps : wideLamps;
  const { lights, shade } = useFlicker(sockets, paused);

  return (
    <svg
      aria-hidden="true"
      className="wall-lights"
      viewBox={portrait ? '0 0 887 1774' : '0 0 1672 941'}
      preserveAspectRatio="none"
    >
      <defs>
        <radialGradient id="lamp-halo">
          <stop stopColor="#fffde6" />
          <stop offset=".25" stopColor="#ffe598" stopOpacity=".85" />
          <stop offset=".55" stopColor="#ffab3b" stopOpacity=".32" />
          <stop offset="1" stopColor="#ff7416" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lamp-spill" cy="0" gradientTransform="scale(1 2)">
          <stop stopColor="#ffce69" stopOpacity=".68" />
          <stop offset=".45" stopColor="#ff9b32" stopOpacity=".32" />
          <stop offset="1" stopColor="#ff7510" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lamp-shadow" cy="0" gradientTransform="scale(1 2)">
          <stop stopColor="#341510" />
          <stop offset=".45" stopColor="#3a1916" stopOpacity=".7" />
          <stop offset="1" stopColor="#251620" stopOpacity="0" />
        </radialGradient>
        {/* The metal shade cuts off the light above the rim. */}
        <path id="lamp-pool" d="M-42 0H42V92H-42Z" />
      </defs>
      <g ref={lights} className="glow">
        {sockets.map(([x, y]) => (
          <g key={x + '-' + y} transform={`translate(${x} ${y})`}>
            <ellipse rx="23" ry="4" fill="url(#lamp-halo)" />
            <ellipse
              cy="3"
              rx="39"
              ry="18"
              fill="url(#lamp-halo)"
              opacity=".68"
            />
            <use href="#lamp-pool" fill="url(#lamp-spill)" />
          </g>
        ))}
      </g>
      <g ref={shade} opacity="0" style={{ mixBlendMode: 'multiply' }}>
        <use href="#lamp-pool" fill="url(#lamp-shadow)" />
        <ellipse rx="21" ry="3.4" fill="#873709" />
      </g>
    </svg>
  );
}
