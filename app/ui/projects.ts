import { talk } from './talk';

export type Project = {
  id: string;
  name: string;
  category: string;
  role: string;
  summary: string;
  resume?: string;
  work: [string, string][];
  stack: string;
  demo: string;
  explanation: string;
  links: [string, string][];
};
export const coderWork =
  'https://github.com/coder/coder/pulls?q=is%3Apr+author%3Ajaaydenh+is%3Amerged';

export const projects: Project[] = [
  {
    id: 'hooks',
    name: 'Hooks',
    category: 'Creator commerce',
    role: 'Full-stack engineer',
    resume:
      'I built storefront and membership features for Spanish-speaking creators and worked on checkout, referrals and payouts.',
    summary:
      'Hooks gives Spanish-speaking creators a storefront they can share in their social bios. Fans can buy downloads, take courses, book consultations and join paid memberships.',
    work: [
      [
        'Storefronts',
        'I built onboarding flows in Spanish and English and gave creators control over their store address. I added support for selling several files as one product.',
      ],
      [
        'Payments',
        'I worked on Stripe checkout recovery, recurring referrals and bank payouts that adapt to the seller’s country.',
      ],
      [
        'Memberships',
        'I built the VIP sales page, setup flow and member library. Creators can bundle products with a subscription, publish locked posts and track members and earnings.',
      ],
      [
        'Mobile performance',
        'I sped up the first storefront render and cut the landing page’s nine videos from 9.7 MB to 1.5 MB on phones with smooth AV1 playback.',
      ],
    ],
    stack: 'Laravel · React · TypeScript · Inertia · MySQL · Stripe',
    demo: 'From cooking lesson to first sale',
    explanation:
      'Price a recipe kit, publish it to a sample shop and try checkout as a fan. See what a VIP membership changes for the customer and the creator.',
    links: [
      ['Trading Sharks', 'https://hooks.store/tradingsharks'],
      ['Visit Hooks', 'https://hooks.store'],
      [
        'Landing page work',
        'https://github.com/hooks-store/hooks-landing-page/pulls?q=is%3Apr+author%3Ajaaydenh+is%3Amerged',
      ],
    ],
  },
  {
    id: 'coder-agents',
    name: 'Coder Agents',
    category: 'Developer tools',
    role: 'Senior Software Engineer',
    resume:
      'I built the tools teams use to give agents shared instructions, run a saved review checklist and inspect changes across repositories. I also added per-chat costs and usage reporting for administrators.',
    summary:
      'Coder gives teams cloud development workspaces on their own infrastructure. Coder Agents lets developers assign tasks to AI agents, track progress and review code together.',
    work: [
      [
        'Managing parallel work',
        'I built the Projects page, chat search and a sidebar where developers can pin and reorder projects. The project list highlights agents waiting for input.',
      ],
      [
        'Shared instructions and skills',
        'I built project permissions and the tools for writing instructions that apply to every chat. Teams can also save a skill, like a code review checklist, and add it to a message with one click.',
      ],
      [
        'Reviewing changes',
        'I brought branches across repositories, open pull requests and attachments into the chat overview. Developers can review an agent’s work without searching the transcript.',
      ],
      [
        'Usage and billing',
        'I built the API for per-chat costs, tracked agent runtime for billing and showed administrators how many agent hours their team had used.',
      ],
    ],
    stack: 'React · TypeScript · Go · SQL · Storybook',
    demo: 'A shared code review skill',
    explanation:
      'In this simulation, give Maya access to a project, turn the team’s review checklist into a shortcut and try it in her chat. The replies are examples.',
    links: [
      ['Watch my GitNation talk', talk.url],
      ['My merged work', coderWork],
      ['Projects and skills', coderWork + '+project'],
      ['Usage and billing', coderWork + '+%22agent+runtime%22'],
    ],
  },
  {
    id: 'chroma-snap',
    name: 'Chroma Snap',
    category: 'Visual testing · Private beta',
    role: 'Creator and engineer',
    resume:
      'I built an open-source visual testing tool for Storybook, from automated screenshot capture to comparing and approving changes on GitHub.',
    summary:
      'Chroma Snap is an open-source visual testing tool for teams using Storybook. It shows reviewers which components changed on a branch and keeps the GitHub check pending until the changes pass review.',
    work: [
      [
        'Screenshot capture',
        'I built a command-line tool and GitHub Action to render stories in Chromium. Teams can choose screen sizes, mask changing content and set comparison thresholds.',
      ],
      [
        'Image comparison',
        'I built the upload API and a worker that compares screenshots with approved images from the base branch. It distinguishes added, missing and changed components from failed captures.',
      ],
      [
        'Review and approval',
        'I built the review interface and permission checks. Reviewers can accept an intentional change as the new reference, with a record of who approved it.',
      ],
    ],
    stack: 'TypeScript · Node.js · Storybook · Vitest · GitHub Actions',
    demo: 'Review a storefront build',
    explanation:
      'A designer wants a coral button. Find the unintended change on mobile, approve the new color and see when the branch can merge.',
    links: [
      ['Source code', 'https://github.com/jaaydenh/chroma-snap'],
      ['Setup guide', 'https://github.com/jaaydenh/chroma-snap#readme'],
    ],
  },
  {
    id: 'creator-twin',
    name: 'Creator Twin',
    category: 'Conversational AI · Prototype',
    role: 'Creator and engineer',
    resume:
      'I built a chat prototype that searches YouTube transcripts and uses a separate profile of the creator’s writing style to shape its replies.',
    summary:
      'Creator Twin turns a creator’s YouTube archive into a text chat. A viewer can ask a question and get an answer that draws on the videos and uses the creator’s way of explaining things.',
    work: [
      [
        'Video library',
        'I built a Python service to import transcripts, split them into searchable passages and store them in SQLite. I indexed those passages in Pinecone so a question can find related ideas even when the words differ.',
      ],
      [
        'Writing style',
        'I analyzed vocabulary, sentence structure and recurring phrases to give the chat a consistent style across different topics.',
      ],
      [
        'Chat experience',
        'I connected both inputs to a Next.js chat interface and built message storage, conversation summaries and rate limiting in FastAPI.',
      ],
    ],
    stack: 'Python · FastAPI · Next.js · LangChain · Gemini · Pinecone',
    demo: 'Ask a video archive',
    explanation:
      'Ask about a cooking lesson, inspect the matching transcript and switch between a plain answer and the creator’s writing style.',
    links: [
      ['Source code', 'https://github.com/jaaydenh/creator-twin'],
      ['Architecture', 'https://github.com/jaaydenh/creator-twin#readme'],
    ],
  },
];
export const rooms: Project[] = [
  ...projects,
  {
    id: 'writing',
    name: 'Talks & writing',
    category: 'Speaking, essays and field notes',
    role: 'Speaker and author',
    summary:
      'I speak and write about building software, from the way AI changes frontend development to the details of getting a product to run well on a phone.',
    work: [
      [talk.event, talk.description],
      [
        'Frontend development with AI',
        'In my April 2025 essay I explain how I give coding assistants context, where they help with frontend work and which decisions I keep for myself.',
      ],
      [
        'Project notes',
        'The books hold short notes about the choices behind Hooks, Coder Agents, Chroma Snap and Creator Twin.',
      ],
      [
        'Following along',
        'Try the prompt exercise at the typewriter, browse the full essay or open the letter to find my RSS feed.',
      ],
    ],
    stack: 'Frontend engineering · AI tools · Product development',
    demo: 'Browse the archive',
    explanation: 'Apply the essay to a prompt or read the project notes.',
    links: [
      ['Watch my GitNation talk', talk.url],
      ['Read the essay', 'https://jaayden.com/blog/ai-for-frontend-dev'],
      ['All posts', 'https://jaayden.com/blog'],
      ['RSS feed', 'https://jaayden.com/blog/rss.xml'],
    ],
  },
  {
    id: 'games',
    name: 'Games',
    category: 'Social and multiplayer games',
    role: 'Founder and engineering lead',
    summary:
      'I built games for players on phones, Facebook and Zoom. I founded MindIsle Games and later led a team at Playco, where we brought games into places people already spent time together.',
    work: [
      [
        'Fourzy',
        'I hired and led a five-person team to build this two-player strategy game at MindIsle. We paired a Unity client with cloud services for online play on iOS and Android.',
      ],
      [
        'Catlife',
        'At Playco I led three developers and helped scale this Facebook Instant Game to 200,000 daily players. I also set up release pipelines and used Amplitude for experiments.',
      ],
      [
        'Heads Up! and Ask Away',
        'I helped ship two real-time Zoom apps. Friends play charades in Heads Up! and answer questions about one another in Ask Away.',
      ],
      [
        'Beadle',
        'I also worked on a browser game that challenges Beatles fans to identify a song in five guesses.',
      ],
    ],
    stack: 'Unity · C# · PlayFab · React · Angular · Node.js · Socket.IO',
    demo: 'Multiplayer lab',
    explanation:
      'Use the cabinets to explore synchronized moves, different player views and private answers.',
    links: [
      ['Fourzy', 'https://www.fourzy.com/'],
      ['Playco', 'https://www.play.co/'],
      ['Game archive', '/overview#games'],
    ],
  },
];
