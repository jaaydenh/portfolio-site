export const roles = [
  {
    dates: 'Jun 2024 – Present',
    company: 'Coder',
    url: 'https://coder.com/',
    title: 'Senior Software Engineer',
    description: [
      "I work on both the React frontend and the Go backend for Coder's core workspace product and Coder Agents. I built shared projects for Coder Agents to organize chats and manage context for project chats.",
      'I added chat search and made it easier to find the pull requests an agent opened during a long conversation. My other work includes dynamic parameters for workspaces and tracking agent hours for billing. Over 150 of my pull requests landed in Coder’s main repository in 2026.',
      'For Xum (Agentic Harness), I worked on a redesign of the UI. I also optimized visual Storybook testing, reducing full-app snapshots by about 79%.',
    ],
    stack: 'React, TypeScript, Go, SQL, Storybook, Chromatic',
  },
  {
    dates: 'Aug 2020 – Jul 2023',
    company: 'Playco',
    url: 'https://www.play.co/',
    title: 'Lead Software Engineer',
    description:
      'I led three developers and helped scale Catlife to 200,000 daily players on Facebook Instant Games. I shipped Heads Up! and Ask Away for Zoom, built a React Native version of Thuglife and ran retention experiments in Amplitude.',
    stack:
      'React, TypeScript, React Native, Angular, Node.js, Socket.IO, AWS, Amplitude',
  },
  {
    dates: 'Jan – Apr 2022',
    company: 'GameDAO',
    url: 'https://gamedao.co/',
    title: 'Software Engineer',
    description:
      'I built forms for a community funding platform for games and connected the Next.js interface to Polkadot data through a subgraph and Apollo GraphQL.',
    stack: 'Next.js, React, GraphQL, Formik, React Hook Form',
  },
  {
    dates: 'May 2019 – Aug 2020',
    company: 'automotiveMastermind',
    url: 'https://www.automotivemastermind.com/',
    title: 'Senior Software Engineer',
    description:
      'I developed the sales app and admin portal for car dealerships. I built .NET APIs, added Redis caching and helped migrate authentication to single sign-on.',
    stack:
      'C#, .NET Core, Angular, React, Google Cloud, Azure, Redis, Kubernetes, Docker',
  },
  {
    dates: 'Jan 2018 – Apr 2019',
    company: 'Leverage',
    url: 'https://www.getleverage.com/',
    title: 'Engineering Manager',
    description:
      'I managed five to ten developers across distributed teams. I scoped web and mobile projects with clients and was responsible for hiring, code quality and releases.',
    stack: 'React, JavaScript, AWS, PHP, WordPress, Squarespace',
  },
  {
    dates: 'Jul 2016 – Dec 2023',
    company: 'MindIsle Games',
    url: 'https://www.fourzy.com/',
    title: 'Founder and Technical Lead',
    description:
      'I hired and led a five-person team to build Fourzy, an online strategy game for iOS and Android. I led development of the Unity client and the services behind multiplayer play.',
    stack: 'Unity, C#, JavaScript, PlayFab, Azure, MongoDB, Firebase',
  },
  {
    dates: 'Jun 2013 – Jun 2016',
    company: 'Sony Network Entertainment',
    title: 'Software Engineer II',
    description:
      'I built analytics clients and automated validation for PlayStation 3, PlayStation 4 and the web store. I improved how the team processed and checked telemetry across the three platforms.',
    stack: 'JavaScript, Python, AWS S3, Redshift, Spark, Tableau',
  },
  {
    dates: 'Jun 2010 – Jun 2013',
    company: 'Expedia',
    title: 'Software Development Engineer in Test II',
    description:
      'I tested the service that supplied hotel prices and availability to Expedia sites, built web tools for exploring test data and coordinated with the test team in China.',
    stack: 'Service testing, web tooling, test automation',
  },
  {
    dates: 'Oct 2009 – Jun 2010',
    company: 'Microsoft · Xbox Live',
    title: 'Software Development Engineer in Test',
    description:
      'I planned feature tests and built an automated regression suite for Xbox.com. I tracked code coverage to identify gaps in the team’s tests.',
    stack: 'C#, WebAii, Silverlight, Visual Studio',
  },
  {
    dates: 'Apr 2008 – Apr 2009',
    company: 'Microsoft · Online Commerce',
    title: 'Software Development Engineer in Test',
    description:
      'I automated commerce platform tests, analyzed SQL and binary code coverage and managed physical and virtual machines for load and performance testing.',
    stack: 'C#, SQL, Visual Studio, Windows Test Technologies',
  },
].map(({ description, ...role }) => ({
  ...role,
  paragraphs: Array.isArray(description) ? description : [description],
}));
