import { games } from './games';
import { talk } from './talk';

export type Rect = [number, number, number, number];
export type View = {
  name: string;
  caption: string;
  source?: string;
  link?: [string, string];
  kind: 'screenshot' | 'film' | 'report' | 'article' | 'sheet';
  frame: Rect;
  focus?: Rect;
  area?: Rect;
  pin?: [number, number];
  surface: string;
  preview?: boolean;
  start?: number;
};

const store: [string, string] = [
  'Live store',
  'https://hooks.store/tradingsharks',
];
const phone: Rect = [1154, 248, 180, 338];
const proof: Rect = [325, 182, 407, 451];
const tape: Rect = [687, 439, 300, 249];
const printPair: Rect = [329, 244, 368, 238];
const paper: Rect = [658, 180, 355, 310];
const article = 'https://jaayden.com/blog/ai-for-frontend-dev';
export const showcases: Record<
  string,
  { intro: string; action: string; introLink?: [string, string]; views: View[] }
> = {
  hooks: {
    intro:
      'See how Trading Sharks sells coaching through a link in bio. Browse the captured screens or visit the live store.',
    action: 'Open phone',
    views: [
      {
        name: 'Storefront',
        preview: true,
        caption:
          'Tap the coaching offer. I built custom store addresses and added the verified badge next to the creator’s name.',
        source: '/work/trading-sharks.png',
        link: store,
        kind: 'screenshot',
        frame: phone,
        surface: 'handset',
        pin: [1244, 583],
      },
      {
        name: 'Coaching offer',
        caption:
          'I added the identity verification message below the creator’s photo so buyers can see who’s selling the coaching session.',
        source: '/work/coaching.png',
        link: store,
        kind: 'screenshot',
        frame: phone,
        surface: 'handset',
      },
      {
        name: 'Checkout',
        caption:
          'I worked on checkout recovery so buyers can correct incomplete card details. This capture never collects payment information.',
        source: '/work/coaching.png',
        link: store,
        kind: 'screenshot',
        frame: phone,
        surface: 'handset',
        start: 0.6,
        area: [1360, 438, 222, 160],
        pin: [1465, 472],
      },
      {
        name: 'Desktop store',
        preview: true,
        caption:
          'The same store on a wider screen. I sped up the first render for buyers opening a store inside a social app.',
        source: '/work/desktop.png',
        link: store,
        kind: 'screenshot',
        frame: [368, 386, 312, 176],
        surface: 'camera-glass',
        area: [220, 275, 493, 370],
        pin: [524, 592],
      },
    ],
  },
  'coder-agents': {
    intro:
      'Follow a coding task in Coder’s product video, then inspect two screens from my merged pull requests.',
    action: 'Watch demo',
    introLink: ['GitNation talk', talk.url],
    views: [
      {
        name: 'Agent walkthrough',
        preview: true,
        caption:
          'Coder’s 12-second walkthrough shows an agent starting work on an issue. I built tools for organizing these chats into projects.',
        kind: 'film',
        source: '/work/coder.mp4',
        link: ['Coder docs', 'https://coder.com/docs/coder-agents'],
        frame: [682, 365, 307, 210],
        area: [639, 330, 395, 338],
        pin: [835, 628],
        surface: 'monitor',
      },
      {
        name: 'Project chats',
        preview: true,
        caption:
          'I brought the chat list onto the project page. Select the screenshot to inspect the sidebar and conversations.',
        kind: 'screenshot',
        source: '/work/project-chats.png',
        link: ['PR #30294', 'https://github.com/coder/coder/pull/30294'],
        frame: [258, 365, 307, 210],
        area: [214, 330, 395, 338],
        pin: [410, 628],
        surface: 'monitor',
      },
      {
        name: 'Project details',
        preview: true,
        caption:
          'I separated chats from project settings. Select the screenshot to inspect the instructions and ownership on the right.',
        kind: 'screenshot',
        source: '/work/project-details.png',
        link: ['PR #30740', 'https://github.com/coder/coder/pull/30740'],
        frame: [1108, 365, 307, 210],
        area: [1064, 330, 395, 338],
        pin: [1260, 628],
        surface: 'monitor',
      },
    ],
  },
  'chroma-snap': {
    intro:
      'I ran Chroma Snap on two versions of a button. Inspect the captured pixels, then read the generated report.',
    action: 'Compare prints',
    views: [
      {
        name: 'Baseline',
        preview: true,
        kind: 'screenshot',
        source: '/work/base.png',
        frame: [341, 268, 151, 204],
        area: [320, 228, 192, 272],
        pin: [416, 252],
        surface: 'print-base',
        focus: printPair,
        caption:
          'The approved button is on the left. The sample branch on the right changes just one color.',
      },
      {
        name: 'New build',
        preview: true,
        kind: 'screenshot',
        source: '/work/branch.png',
        frame: [532, 268, 151, 204],
        area: [514, 228, 190, 272],
        pin: [606, 252],
        surface: 'print-branch',
        caption:
          'The button changed from navy to coral. My image worker compares the two PNGs, pixel by pixel.',
      },
      {
        name: 'Pixel diff',
        preview: true,
        kind: 'screenshot',
        source: '/work/diff.png',
        frame: [916, 480, 231, 155],
        area: [780, 221, 755, 491],
        pin: [1395, 426],
        surface: 'print-diff',
        caption:
          'The red pixels show where the images differ. Chroma Snap measured 3,117 changed pixels out of 39,480.',
      },
      {
        name: 'Review report',
        kind: 'report',
        source: '/work/report.html',
        frame: proof,
        area: [877, 777, 297, 152],
        pin: [955, 843],
        surface: 'report-paper',
        caption:
          'This read-only report came from my review renderer using the sample button captures. Hosted reviews also record approvals.',
        link: ['Full report', '/work/report.html'],
      },
    ],
  },
  'creator-twin': {
    intro:
      'See the original chat interfaces from my repository, from the first Streamlit prototype to the Next.js app.',
    action: 'Inspect chat',
    views: [
      {
        name: 'Next.js chat',
        preview: true,
        caption:
          'I built this chat interface around a FastAPI service. It combines passages from a video archive with a profile of the creator’s writing style.',
        kind: 'screenshot',
        source: '/work/twin.png',
        link: ['Source', 'https://github.com/jaaydenh/creator-twin'],
        frame: tape,
        area: [551, 157, 565, 540],
        pin: [837, 428],
        surface: 'chat-roll',
      },
      {
        name: 'Streamlit prototype',
        caption:
          'I used this earlier chat interface to try out the persona. The conversation is a screenshot from the project README.',
        kind: 'screenshot',
        source: '/work/prototype.png',
        link: ['Source', 'https://github.com/jaaydenh/creator-twin#readme'],
        frame: tape,
        area: [140, 430, 205, 420],
        surface: 'chat-prototype',
      },
    ],
  },
  writing: {
    intro:
      'Watch my React Summit US talk on Mux and Coder Agents, or open the essay on the typewriter and try the prompt exercise.',
    action: 'Read essay',
    introLink: ['Watch talk', talk.url],
    views: [
      {
        name: 'Published essay',
        caption:
          'My April 2025 essay on using AI coding tools for frontend development. Scroll the original article here or open it in a new tab.',
        kind: 'article',
        source: article,
        link: ['Open article', article],
        frame: paper,
        area: [640, 295, 385, 237],
        pin: [836, 315],
        surface: 'type-paper',
      },
      {
        name: 'Prompt exercise',
        caption:
          'Apply the article’s advice about context, examples and testing to a checkout bug.',
        kind: 'sheet',
        frame: paper,
        area: [520, 535, 610, 280],
        pin: [840, 717],
        surface: 'type-paper',
      },
      {
        name: 'Project notes',
        caption:
          'Short notes on engineering decisions behind the projects in this workshop.',
        kind: 'sheet',
        frame: [75, 360, 500, 445],
        area: [76, 627, 346, 196],
        surface: 'type-paper',
      },
      {
        name: 'Follow the blog',
        caption: 'Use the blog feed to follow future essays.',
        kind: 'sheet',
        frame: [1000, 400, 480, 335],
        area: [1198, 650, 305, 112],
        surface: 'type-paper',
      },
    ],
  },
  games: {
    intro:
      'Each cabinet holds a screenshot from a game I worked on. Open the gumball machine for a fourth game.',
    action: 'See Fourzy',
    views: games.map(
      ([name, slug, , url], i): View => ({
        name,
        preview: i !== 3,
        kind: 'screenshot',
        source: '/' + slug + '.png',
        link: ['Game site', url],
        caption: [
          'I founded MindIsle and led the five-person team behind Fourzy’s Unity client and multiplayer services. Scroll to explore the board.',
          'At Playco I helped bring Heads Up! to Zoom, where players can give clues and guess together on a call.',
          'I helped ship Ask Away on Zoom. The game asks friends on the same call to predict each other’s answers.',
          'I worked on this daily browser game where Beatles fans try to name a song in five guesses.',
        ][i],
        area: i === 3 ? [1482, 302, 178, 359] : [279 + i * 388, 146, 364, 592],
        pin: i === 3 ? undefined : [[456, 846, 1240][i], 535],
        frame:
          i === 3
            ? [1365, 251, 230, 448]
            : [[348, 721, 1118][i], 287, [235, 247, 239][i], 163],
        surface: i === 3 ? 'handset' : 'arcade-glass',
      }),
    ),
  },
};
