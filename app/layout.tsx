import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@/app/ui/global.css';
import './ui/story.css';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import type { Metadata, Viewport } from 'next';

export const viewport: Viewport = { themeColor: '#f8f7f2' };

const title = 'Jaayden Halko — Software engineer & entrepreneur';
const description =
  'Interactive case studies and writing about building Hooks, tools for coding agents, and games for 200,000 daily players.';

export const metadata: Metadata = {
  metadataBase: new URL('https://jaayden.com'),
  title,
  description,
  alternates: {
    canonical: '/',
    types: { 'application/rss+xml': '/blog/rss.xml' },
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    creator: '@jaaydenh',
  },
  openGraph: {
    title,
    description,
    url: '/',
    siteName: 'Jaayden Halko',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.className} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
